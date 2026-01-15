const mongoose = require('mongoose');

/**
 * UserEvent Model - Tracks all user interactions for recommendation engine
 * Events: view, add_to_cart, order, search, favorite
 */
const UserEventSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    eventType: {
        type: String,
        enum: ['view', 'add_to_cart', 'order', 'search', 'favorite', 'remove_from_cart'],
        required: true
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
    },
    productId: String, // Denormalized for faster queries
    productName: String,
    productCategory: String,

    // Event metadata
    metadata: {
        quantity: Number,
        price: Number,
        size: String,
        addons: [String],
        searchQuery: String,
        timeOfDay: String, // morning/afternoon/evening/night
        sessionId: String
    },

    // Contextual data
    timestamp: {
        type: Date,
        default: Date.now,
        index: true
    },
    hourOfDay: Number, // 0-23
    dayOfWeek: Number, // 0-6

}, {
    timestamps: true
});

// Indexes for fast queries
UserEventSchema.index({ user: 1, timestamp: -1 });
UserEventSchema.index({ user: 1, eventType: 1, timestamp: -1 });
UserEventSchema.index({ product: 1, eventType: 1 });
UserEventSchema.index({ timestamp: -1 });

// Static method to log event
UserEventSchema.statics.logEvent = async function (userId, eventType, productData, metadata = {}) {
    const now = new Date();
    const event = {
        user: userId,
        eventType,
        product: productData?._id,
        productId: productData?.id,
        productName: productData?.name,
        productCategory: productData?.category,
        metadata,
        timestamp: now,
        hourOfDay: now.getHours(),
        dayOfWeek: now.getDay()
    };

    return await this.create(event);
};

module.exports = mongoose.model('UserEvent', UserEventSchema);
