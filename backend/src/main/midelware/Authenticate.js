const jwt =require('jsonwebtoken')
const auth =async(req,res,next)=>{
    const token =req.headers.p?.split(' ')[1]
    if(!token){
        return res.status(400).json({message:'there is not token'})
    }
    const verify = await jwt.verify(token,process.env.Secret_key)
    
    if(!verify){
        return res.status(400).json({message:'expired token'})
    }
    req.user =verify
    next()

}
module.exports=auth;