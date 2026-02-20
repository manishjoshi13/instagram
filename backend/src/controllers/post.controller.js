let postModel=require("../models/post.schema")
let userModel=require("../models/user.schema")
let jwt=require('jsonwebtoken')
let ImageKit=require("@imagekit/nodejs")
let {toFile}=require("@imagekit/nodejs")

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
    let newPost= await postModel.insertOne({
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


module.exports={createPostController,getPostController,getPostDetailsController}