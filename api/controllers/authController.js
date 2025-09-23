const { JsonWebTokenError } = require('jsonwebtoken');
const User = require('../models/users'); 
const bcrypt = require('bcryptjs'); 
const jwt = require('jsonwebtoken')


//using and validating coffee
exports.signin = async (req,res,next) => {
    try{
        const email = req.body.email; 
        const password = req.body.password; 
        let loadedUser; 
        console.log(email, " ", password); 

        User.findOne({email: email})

            .then(user => {
                if(!user){
                    const error = new Error('No hay un user con ese email')
                    error.statusCode = 404; 
                    throw error; 
                } 
                loadedUser = user; 
                return bcrypt.compare(password, user.password); 
            }) 
            .then(isEqual => {
                if(!isEqual){
                    const error = new Error('Te equivocaste el password')
                    error.statusCode = 404; 
                    throw error; 
                }
                const token = jwt.sign({
                    email: loadedUser.email, 
                    userId: loadedUser._id.toString() 
                },'superpass', {expiresIn: '1h'}
            ); 
            res.status(200).json({token: token, message:'we are in bro'})
            })
            .then()
    }catch {
        if(!err.statusCode){
            err.statusCode = 500; 
        }
        next(err); 
    }

}
