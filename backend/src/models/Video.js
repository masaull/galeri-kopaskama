const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Menu = require('./Menu');

const Video = sequelize.define('Video', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  thumbnail: {
    type: DataTypes.STRING,
    allowNull: true
  },
  type: {
    type: DataTypes.ENUM('image', 'video'),
    defaultValue: 'image'
  },
  views: {
    type: DataTypes.STRING,
    defaultValue: '0'
  },
  time: {
    type: DataTypes.STRING,
    defaultValue: 'Baru saja'
  }
}, {
  timestamps: true
});

// Relasi: Satu Menu memiliki banyak Video
Menu.hasMany(Video, { onDelete: 'CASCADE' });
Video.belongsTo(Menu);

module.exports = Video;
