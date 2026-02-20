let express=require("express")
let router=express.Router()
let {createPostController,getPostController, getPostDetailsController}=require("../controllers/post.controller")
let upload=require("../config/multer")
let authenticate=require("../middleware/auth.middleware")

router.post("/",authenticate,upload.single("image"),createPostController)
router.get("/",authenticate,getPostController)
router.get("/:postId",authenticate,getPostDetailsController)


module.exports=router

