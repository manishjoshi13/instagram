let mongoose=require("mongoose")


let followSchema=new mongoose.Schema({
    follower:{
        type:String,
        required:true,
    },
    followee:{
        type:String,
        required:true,
    },
   state:{
    type:String,
    
    enum:["pending","approved","rejected"],
    default:"pending",
   }
    
},{ timestamps:true})
followSchema.index({follower:1,followee:1},{unique:true})

let followModel=mongoose.model("follows",followSchema)
module.exports=followModel
