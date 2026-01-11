const { User } = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

const AuthController = {
    register: async (req, res) => {
        try {
            const { username, password } = req.body;
            const hashedPassword = await bcrypt.hash(password, 10);
            const user = await User.create({ username, password: hashedPassword });
            res.status(201).json({ message: 'User registered successfully' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

    login: async (req, res) => {
        try {
            const { username, password } = req.body;
            const user = await User.findOne({ where: { username } });
            if (!user || !(await bcrypt.compare(password, user.password))) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }
            const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET || 'secret_key');
            res.json({ token, user: { id: user.id, username: user.username, apiKey: user.apiKey } });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    generateKey: async (req, res) => {
        try {
            const apiKey = `wi_${uuidv4().replace(/-/g, '')}`;
            await User.update({ apiKey }, { where: { id: req.user.id } });
            res.json({ apiKey });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};

module.exports = AuthController;
