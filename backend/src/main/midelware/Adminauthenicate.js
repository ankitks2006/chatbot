const User = require('../models/User')
const Admin =async(req,res,next)=>{
const id = req.user
const userfind = await User.findById(id.userid)
if(userfind.role!=='Admin'){
    return res.status(400).json({message:'not valid user'})
}
next()
}
module.exports=Admin