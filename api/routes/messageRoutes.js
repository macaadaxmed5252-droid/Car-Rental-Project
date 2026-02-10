const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');
const authenticateJWT = require('../middleware/authenticateJWT');
const authController = require('../controllers/authController');

router.post('/', messageController.createMessage);
router.get('/', authenticateJWT, authController.checkAdmin, messageController.getAllMessages);

module.exports = router;
