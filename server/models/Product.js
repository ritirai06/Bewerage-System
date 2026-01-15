const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: {
        type: String,
        required: true,
        enum: ['Coffee', 'Tea', 'Shake', 'Mocktail', 'Smoothie', 'Juice', 'Other', 'coffee', 'tea', 'shake', 'mocktail', 'smoothie', 'juice', 'other']
    },
    description: { type: String, required: true },
    ingredients: [String],
    preparationSteps: [String],
    price: { type: Number, required: true },
    image: { type: String, required: true },
    videoUrl: String,

    // AI Recommendation Fields
    timeOfDay: {
        type: [String],
        enum: ['morning', 'afternoon', 'evening', 'night', 'anytime'],
        default: ['anytime']
    },
    isHot: { type: Boolean, default: false },
    isCold: { type: Boolean, default: true },
    caffeineLevel: {
        type: String,
        enum: ['none', 'low', 'medium', 'high'],
        default: 'none'
    },
    sugarLevel: {
        type: String,
        enum: ['none', 'low', 'medium', 'high'],
        default: 'medium'
    },
    tags: [String], // e.g., ['energizing', 'refreshing', 'creamy', 'fruity']
    popularityScore: { type: Number, default: 0 },
    pairsWith: [String], // Product IDs that pair well
    inStock: { type: Boolean, default: true },

    // Analytics
    viewCount: { type: Number, default: 0 },
    orderCount: { type: Number, default: 0 },
    lastOrderedAt: { type: Date }
}, {
    timestamps: true
});

// Index for faster queries
productSchema.index({ category: 1, timeOfDay: 1 });
productSchema.index({ popularityScore: -1 });
productSchema.index({ inStock: 1 });

module.exports = mongoose.model('Product', productSchema);
