const jwt  = require('jsonwebtoken')

module.exports = (req,res,next) => {
    const token = req.get('Authorization').split(' ')[1];     
    let decodedToken; 

    try{
        console.log(token); 
        decodedToken = jwt.verify(token, 'superpass'); 
        console.log(decodedToken); 


    } catch (err) {
        err.statusCode = 404; 
        throw err; 
    }
    if(!decodedToken){
        const error = new Error ('Not Authenticated'); 
        error.statusCode  = 401; 
        throw error; 
    }
    req.userId = decodedToken.userId; 
    req.email = decodedToken.email;
    next(); 
}