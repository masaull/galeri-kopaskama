// Import Sequelize
const { Sequelize } = require('sequelize');
require('dotenv').config();

// Inisialisasi Instance Sequelize
// Menghubungkan ke database MySQL menggunakan konfigurasi dari .env
const sequelize = new Sequelize(
  process.env.DB_NAME,     // Nama database
  process.env.DB_USER,     // Username database
  process.env.DB_PASSWORD, // Password database
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    logging: false, // Set ke true jika ingin melihat SQL logs di console
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

module.exports = sequelize;
