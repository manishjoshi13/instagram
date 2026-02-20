let mongoose=require("mongoose")


let followSchema=new mongoose.Schema({
    follower:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
    },
    followee:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
    },
   
    
},{ timestamps:true})

let followModel=mongoose.model("follows",followSchema)
