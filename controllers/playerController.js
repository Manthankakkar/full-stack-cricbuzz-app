const Player = require('../models/player');

// Create Player
exports.createPlayer = async (req, res) => {
  try {
    const player = await Player.create(req.body);
    res.json(player);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get All Players
exports.getAllPlayers = async (req, res) => {
  try {
    const players = await Player.findAll();
    res.json(players);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get Player by Name
exports.getPlayerByName = async (req, res) => {
  try {
    const player = await Player.findOne({ where: { name: req.params.name } });
    if (!player) return res.status(404).json({ message: 'Player not found' });
    res.json(player);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Player
exports.updatePlayer = async (req, res) => {
  try {
    const player = await Player.findByPk(req.params.id);
    if (!player) return res.status(404).json({ message: 'Player not found' });

    await player.update(req.body);
    res.json(player);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
