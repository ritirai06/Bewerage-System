const mongoose = require('mongoose');

/**
 * RecommendationCache Model - Caches computed recommendations
 * Reduces computation time for frequently accessed recommendations
 */
const RecommendationCacheSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    cacheType: {
        type: String,
        enum: ['personalized', 'time_based', 'reorder', 'trending'],
        required: true
    },

    context: {
        timeOfDay: String,
        dayOfWeek: Number,
        additionalParams: mongoose.Schema.Types.Mixed
    },

    recommendations: [{
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product'
        },
        score: Number,
        reason: String, // Explanation for recommendation
        rank: Number
    }],

    computedAt: {
        type: Date,
        default: Date.now
    },

    expiresAt: {
        type: Date,
        required: true,
        index: true
    },

    hitCount: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

// Compound index for cache lookup
RecommendationCacheSchema.index({
    user: 1,
    cacheType: 1,
    'context.timeOfDay': 1,
    expiresAt: 1
});

// TTL index to auto-delete expired cache
RecommendationCacheSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('RecommendationCache', RecommendationCacheSchema);
