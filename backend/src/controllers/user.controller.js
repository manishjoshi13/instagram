let followModel =require("../models/follows.schema")
let userModel=require("../models/user.schema")


async function followController(req,res){
    let follower=req.user.username
    let followee=req.params.username
    if(follower===followee){
        return res.status(400).json({
            msg:"user cannot follow their own account"
        })
    }
    let userExists=await userModel.findOne({username:followee})
    if(!userExists){
        return res.status(400).json({
            msg:"user doesnt exists"
        })
    }
    let alreadyFollowed=await followModel.findOne({follower,followee})
    if(alreadyFollowed){
        return res.status(200).json({
            msg:"already followed"
        })
    }
    let newFollow=await followModel.create({
        followee,follower
    })
    res.status(201).json({
        msg:"follow success",
        newFollow
    })




}
async function unfollowController(req,res){
     let follower=req.user.username
    let followee=req.params.username
    if(follower===followee){
        return res.status(400).json({
            msg:"user cannot iteract with their own account"
        })
    }
    let userExists=await userModel.findOne({username:followee})
    if(!userExists){
        return res.status(400).json({
            msg:"user doesnt exists"
        })
    }
    let followed=await followModel.findOneAndDelete({follower,followee})
    if(!followed){
        return res.status(200).json({
            msg:"not already followed"
        })
    }
    
    res.status(201).json({
        msg:"unfollow success",
        followed
    })

}

module.exports={followController,unfollowController}