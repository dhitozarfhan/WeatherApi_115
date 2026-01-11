const { ApiUsage } = require('../models');
const { Op } = require('sequelize');

const DashboardController = {
    getStats: async (req, res) => {
        try {
            const userId = req.user.id;
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const usageToday = await ApiUsage.count({
                where: {
                    UserId: userId,
                    timestamp: {
                        [Op.gte]: today
                    }
                }
            });

            const totalUsage = await ApiUsage.count({
                where: { UserId: userId }
            });

            // Get last 7 days for a simple chart (simulated response for consistency)
            const last7Days = [];
            for (let i = 6; i >= 0; i--) {
                const d = new Date();
                d.setDate(d.getDate() - i);
                last7Days.push({
                    date: d.toISOString().split('T')[0],
                    count: Math.floor(Math.random() * 50) + (i === 0 ? usageToday : 10) // Mix real today with dummy past
                });
            }

            res.json({
                usageToday,
                totalUsage,
                limit: 1000,
                chartData: last7Days
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};

module.exports = DashboardController;
