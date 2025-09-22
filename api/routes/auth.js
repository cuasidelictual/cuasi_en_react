const express = require('express'); 
const { body } = require('express-validator'); 
const authController = require('../controllers/authController'); 
const router = express.Router(); 

router.post('/signin',authController.signin); 

module.exports = router; 