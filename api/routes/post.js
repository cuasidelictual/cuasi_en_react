const express = require('express'); 
const { body } = require('express-validator'); 
const isAuth = require('../middleware/isAuth'); 
const postController = require('../controllers/postController'); 
const router = express.Router(); 

router.get('/posts', isAuth, postController.getAllPosts); 
router.post('/post',isAuth, postController.createPost); 


module.exports = router; 