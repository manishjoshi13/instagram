const mongoose = require("mongoose");

  function connectDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("connected")
    })
    .catch((e)=>{
        console.log("Problem occured in Database connection",e)
    })

}
module.exports=connectDB