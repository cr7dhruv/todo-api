// src/config/db.js
require('dotenv').config();
const { Sequelize } = require('sequelize');

const { DATABASE_URL, DB_NAME, DB_USER, DB_PASS, DB_HOST, DB_PORT } = process.env;

const sequelize = DATABASE_URL
  ? new Sequelize(DATABASE_URL, { dialect: 'postgres', logging: false })
  : new Sequelize(DB_NAME, DB_USER, DB_PASS, {
      host: DB_HOST || '127.0.0.1',
      port: DB_PORT || 5432,
      dialect: 'postgres',
      logging: false
    });

module.exports = sequelize;
