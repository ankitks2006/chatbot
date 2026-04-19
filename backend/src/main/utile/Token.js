const jwt =require('jsonwebtoken')
function token(userid){
 return jwt.sign({userid},process.env.Secret_key,{expiresIn:'1h'})
}
module.exports=token