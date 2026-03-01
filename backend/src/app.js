let express=require("express")
let app=express()
let cookieParser=require('cookie-parser')
let cors=require('cors')

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())
app.use(cors({origin:"http://localhost:5173",credentials:true
    
}))

module.exports=app