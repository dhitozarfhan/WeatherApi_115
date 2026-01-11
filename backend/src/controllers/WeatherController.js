const { WeatherData } = require('../models');
const { Op } = require('sequelize');

const WeatherController = {
    getCurrent: async (req, res) => {
        try {
            const { location } = req.query;
            const query = location ? { location: { [Op.like]: `%${location}%` } } : {};
            const data = await WeatherData.findAll({
                where: query,
                order: [['createdAt', 'DESC']],
                limit: 10
            });
            res.json(data);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    // Seed some dummy data for the project
    seedData: async (req, res) => {
        try {
            const cities = ['Jakarta', 'Surabaya', 'Bandung', 'Medan', 'Semarang', 'Makassar'];
            const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Stormy'];

            const dummyData = cities.map(city => ({
                location: city,
                temperature: Math.floor(Math.random() * (35 - 24) + 24),
                condition: conditions[Math.floor(Math.random() * conditions.length)],
                humidity: Math.floor(Math.random() * (90 - 60) + 60),
                windSpeed: parseFloat((Math.random() * 20).toFixed(1)),
                date: new Date().toISOString().split('T')[0]
            }));

            await WeatherData.bulkCreate(dummyData);
            res.json({ message: 'Dummy data seeded' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};

module.exports = WeatherController;
