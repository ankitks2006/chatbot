const mongoose =require('mongoose')
const Mongodb =()=>{
    mongoose.connect(process.env.Mongodb_URl)
            .then(console.log("connected to db"))
            .catch((error)=>{console.log("notconnected to db "+error)})
}
module.exports=Mongodb