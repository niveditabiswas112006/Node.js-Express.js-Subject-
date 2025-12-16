const router = require('express').Router();
const Restaurant = require('../models/Restaurant');
const MenuItem = require('../models/MenuItem');
const jwt = require('jsonwebtoken');

// Token Verification Function
function verifyToken(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        console.error('No authorization header provided');
        return res.status(401).json({ message: "Token required" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
        console.error('No token found in authorization header');
        return res.status(401).json({ message: "Token required" });
    }

    try {
        const decoded = jwt.verify(token, "SECRET123");
        req.user = decoded;
        next();
    } catch (e) {
        console.error('Token verification failed:', e.message);
        return res.status(403).json({ message: "Invalid or expired token", error: e.message });
    }
}

// GET all restaurants
router.get('/', async (req, res) => {
    try {
        const data = await Restaurant.find();
        res.json(data);
    } catch (e) {
        console.error('GET all restaurants error:', e);
        res.status(500).json({ message: "Failed to fetch restaurants", error: e.message });
    }
});

// GET restaurant by ID
router.get('/:id', async (req, res) => {
    try {
        const data = await Restaurant.findById(req.params.id);
        res.json(data);
    } catch (e) {
        console.error('GET restaurant by ID error:', e);
        res.status(500).json({ message: "Failed to fetch restaurant", error: e.message });
    }
});

// CREATE restaurant (JWT required)
router.post('/', verifyToken, async (req, res) => {
    try {
        const data = await Restaurant.create(req.body);
        res.json({ message: "Restaurant created", data });
    } catch (e) {
        console.error('CREATE restaurant error:', e);
        res.status(500).json({ message: "Failed to create restaurant", error: e.message });
    }
});

// UPDATE restaurant
router.put('/:id', verifyToken, async (req, res) => {
    try {
        const updated = await Restaurant.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (e) {
        console.error('UPDATE restaurant error:', e);
        res.status(500).json({ message: "Failed to update restaurant", error: e.message });
    }
});

// DELETE restaurant
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        await Restaurant.findByIdAndDelete(req.params.id);
        res.json({ message: "Restaurant deleted" });
    } catch (e) {
        console.error('DELETE restaurant error:', e);
        res.status(500).json({ message: "Failed to delete restaurant", error: e.message });
    }
});

// GET menu of a restaurant
router.get('/:id/menu', async (req, res) => {
    try {
        const menu = await MenuItem.find({ restaurantId: req.params.id });
        res.json(menu);
    } catch (e) {
        console.error('GET restaurant menu error:', e);
        res.status(500).json({ message: "Failed to fetch menu", error: e.message });
    }
});

// ADD menu item (inside restaurant)
router.post('/:id/menu', verifyToken, async (req, res) => {
    try {
        const menuItem = await MenuItem.create({
            restaurantId: req.params.id,
            ...req.body
        });
        res.json(menuItem);
    } catch (e) {
        console.error('CREATE menu item error:', e);
        res.status(500).json({ message: "Failed to create menu item", error: e.message });
    }
});

module.exports = router;
