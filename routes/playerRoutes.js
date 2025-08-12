const express = require('express');
const router = express.Router();
const playerController = require('../controllers/playerController');

router.post('/players', playerController.createPlayer);
router.get('/players', playerController.getAllPlayers);
router.get('/players/:name', playerController.getPlayerByName);
router.put('/players/:id', playerController.updatePlayer);

module.exports = router;
