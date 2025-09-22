const mongoose = require('mongoose'); 

const userSchema = new mongoose.Schema({
    fullname: {
        type: String, 
        required: [true, "El nombre es obligatorio loko"]},
    email: {
        type: String, 
        required: [true, "El email es obligatorio loko"]
    },
    password: {
        type: String, 
        required: [true, "El password es obligatorio loko"],
        minlength: [6, "loko la contraseña son 6 cositos minimo"]
    },
    createdAt: {
        type: Date, 
        default: Date.now
    },
    updatedAt: {
        type: Date, 
        default: Date.now
    }   
},{
    timestamps: true
});

module.exports = mongoose.model('User', userSchema);