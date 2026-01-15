const mongoose = require('mongoose');

/**
 * UserPreferences Model - Stores learned preferences for personalization
 */
const UserPreferencesSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },

    // Learned preferences from order history
    favoriteCategories: [{
        category: String,
        score: Number // frequency-based score
    }],

    preferredTimeSlots: [{
        timeOfDay: String, // morning/afternoon/evening/night
        categories: [String],
        score: Number
    }],

    caffeinePreference: {
        type: String,
        enum: ['none', 'low', 'medium', 'high'],
        default: 'medium'
    },

    sugarPreference: {
        type: String,
        enum: ['none', 'low', 'medium', 'high'],
        default: 'medium'
    },

    temperaturePreference: {
        hot: { type: Number, default: 0 }, // 0-1 score
        cold: { type: Number, default: 0 }
    },

    // Frequently ordered products
    topProducts: [{
        productId: String,
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product'
        },
        orderCount: Number,
        lastOrderedAt: Date,
        avgSpend: Number
    }],

    // Behavioral patterns
    avgOrderValue: Number,
    totalOrders: Number,
    lastOrderDate: Date,

    // Explicit preferences (user-set)
    dietaryRestrictions: [String], // e.g., ['vegan', 'sugar-free', 'dairy-free']
    favoriteProducts: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
    }],

    // Cold start handling
    isNewUser: {
        type: Boolean,
        default: true
    },

    lastUpdated: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Index
UserPreferencesSchema.index({ user: 1 });

module.exports = mongoose.model('UserPreferences', UserPreferencesSchema);
