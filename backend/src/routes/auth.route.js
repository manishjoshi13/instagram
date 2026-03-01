let {Router}=require("express")
let router=Router()
let {registerController,logoutController,loginController,getmeController} =require("../controllers/auth.controller")
let authenticate=require("../middleware/auth.middleware")

router.post("/register",registerController)
router.post("/login",loginController)
router.post("/logout",logoutController)
router.get("/get-me",authenticate,getmeController)

module.exports=router