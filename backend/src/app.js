let express=require("express")
let app=express()
let cookieParser=require('cookie-parser')

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

module.exports=app