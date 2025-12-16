const router = require('express').Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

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


// REGISTER
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const hashed = await bcrypt.hash(password, 10);
        const user = new User({ username, email, password: hashed });

        await user.save();
        res.json({ message: "User registered successfully" });
    } catch (e) {
        console.error('Register error:', e);
        res.status(500).json({ message: "Registration failed", error: e.message });
    }
});

// LOGIN
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const user = await User.findOne({ email });
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

        // JWT generate
        const token = jwt.sign({ id: user._id }, "SECRET123", { expiresIn: "1d" });

        res.json({ message: "Login successful", token });
    } catch (e) {
        console.error('Login error:', e);
        res.status(500).json({ message: "Login failed", error: e.message });
    }
});

module.exports = router;
