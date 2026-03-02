let postModel=require("../models/post.schema")
let userModel=require("../models/user.schema")
let jwt=require('jsonwebtoken')
let ImageKit=require("@imagekit/nodejs")
let {toFile}=require("@imagekit/nodejs")
const likeModel = require("../models/like.schema")

const client = new ImageKit({
  privateKey: process.env['IMAGEKIT_PRIVATE_KEY'], 
});



async function createPostController(req,res){
    let decoded=req.user.id
    let file=req.file
    
    const response=await client.files.upload({
       file: await toFile(Buffer.from(file.buffer), 'file'),
        fileName:file.originalname,
        folder:"posts"
    })
    let newPost= await postModel.create({
        caption:req.body.caption,
        imageUrl:response.url,
        user:decoded.id
    })
    res.status(201).json({
        message: "Uploaded successfully",
        data:newPost
    })
    

}

async function getPostController(req,res){
    let decoded=req.user.id
    let posts=await postModel.find({user:decoded.id})
    res.status(200).json({posts})

}


async function getPostDetailsController(req,res){
    let decoded=req.user.id
    let posts=await postModel.findOne({_id:req.params.postId})
    if(posts.user.equals(decoded.id)){
        res.status(200).json({posts})
    }
    else{
        res.status(401).json({
            msg:"unauthorized access"
        })
    }
    

}

async function likeController(req,res){
    let user=req.user.username
    let post=req.params.postId
    let checkPost=await postModel.findOne({_id:post})
    if(!checkPost){
        return res.status(400).json({
            msg:"post doesnt exist"
        })
    }
    let checkLike=await likeModel.findOne({user,post})
    
    if(checkLike){
        console.log()
        return res.status(200).json({
            msg:"already Liked",
            like:checkLike
            
            
        })
    }
    let like=await likeModel.create({user,post})
    res.status(200).json({
        msg:"liked",
        like

    })
    

}
async function unlikeController(req,res){
    let user=req.user.username
    let post=req.params.postId
    let checkPost=await postModel.findOne({_id:post})
    if(!checkPost){
        return res.status(400).json({
            msg:"post doesnt exist"
        })
    }
    let checkLike=await likeModel.findOne({user,post})
    if(!checkLike){
        return res.status(200).json({
            msg:"not already Liked"
        })
    }
    let unlike=await likeModel.findOneAndDelete({user,post})
    res.status(200).json({
        msg:"unliked",
        unlike

    })

}



async function getPostFeed(req,res){
    const posts=await postModel.find().populate("user")
    .map(async(post))
    res.status(200).json({
        message:"post fetched success",
        posts
    })
} 

module.exports={createPostController,getPostController,getPostDetailsController,likeController,unlikeController,getPostFeed}