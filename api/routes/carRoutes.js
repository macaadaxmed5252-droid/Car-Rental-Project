const express = require('express');
const router = express.Router();
const carController = require('../controllers/carController');
const authenticateJWT = require('../middleware/authenticateJWT');
const authController = require('../controllers/authController');

// Public read
router.get('/', carController.getAllCars);
router.get('/:id', carController.getCarById);

// Admin protected write
router.post('/', authenticateJWT, authController.checkAdmin, carController.createCar);
router.put('/:id', authenticateJWT, authController.checkAdmin, carController.updateCar);
router.delete('/:id', authenticateJWT, authController.checkAdmin, carController.deleteCar);

module.exports = router;
