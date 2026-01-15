const Product = require('../models/Product');
const Order = require('../models/Order');
const UserEvent = require('../models/UserEvent');
const UserPreferences = require('../models/UserPreferences');
const RecommendationCache = require('../models/RecommendationCache');

/**
 * AI Recommendation Service
 * Hybrid approach: Rule-based + Collaborative Filtering + Time-based
 */
class RecommendationService {

    /**
     * Get current time of day context
     */
    static getTimeOfDay() {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 12) return 'morning';
        if (hour >= 12 && hour < 17) return 'afternoon';
        if (hour >= 17 && hour < 21) return 'evening';
        return 'night';
    }

    /**
     * Main recommendation endpoint - Personalized recommendations
     * @param {String} userId - User ID
     * @param {Object} options - { limit, timeOfDay, includeReasons }
     */
    static async getPersonalizedRecommendations(userId, options = {}) {
        const {
            limit = 6,
            timeOfDay = this.getTimeOfDay(),
            includeReasons = true,
            useCache = true
        } = options;

        try {
            // Check cache first
            if (useCache) {
                const cached = await this.getCachedRecommendations(userId, 'personalized', { timeOfDay });
                if (cached) {
                    return cached;
                }
            }

            // Get user preferences
            const userPrefs = await UserPreferences.findOne({ user: userId });
            const isNewUser = !userPrefs || userPrefs.isNewUser;

            let recommendations = [];

            if (isNewUser) {
                // Cold start: Use trending + time-based recommendations
                recommendations = await this.getColdStartRecommendations(timeOfDay, limit);
            } else {
                // Warm start: Personalized recommendations
                recommendations = await this.getWarmStartRecommendations(userId, userPrefs, timeOfDay, limit);
            }

            // Add reasons if requested
            if (includeReasons) {
                recommendations = recommendations.map(rec => ({
                    ...rec,
                    reason: this.generateReason(rec, userPrefs, timeOfDay, isNewUser)
                }));
            }

            // Cache the results (expires in 1 hour)
            await this.cacheRecommendations(userId, 'personalized', recommendations, { timeOfDay }, 3600);

            return recommendations;

        } catch (error) {
            console.error('Error in getPersonalizedRecommendations:', error);
            // Fallback to trending
            return await this.getTrendingProducts(limit);
        }
    }

    /**
     * Cold start recommendations for new users
     */
    static async getColdStartRecommendations(timeOfDay, limit) {
        const products = await Product.find({
            inStock: true,
            timeOfDay: { $in: [timeOfDay, 'anytime'] }
        })
            .sort({ popularityScore: -1, orderCount: -1 })
            .limit(limit)
            .lean();

        return products.map((product, index) => ({
            product,
            score: 100 - (index * 5), // Descending score
            rank: index + 1,
            type: 'trending_time_based'
        }));
    }

    /**
     * Warm start recommendations for existing users
     */
    static async getWarmStartRecommendations(userId, userPrefs, timeOfDay, limit) {
        // Multi-strategy scoring
        const scoredProducts = new Map();

        // Strategy 1: Reorder frequently ordered items (30% weight)
        const reorderScore = await this.getReorderScore(userId, userPrefs);
        reorderScore.forEach(item => {
            scoredProducts.set(item.productId, {
                product: item.product,
                score: item.score * 0.3,
                sources: ['reorder']
            });
        });

        // Strategy 2: Time-based preferences (25% weight)
        const timeBasedScore = await this.getTimeBasedScore(userId, timeOfDay);
        timeBasedScore.forEach(item => {
            const existing = scoredProducts.get(item.productId) || { score: 0, sources: [] };
            scoredProducts.set(item.productId, {
                product: item.product,
                score: existing.score + (item.score * 0.25),
                sources: [...existing.sources, 'time_preference']
            });
        });

        // Strategy 3: Category affinity (20% weight)
        const categoryScore = await this.getCategoryAffinityScore(userPrefs, timeOfDay);
        categoryScore.forEach(item => {
            const existing = scoredProducts.get(item.productId) || { score: 0, sources: [] };
            scoredProducts.set(item.productId, {
                product: item.product,
                score: existing.score + (item.score * 0.2),
                sources: [...existing.sources, 'category_match']
            });
        });

        // Strategy 4: Collaborative filtering - similar users (15% weight)
        const collaborativeScore = await this.getCollaborativeScore(userId, userPrefs);
        collaborativeScore.forEach(item => {
            const existing = scoredProducts.get(item.productId) || { score: 0, sources: [] };
            scoredProducts.set(item.productId, {
                product: item.product,
                score: existing.score + (item.score * 0.15),
                sources: [...existing.sources, 'similar_users']
            });
        });

        // Strategy 5: Trending items (10% weight)
        const trendingScore = await this.getTrendingScore(timeOfDay);
        trendingScore.forEach(item => {
            const existing = scoredProducts.get(item.productId) || { score: 0, sources: [] };
            scoredProducts.set(item.productId, {
                product: item.product,
                score: existing.score + (item.score * 0.1),
                sources: [...existing.sources, 'trending']
            });
        });

        // Convert to array and sort by score
        const recommendations = Array.from(scoredProducts.values())
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
            .map((item, index) => ({
                product: item.product,
                score: item.score,
                rank: index + 1,
                type: 'personalized',
                sources: item.sources
            }));

        return recommendations;
    }

    /**
     * Reorder score - frequently ordered items
     */
    static async getReorderScore(userId, userPrefs) {
        if (!userPrefs || !userPrefs.topProducts || userPrefs.topProducts.length === 0) {
            return [];
        }

        const productIds = userPrefs.topProducts.map(p => p.product);
        const products = await Product.find({
            _id: { $in: productIds },
            inStock: true
        }).lean();

        return products.map(product => {
            const prefData = userPrefs.topProducts.find(p => p.product.toString() === product._id.toString());
            const recencyBoost = this.getRecencyBoost(prefData.lastOrderedAt);
            const frequencyScore = Math.min(prefData.orderCount * 10, 100);

            return {
                productId: product.id,
                product,
                score: frequencyScore * recencyBoost
            };
        });
    }

    /**
     * Time-based score - products matching current time
     */
    static async getTimeBasedScore(userId, timeOfDay) {
        // Get user's historical orders at this time of day
        const userEvents = await UserEvent.find({
            user: userId,
            eventType: 'order',
            'metadata.timeOfDay': timeOfDay
        }).limit(50).lean();

        const productCounts = {};
        userEvents.forEach(event => {
            if (event.productId) {
                productCounts[event.productId] = (productCounts[event.productId] || 0) + 1;
            }
        });

        const productIds = Object.keys(productCounts);
        if (productIds.length === 0) {
            // Fallback to general time-based products
            const products = await Product.find({
                timeOfDay: { $in: [timeOfDay, 'anytime'] },
                inStock: true
            }).limit(10).lean();

            return products.map(product => ({
                productId: product.id,
                product,
                score: 50
            }));
        }

        const products = await Product.find({
            id: { $in: productIds },
            inStock: true
        }).lean();

        return products.map(product => ({
            productId: product.id,
            product,
            score: (productCounts[product.id] / userEvents.length) * 100
        }));
    }

    /**
     * Category affinity score
     */
    static async getCategoryAffinityScore(userPrefs, timeOfDay) {
        if (!userPrefs || !userPrefs.favoriteCategories || userPrefs.favoriteCategories.length === 0) {
            return [];
        }

        const topCategories = userPrefs.favoriteCategories
            .sort((a, b) => b.score - a.score)
            .slice(0, 3)
            .map(c => c.category);

        const products = await Product.find({
            category: { $in: topCategories },
            timeOfDay: { $in: [timeOfDay, 'anytime'] },
            inStock: true
        }).limit(15).lean();

        return products.map(product => {
            const categoryData = userPrefs.favoriteCategories.find(c => c.category === product.category);
            return {
                productId: product.id,
                product,
                score: categoryData ? categoryData.score : 50
            };
        });
    }

    /**
     * Collaborative filtering score - what similar users ordered
     */
    static async getCollaborativeScore(userId, userPrefs) {
        if (!userPrefs || !userPrefs.favoriteCategories) {
            return [];
        }

        // Find users with similar category preferences
        const similarUsers = await UserPreferences.find({
            user: { $ne: userId },
            'favoriteCategories.category': {
                $in: userPrefs.favoriteCategories.map(c => c.category)
            }
        }).limit(20).lean();

        if (similarUsers.length === 0) return [];

        // Get products they ordered
        const similarUserIds = similarUsers.map(u => u.user);
        const theirOrders = await Order.find({
            user: { $in: similarUserIds }
        }).limit(100).lean();

        // Count product occurrences
        const productCounts = {};
        theirOrders.forEach(order => {
            order.items.forEach(item => {
                if (item.product) {
                    const pid = item.product.toString();
                    productCounts[pid] = (productCounts[pid] || 0) + 1;
                }
            });
        });

        // Exclude products user already ordered
        const userOrderedProducts = userPrefs.topProducts?.map(p => p.product.toString()) || [];
        const filteredProductIds = Object.keys(productCounts)
            .filter(pid => !userOrderedProducts.includes(pid));

        if (filteredProductIds.length === 0) return [];

        const products = await Product.find({
            _id: { $in: filteredProductIds },
            inStock: true
        }).limit(10).lean();

        return products.map(product => ({
            productId: product.id,
            product,
            score: (productCounts[product._id.toString()] / similarUsers.length) * 100
        }));
    }

    /**
     * Trending score
     */
    static async getTrendingScore(timeOfDay) {
        const products = await Product.find({
            inStock: true,
            timeOfDay: { $in: [timeOfDay, 'anytime'] }
        })
            .sort({ orderCount: -1, popularityScore: -1 })
            .limit(10)
            .lean();

        return products.map((product, index) => ({
            productId: product.id,
            product,
            score: 100 - (index * 10)
        }));
    }

    /**
     * Get trending products (last 24h and 7d)
     */
    static async getTrendingProducts(limit = 10, timeWindow = '24h') {
        const hoursAgo = timeWindow === '24h' ? 24 : 168; // 7 days
        const since = new Date(Date.now() - hoursAgo * 60 * 60 * 1000);

        // Get recent orders
        const recentOrders = await Order.find({
            date: { $gte: since }
        }).lean();

        // Count product occurrences
        const productCounts = {};
        recentOrders.forEach(order => {
            order.items.forEach(item => {
                if (item.product) {
                    const pid = item.product.toString();
                    productCounts[pid] = (productCounts[pid] || 0) + item.quantity;
                }
            });
        });

        const sortedProducts = Object.entries(productCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, limit);

        const productIds = sortedProducts.map(([pid]) => pid);
        const products = await Product.find({
            _id: { $in: productIds },
            inStock: true
        }).lean();

        return products.map((product, index) => ({
            product,
            score: 100 - (index * 5),
            rank: index + 1,
            orderCount: productCounts[product._id.toString()],
            type: 'trending',
            reason: `Trending in last ${timeWindow}`
        }));
    }

    /**
     * Smart upsell recommendations
     */
    static async getUpsellRecommendations(productId, userId = null) {
        const product = await Product.findOne({ id: productId }).lean();
        if (!product) return [];

        const recommendations = [];

        // 1. Pairs well with
        if (product.pairsWith && product.pairsWith.length > 0) {
            const pairedProducts = await Product.find({
                id: { $in: product.pairsWith },
                inStock: true
            }).limit(3).lean();

            pairedProducts.forEach(p => {
                recommendations.push({
                    product: p,
                    type: 'pairs_well',
                    reason: `Pairs perfectly with ${product.name}`,
                    score: 90
                });
            });
        }

        // 2. Same category, higher price (premium upsell)
        const premiumProducts = await Product.find({
            category: product.category,
            price: { $gt: product.price },
            inStock: true,
            _id: { $ne: product._id }
        })
            .sort({ popularityScore: -1 })
            .limit(2)
            .lean();

        premiumProducts.forEach(p => {
            recommendations.push({
                product: p,
                type: 'premium_upgrade',
                reason: `Upgrade to premium ${p.category}`,
                score: 80
            });
        });

        // 3. Similar products (same category, similar price)
        const similarProducts = await Product.find({
            category: product.category,
            price: {
                $gte: product.price * 0.8,
                $lte: product.price * 1.2
            },
            inStock: true,
            _id: { $ne: product._id }
        })
            .sort({ popularityScore: -1 })
            .limit(3)
            .lean();

        similarProducts.forEach(p => {
            recommendations.push({
                product: p,
                type: 'similar',
                reason: `Similar to ${product.name}`,
                score: 70
            });
        });

        // Sort by score and return top 5
        return recommendations
            .sort((a, b) => b.score - a.score)
            .slice(0, 5);
    }

    /**
     * Generate human-readable reason for recommendation
     */
    static generateReason(recommendation, userPrefs, timeOfDay, isNewUser) {
        if (isNewUser) {
            return `Popular choice for ${timeOfDay}`;
        }

        const sources = recommendation.sources || [];

        if (sources.includes('reorder')) {
            return 'You order this frequently';
        }
        if (sources.includes('time_preference')) {
            return `Perfect for ${timeOfDay} based on your habits`;
        }
        if (sources.includes('category_match')) {
            return `Matches your favorite category`;
        }
        if (sources.includes('similar_users')) {
            return 'Popular among users like you';
        }
        if (sources.includes('trending')) {
            return 'Trending right now';
        }

        return `Recommended for you`;
    }

    /**
     * Recency boost factor (exponential decay)
     */
    static getRecencyBoost(lastOrderDate) {
        if (!lastOrderDate) return 0.5;

        const daysSince = (Date.now() - new Date(lastOrderDate)) / (1000 * 60 * 60 * 24);

        // Exponential decay: recent orders get higher boost
        if (daysSince < 7) return 1.0;
        if (daysSince < 14) return 0.9;
        if (daysSince < 30) return 0.7;
        if (daysSince < 60) return 0.5;
        return 0.3;
    }

    /**
     * Cache recommendations
     */
    static async cacheRecommendations(userId, cacheType, recommendations, context, ttlSeconds) {
        const expiresAt = new Date(Date.now() + ttlSeconds * 1000);

        await RecommendationCache.findOneAndUpdate(
            { user: userId, cacheType, 'context.timeOfDay': context.timeOfDay },
            {
                user: userId,
                cacheType,
                context,
                recommendations: recommendations.map((rec, index) => ({
                    product: rec.product._id,
                    score: rec.score,
                    reason: rec.reason,
                    rank: index + 1
                })),
                computedAt: new Date(),
                expiresAt
            },
            { upsert: true, new: true }
        );
    }

    /**
     * Get cached recommendations
     */
    static async getCachedRecommendations(userId, cacheType, context) {
        const cached = await RecommendationCache.findOne({
            user: userId,
            cacheType,
            'context.timeOfDay': context.timeOfDay,
            expiresAt: { $gt: new Date() }
        }).populate('recommendations.product');

        if (!cached) return null;

        // Increment hit count
        cached.hitCount += 1;
        await cached.save();

        return cached.recommendations.map(rec => ({
            product: rec.product,
            score: rec.score,
            rank: rec.rank,
            reason: rec.reason,
            type: cacheType
        }));
    }

    /**
     * Update user preferences based on new order
     */
    static async updateUserPreferences(userId, order) {
        let userPrefs = await UserPreferences.findOne({ user: userId });

        if (!userPrefs) {
            userPrefs = new UserPreferences({ user: userId });
        }

        // Update category preferences
        const categoryMap = {};
        order.items.forEach(item => {
            if (item.product) {
                const category = item.product.category || 'other';
                categoryMap[category] = (categoryMap[category] || 0) + item.quantity;
            }
        });

        Object.entries(categoryMap).forEach(([category, count]) => {
            const existing = userPrefs.favoriteCategories.find(c => c.category === category);
            if (existing) {
                existing.score += count * 10;
            } else {
                userPrefs.favoriteCategories.push({ category, score: count * 10 });
            }
        });

        // Update top products
        order.items.forEach(item => {
            if (item.product) {
                const existing = userPrefs.topProducts.find(
                    p => p.product.toString() === item.product._id.toString()
                );
                if (existing) {
                    existing.orderCount += item.quantity;
                    existing.lastOrderedAt = new Date();
                    existing.avgSpend = ((existing.avgSpend * existing.orderCount) + item.price) / (existing.orderCount + 1);
                } else {
                    userPrefs.topProducts.push({
                        productId: item.product.id,
                        product: item.product._id,
                        orderCount: item.quantity,
                        lastOrderedAt: new Date(),
                        avgSpend: item.price
                    });
                }
            }
        });

        // Update behavioral patterns
        userPrefs.totalOrders = (userPrefs.totalOrders || 0) + 1;
        userPrefs.lastOrderDate = new Date();
        userPrefs.avgOrderValue = ((userPrefs.avgOrderValue || 0) * (userPrefs.totalOrders - 1) + order.totalPrice) / userPrefs.totalOrders;
        userPrefs.isNewUser = userPrefs.totalOrders < 3;
        userPrefs.lastUpdated = new Date();

        await userPrefs.save();

        // Invalidate cache
        await RecommendationCache.deleteMany({ user: userId });
    }
}

module.exports = RecommendationService;
