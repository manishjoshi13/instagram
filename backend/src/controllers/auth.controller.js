let userModel=require("../models/user.schema")
let jwt=require('jsonwebtoken')
let bcrypt=require("bcrypt")


// Post /api/auth/register

async function registerController(req,res){
    let {username,email,password,bio,profile_pic}=req.body
    
    let checkExistence=await userModel.findOne({$or:[
        {username},{email}
    ]})
    if(checkExistence && (email || username)){
        if(checkExistence.username===username){
            return res.status(409).json({
                msg:"Username already exists"
        })
        }
        

        else if(checkExistence.email===email){
            return res.status(409).json({
                msg:"Email already registered"
        })
        }
  
    }
    let hashed= await bcrypt.hash(password,12)
    let newUser=await userModel.insertOne({username,email,bio,profile_pic,password:hashed})
    

    
    let token=jwt.sign({id:newUser._id,username:newUser.username},process.env.JWT_SECRET,{expiresIn:'3d'})
    res.cookie("token",token)
    res.status(201).json({
        msg:"new user created",
        user:{
            email:newUser.email,
            username:newUser.username,
            bio:newUser.bio,
            profile_pic:newUser.profile_pic

        }
        
    })

}
// Post /api/auth/login

async function loginController(req,res){
    let {username,email,password}=req.body
    let user=await userModel.findOne({$or:[
        {email},
        {username}]
    }).select("+password")
    if(!user){
        return res.status(400).json({msg:"user doesnt exist"})
    }
    let checkPass=await bcrypt.compare(password,user.password)
    if(!checkPass){
        return res.status(400).json({
            msg:"wrong password"
        })
    }
     let token=jwt.sign({id:user._id,username:user.username},process.env.JWT_SECRET,{expiresIn:'3d'})
    res.cookie("token",token)
    res.status(201).json({
        msg:"user logged in",
        user:{
            email:user.email,
            username:user.username,
            bio:user.bio,
            profile_pic:user.profile_pic

        }
    })

}

// Post /api/auth/logout

async function logoutController(req,res){
    res.cookie("token","")
    res.json({msg:"logged out"})

}

async function getmeController(req,res){
    let id=req.user.id
    let user=await userModel.findById(id)
    res.status(200).json({user})

}
module.exports={registerController,loginController,logoutController,getmeController}