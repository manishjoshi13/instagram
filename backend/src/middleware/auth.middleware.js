let jwt=require("jsonwebtoken")
function authenticate(req,res,next){
    let token=req.cookies?.token
    if(!token){
        return res.status(401).json({
            msg:"invalid access authentication required"
        })
    }
    let decoded;
   
    try{
        decoded=jwt.verify(token,process.env.JWT_SECRET)
         req.user=decoded
        next()

    }catch(err){
        return res.status(401).json({
            msg:"invalid access authentication required"
        })
    }
}

module.exports=authenticate