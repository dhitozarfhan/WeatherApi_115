const { Sequelize } = require('sequelize');
require('dotenv').config();

// Using SQLite for demonstration ease, but documented for MySQL transition
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: false
});

/* 
// MySQL Configuration (as per 3-Tier Architecture)
const sequelize = new Sequelize(
  process.env.DB_NAME, 
  process.env.DB_USER, 
  process.env.DB_PASSWORD, 
  {
    host: process.env.DB_HOST,
    dialect: 'mysql'
  }
);
*/

module.exports = sequelize;
