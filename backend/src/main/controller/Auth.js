const User = require('../models/User')
const bcrypt = require('bcryptjs')
const token = require('../utile/Token')

exports.Register = async(req,res)=>{
    const {name,email,password}=req.body;
try{
    const existing = await User.findOne({email})
    if (existing){
        return res.json({message:"the email is allready existing"})
    }
    const hasspassword = await bcrypt.hash(password,10)
    const user =  User({
        name,email,password:hasspassword
    })
    
     await user.save()
     res.json({message:"user created "})    
}catch(error){
    res.json({message:'user not created',error})
}

}
exports.login = async(req,res)=>{
   const {email,password}=req.body
   try{
    const existing = await User.findOne({email})
    if(!existing){
       return res.status(400).json({message:"not correct email"})
    }
    const match = await bcrypt.compare(password,existing.password)
    if(!match){
       return res.status(400).json({message:"not correct password"}) 
    }
    const Token =token(existing.id)
    const user = await User.findOne({email}).select('-password')
    res.json({Token,user})

   }catch(error){
    res.json({messag:"not login"})
   }
}