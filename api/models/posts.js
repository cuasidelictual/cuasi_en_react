const mongoose = require('mongoose'); 

const postSchema = new mongoose.Schema({
    title: {
        type: String, 
        required: [true, "Necesito un titulo para tu post =)"]
    }, 
    content: {
        type: String, 
        require: [true, "Necesito contenido para tu post"]
    }, 
    tags: {
        type: String, 
        require: [true, "Agregá un tag al menos"]
    }, 
    category: {
        type: String, 
        require: [true, "Agregá una categoría dale"]
    },
    createdAt: {
        type: Date, 
        default: Date.now
    },
    updatedAt: {
        type: Date, 
        default: Date.now
    }
})

module.exports = mongoose.model('Post', postSchema); 