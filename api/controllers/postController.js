const Post = require('../models/posts');
const { validationResult } = require('express-validator'); 

exports.createPost = async (req,res, next) => {
    try {
        const title = req.body.title; 
        const content = req.body.content; 
        const tags = req.body.tags; 
        const category = req.body.category; 
        const errors = validationResult(req); 
        if(!errors.isEmpty()){
            res.status(422).json({message: 'Fallamos la validación man', errors: errors.array()})
        }
        const post = new Post({
            title: title, 
            content: content, 
            tags: tags, 
            category: category, 

        });

        const result = await post.save(); 
        res.status(201).json({message: 'Listo, post creado', data: result})
    }
    catch (error) {
        next(error); 
    }

}

exports.getAllPosts = async (req,res,next) => {
    try
    {
        const posts = await Post.find({}); 
        res.status(201).json(posts)
    } 
    catch (error) {
        res.status(500).json({message: "Hay un temita trayendo todos los posts ", error: error.message})
    }
}