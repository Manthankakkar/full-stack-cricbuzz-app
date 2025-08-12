const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Player = sequelize.define('Player', {
  name: { type: DataTypes.STRING, allowNull: false },
  age: { type: DataTypes.INTEGER, allowNull: false },
  photoUrl: { type: DataTypes.STRING, allowNull: false },
  totalScore: { type: DataTypes.INTEGER, allowNull: false },
  fifties: { type: DataTypes.INTEGER, allowNull: false },
  centuries: { type: DataTypes.INTEGER, allowNull: false },
  careerSummary: { type: DataTypes.TEXT, allowNull: false },
  averageScore: { type: DataTypes.FLOAT, allowNull: false },
  birthPlace: { type: DataTypes.STRING, allowNull: false }
});

module.exports = Player;
