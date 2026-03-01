let express=require("express")
let router=express.Router()
let {createPostController,getPostController, getPostDetailsController, likeController, unlikeController, getPostFeed}=require("../controllers/post.controller")
let upload=require("../config/multer")
let authenticate=require("../middleware/auth.middleware")

router.post("/",authenticate,upload.single("image"),createPostController)
router.get("/",authenticate,getPostController)
router.get("/feed",authenticate,getPostFeed)
router.get("/:postId",authenticate,getPostDetailsController)



router.post("/like/:postId",authenticate,likeController)
router.post("/unlike/:postId",authenticate,unlikeController)


module.exports=router

