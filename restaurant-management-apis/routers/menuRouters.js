const router = require('express').Router();
const MenuItem = require('../models/MenuItem');
const jwt = require('jsonwebtoken');

// Verify token directly here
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

// UPDATE menu item
router.put('/:id', verifyToken, async (req, res) => {
    try {
        const updated = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (e) {
        console.error('UPDATE menu item error:', e);
        res.status(500).json({ message: "Failed to update menu item", error: e.message });
    }
});

// DELETE menu item
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        await MenuItem.findByIdAndDelete(req.params.id);
        res.json({ message: "Menu item deleted" });
    } catch (e) {
        console.error('DELETE menu item error:', e);
        res.status(500).json({ message: "Failed to delete menu item", error: e.message });
    }
});

module.exports = router;
