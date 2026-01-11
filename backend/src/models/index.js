const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    apiKey: {
        type: DataTypes.STRING,
        unique: true
    }
});

const WeatherData = sequelize.define('WeatherData', {
    location: {
        type: DataTypes.STRING,
        allowNull: false
    },
    temperature: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    condition: {
        type: DataTypes.STRING,
        allowNull: false
    },
    humidity: {
        type: DataTypes.INTEGER
    },
    windSpeed: {
        type: DataTypes.FLOAT
    },
    date: {
        type: DataTypes.DATEONLY,
        allowNull: false
    }
});

const ApiUsage = sequelize.define('ApiUsage', {
    endpoint: {
        type: DataTypes.STRING,
        allowNull: false
    },
    timestamp: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
});

// Relationships
User.hasMany(ApiUsage);
ApiUsage.belongsTo(User);

module.exports = { User, WeatherData, ApiUsage };
