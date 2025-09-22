const User = require('../models/users'); 
const { validationResult } = require('express-validator'); 
const bcrypt = require('bcryptjs'); 


exports.getAllUsers = async (req,res, next)  => {
    try {
        const users = await User.find({}); 
        res.status(200).json(users)
    } 
    catch(err){
        res.status(500).json({message: 'Error obteniendo los usuarios', error: err.message})
        next(error); 

    }

}

exports.createUser = async (req,res,next) => {
    try{
        const fullname = req.body.fullname;  
        const email = req.body.email; 
        const password = req.body.password;
        const errors = validationResult(req); 
            if(!errors.isEmpty()){
                res.status(422).json({message: 'Fallamos la validación man', errors: errors.array()})
            }       
        
        
        bcrypt.hash(password,12)
            .then(hashedPwd => {
                const user = new User({
                    email: email, 
                    password: hashedPwd, 
                    fullname: fullname
                });
                return user.save(); 
            }).then(result => {
                res.status(201).json({
                message: 'Man creamos un user', 
                data: result
                })})
                           
            
   
    } catch(error){
        next(error);
    }
}

