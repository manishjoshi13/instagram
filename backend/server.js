require("dotenv").config()
let app=require("./src/app")
let connectDB=require("./src/config/database")
let authRouter=require("./src/routes/auth.route")
let postRouter=require("./src/routes/post.route")



connectDB()

app.listen(3000,()=>{
    console.log("Listening")
})
app.use("/api/auth",authRouter)
app.use("/api/post",postRouter)



