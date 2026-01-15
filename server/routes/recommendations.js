const express = require('express');
const router = express.Router();
const RecommendationService = require('../services/recommendationService');
const UserEvent = require('../models/UserEvent');
const Product = require('../models/Product');
const auth = require('../middleware/auth');

/**
 * @route   GET /api/recommendations/personalized
 * @desc    Get personalized recommendations for user
 * @access  Private
 */
router.get('/personalized', auth, async (req, res) => {
    try {
        const userId = req.user.id;
        const { limit = 6, timeOfDay, includeReasons = true } = req.query;

        const recommendations = await RecommendationService.getPersonalizedRecommendations(
            userId,
            {
                limit: parseInt(limit),
                timeOfDay,
                includeReasons: includeReasons === 'true'
            }
        );

        res.json({
            success: true,
            timeOfDay: timeOfDay || RecommendationService.getTimeOfDay(),
            count: recommendations.length,
            recommendations
        });

    } catch (error) {
        console.error('Error in personalized recommendations:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get recommendations',
            error: error.message
        });
    }
});

/**
 * @route   GET /api/recommendations/trending
 * @desc    Get trending products
 * @access  Public
 */
router.get('/trending', async (req, res) => {
    try {
        const { limit = 10, timeWindow = '24h' } = req.query;

        const trending = await RecommendationService.getTrendingProducts(
            parseInt(limit),
            timeWindow
        );

        res.json({
            success: true,
            timeWindow,
            count: trending.length,
            trending
        });

    } catch (error) {
        console.error('Error in trending products:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get trending products',
            error: error.message
        });
    }
});

/**
 * @route   GET /api/recommendations/upsell/:productId
 * @desc    Get upsell recommendations for a product
 * @access  Public
 */
router.get('/upsell/:productId', async (req, res) => {
    try {
        const { productId } = req.params;
        const userId = req.user?.id;

        const upsells = await RecommendationService.getUpsellRecommendations(
            productId,
            userId
        );

        res.json({
            success: true,
            productId,
            count: upsells.length,
            recommendations: upsells
        });

    } catch (error) {
        console.error('Error in upsell recommendations:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get upsell recommendations',
            error: error.message
        });
    }
});

/**
 * @route   GET /api/recommendations/time-based
 * @desc    Get recommendations for specific time of day
 * @access  Public
 */
router.get('/time-based', async (req, res) => {
    try {
        const { timeOfDay, limit = 8 } = req.query;
        const currentTime = timeOfDay || RecommendationService.getTimeOfDay();

        const products = await Product.find({
            inStock: true,
            timeOfDay: { $in: [currentTime, 'anytime'] }
        })
            .sort({ popularityScore: -1, orderCount: -1 })
            .limit(parseInt(limit))
            .lean();

        res.json({
            success: true,
            timeOfDay: currentTime,
            count: products.length,
            recommendations: products.map((product, index) => ({
                product,
                rank: index + 1,
                reason: `Perfect for ${currentTime}`
            }))
        });

    } catch (error) {
        console.error('Error in time-based recommendations:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get time-based recommendations',
            error: error.message
        });
    }
});

/**
 * @route   POST /api/recommendations/track-event
 * @desc    Track user interaction event
 * @access  Private
 */
router.post('/track-event', auth, async (req, res) => {
    try {
        const userId = req.user.id;
        const { eventType, productId, metadata } = req.body;

        // Get product data
        let productData = null;
        if (productId) {
            productData = await Product.findOne({ id: productId });
        }

        // Add time context
        const enrichedMetadata = {
            ...metadata,
            timeOfDay: RecommendationService.getTimeOfDay()
        };

        // Log event
        await UserEvent.logEvent(userId, eventType, productData, enrichedMetadata);

        // Update product analytics
        if (productData && eventType === 'view') {
            productData.viewCount = (productData.viewCount || 0) + 1;
            await productData.save();
        }

        res.json({
            success: true,
            message: 'Event tracked successfully'
        });

    } catch (error) {
        console.error('Error tracking event:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to track event',
            error: error.message
        });
    }
});

/**
 * @route   GET /api/recommendations/reorder
 * @desc    Get reorder suggestions (frequently ordered items)
 * @access  Private
 */
router.get('/reorder', auth, async (req, res) => {
    try {
        const userId = req.user.id;
        const { limit = 5 } = req.query;

        const UserPreferences = require('../models/UserPreferences');
        const userPrefs = await UserPreferences.findOne({ user: userId })
            .populate('topProducts.product');

        if (!userPrefs || !userPrefs.topProducts || userPrefs.topProducts.length === 0) {
            return res.json({
                success: true,
                count: 0,
                recommendations: []
            });
        }

        const reorderItems = userPrefs.topProducts
            .filter(item => item.product && item.product.inStock)
            .sort((a, b) => {
                // Sort by recency and frequency
                const recencyA = new Date(a.lastOrderedAt).getTime();
                const recencyB = new Date(b.lastOrderedAt).getTime();
                return (b.orderCount * 0.6 + recencyB * 0.4) - (a.orderCount * 0.6 + recencyA * 0.4);
            })
            .slice(0, parseInt(limit))
            .map((item, index) => ({
                product: item.product,
                orderCount: item.orderCount,
                lastOrderedAt: item.lastOrderedAt,
                rank: index + 1,
                reason: `You've ordered this ${item.orderCount} time${item.orderCount > 1 ? 's' : ''}`
            }));

        res.json({
            success: true,
            count: reorderItems.length,
            recommendations: reorderItems
        });

    } catch (error) {
        console.error('Error in reorder recommendations:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get reorder recommendations',
            error: error.message
        });
    }
});

/**
 * @route   GET /api/recommendations/stats
 * @desc    Get recommendation system stats (for admin/analytics)
 * @access  Private
 */
router.get('/stats', auth, async (req, res) => {
    try {
        const userId = req.user.id;

        const UserPreferences = require('../models/UserPreferences');
        const userPrefs = await UserPreferences.findOne({ user: userId });

        const stats = {
            isNewUser: !userPrefs || userPrefs.isNewUser,
            totalOrders: userPrefs?.totalOrders || 0,
            avgOrderValue: userPrefs?.avgOrderValue || 0,
            favoriteCategories: userPrefs?.favoriteCategories || [],
            topProducts: userPrefs?.topProducts?.length || 0,
            lastOrderDate: userPrefs?.lastOrderDate,
            preferences: {
                caffeine: userPrefs?.caffeinePreference || 'unknown',
                sugar: userPrefs?.sugarPreference || 'unknown',
                temperature: userPrefs?.temperaturePreference || {}
            }
        };

        res.json({
            success: true,
            stats
        });

    } catch (error) {
        console.error('Error getting stats:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get stats',
            error: error.message
        });
    }
});

module.exports = router;
