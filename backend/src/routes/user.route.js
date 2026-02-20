const { followController, unfollowController } = require("../controllers/user.controller")
const authenticate = require("../middleware/auth.middleware")

let express=require("express")
let userRouter=express.Router()



userRouter.post("/follow/:username",authenticate,followController)

userRouter.post("/unfollow/:username",authenticate,unfollowController)


module.exports=userRouter