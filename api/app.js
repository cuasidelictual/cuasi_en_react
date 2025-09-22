const express = require('express'), 
    app = express(),
    mongoose = require('mongoose'); 

app.use(express.json())


//CORS Headers
app.use((req,res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*'); 
    res.setHeader('Access-Control-Allow-Methods', 'OPTIONS,GET,POST,PUT,PATCH,DELETE'); 
    res.setHeader('Access-Control-Allow-Headers', 'Content-type, Authorization'); 
    next(); 
}); 

//routes

const userRoutes = require('./routes/users'); 
const indexRoutes= require('./routes/index'); 
const signInRoutes = require('./routes/auth'); 
const postRoutes = require('./routes/post'); 

app.use(userRoutes); 
app.use(indexRoutes);
app.use(signInRoutes); 
app.use(postRoutes); 

mongoose.connect('mongodb://127.0.0.1:27017/cuasidelictual');




app.listen(8080, console.log("SERVER OK")); 