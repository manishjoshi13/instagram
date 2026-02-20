let mongoose=require("mongoose")

let postSchema=new mongoose.Schema({
    caption:{
        type:String,
        default:""

    },
    imageUrl:{
        type:String,
        required:[true,"image url is must"]
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:true,
    }
})
let postModel=mongoose.model("posts",postSchema)
module.exports=postModel