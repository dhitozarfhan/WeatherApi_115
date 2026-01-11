const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/AuthController');
const WeatherController = require('../controllers/WeatherController');
const DashboardController = require('../controllers/DashboardController');
const authMiddleware = require('../middleware/authMiddleware');
const apiKeyValidation = require('../middleware/apiKeyValidation');

// Auth Routes (Dashboard)
router.post('/auth/register', AuthController.register);
router.post('/auth/login', AuthController.login);
router.post('/auth/generate-key', authMiddleware, AuthController.generateKey);
router.get('/dashboard/stats', authMiddleware, DashboardController.getStats);

/**
 * @swagger
 * /weather/current:
 *   get:
 *     summary: Retrieve current weather data
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: query
 *         name: location
 *         schema:
 *           type: string
 *         description: City name
 *     responses:
 *       200:
 *         description: A list of weather records
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 */
router.get('/weather/current', apiKeyValidation, WeatherController.getCurrent);

// Maintenance / Demo Routes
router.post('/admin/seed', WeatherController.seedData);

module.exports = router;
