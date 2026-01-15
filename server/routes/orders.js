const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Order = require('../models/Order');
const Product = require('../models/Product');
const UserEvent = require('../models/UserEvent');
const RecommendationService = require('../services/recommendationService');

// @route   POST api/orders
// @desc    Create a new order
// @access  Private
router.post('/', auth, async (req, res) => {
    try {
        const { items, totalPrice } = req.body;

        // Populate product details
        const populatedItems = await Promise.all(
            items.map(async (item) => {
                const product = await Product.findById(item.product);
                return {
                    ...item,
                    product: product
                };
            })
        );

        const newOrder = new Order({
            user: req.user.id,
            items: populatedItems,
            totalPrice
        });

        const order = await newOrder.save();

        // AI Recommendation System Integration
        try {
            // 1. Log order events for each product
            const timeOfDay = RecommendationService.getTimeOfDay();
            for (const item of populatedItems) {
                if (item.product) {
                    await UserEvent.logEvent(
                        req.user.id,
                        'order',
                        item.product,
                        {
                            quantity: item.quantity,
                            price: item.price,
                            timeOfDay
                        }
                    );

                    // Update product analytics
                    item.product.orderCount = (item.product.orderCount || 0) + item.quantity;
                    item.product.lastOrderedAt = new Date();
                    item.product.popularityScore = (item.product.popularityScore || 0) + (item.quantity * 5);
                    await item.product.save();
                }
            }

            // 2. Update user preferences
            await RecommendationService.updateUserPreferences(req.user.id, {
                ...order.toObject(),
                items: populatedItems
            });

        } catch (aiError) {
            console.error('AI tracking error (non-blocking):', aiError);
            // Don't fail the order if AI tracking fails
        }

        res.json(order);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/orders
// @desc    Get user orders
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id }).sort({ date: -1 });
        res.json(orders);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
