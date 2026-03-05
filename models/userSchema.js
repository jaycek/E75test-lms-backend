const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        
        min:6
    },
    role:{
        type:String,
        enum:['admin','mentor'],
        default:'mentor'
    }

})

module.exports = mongoose.model("users",userSchema)