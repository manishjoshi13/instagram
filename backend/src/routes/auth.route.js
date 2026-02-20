let {Router}=require("express")
let router=Router()
let {registerController,logoutController,loginController} =require("../controllers/auth.controller")

router.post("/register",registerController)
router.post("/login",loginController)
router.post("/logout",logoutController)

module.exports=router