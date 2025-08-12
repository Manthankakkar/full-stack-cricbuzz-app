const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');
const playerRoutes = require('./routes/playerRoutes');
const Player = require('./models/player');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api', playerRoutes);

// Sync DB
sequelize.sync().then(() => console.log("✅ DB Synced"));

// Start Server
app.listen(5000, () => console.log('🚀 Server running on http://localhost:5000'));
