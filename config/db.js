const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('cricketdb', 'root', 'Manthan123', {
  host: 'localhost',
  dialect: 'mysql'
});

sequelize.authenticate()
  .then(() => console.log('✅ Database connected...'))
  .catch(err => console.error('❌ DB connection error:', err));

module.exports = sequelize;
