const { User, ApiUsage } = require('../models');

const apiKeyValidation = async (req, res, next) => {
    const apiKey = req.header('x-api-key');
    if (!apiKey) return res.status(401).json({ error: 'Access denied. No API Key provided.' });

    const user = await User.findOne({ where: { apiKey } });
    if (!user) return res.status(403).json({ error: 'Invalid API Key.' });

    // Simple Rate Limiting (e.g., 1000 requests per day for Free tier)
    const usageCount = await ApiUsage.count({
        where: {
            UserId: user.id,
            timestamp: {
                [require('sequelize').Op.gt]: new Date(new Date() - 24 * 60 * 60 * 1000)
            }
        }
    });

    if (usageCount >= 1000) {
        return res.status(429).json({ error: 'Rate limit exceeded. Please upgrade your plan.' });
    }

    req.user = user;

    // Log usage (Async)
    ApiUsage.create({
        UserId: user.id,
        endpoint: req.originalUrl
    }).catch(err => console.error('Logging error:', err));

    next();
};

module.exports = apiKeyValidation;
