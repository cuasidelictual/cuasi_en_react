const express = require('express');
const { body } = require('express-validator'); 
const usersController = require('../controllers/userController'); 
const User = require('../models/users'); 
const isAuth = require('../middleware/isAuth'); 

const router = express.Router(); 

router.get('/users', isAuth, usersController.getAllUsers); 

router.post('/user', [
    body('fullname').notEmpty(),
    body('email').isEmail().isLength({min: 5}).withMessage('Mostri si te querés registrar necesito un email valido')
    .custom((value, {req}) => {
        return User.findOne({email: value}).then(userDoc => {
            if(userDoc){
                return Promise.reject('El email que me diste ya existe'); 
            }
        })
    }),
    body('password').trim().notEmpty()
] , isAuth, usersController.createUser);

module.exports = router;