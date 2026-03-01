let mongoose=require("mongoose")

let likeSchema=new mongoose.Schema({
    post:{
        type:mongoose.Schema.Types.ObjectId,
        required:true
    },
    user:{
        type:String,
        required:true

    }
},{
    timestamps:true
})
likeSchema.index({post:1,user:1},{unique:true})

let likeModel=mongoose.model("likes",likeSchema)

module.exports=likeModel