const mongoose =require('mongoose')
const User = new mongoose.Schema({
    name :String,
    email:{
        type:String,  
    },
    password:String,
    role:{
        type:String
    }
})
module.exports=mongoose.model('User',User);