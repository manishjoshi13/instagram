const { followController, unfollowController,pendingRequestsController,statusUpdateController} = require("../controllers/user.controller")
const authenticate = require("../middleware/auth.middleware")

let express=require("express")
let userRouter=express.Router()



userRouter.post("/follow/:username",authenticate,followController)
userRouter.get("/follow/pending",authenticate,pendingRequestsController)
userRouter.patch("/follow/state/:username",authenticate,statusUpdateController)
userRouter.post("/unfollow/:username",authenticate,unfollowController)


module.exports=userRouter