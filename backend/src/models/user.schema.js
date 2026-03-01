let mongoose=require("mongoose")

let userSchema=new mongoose.Schema({
    username:{
        type:String,
        unique:[true,"Username already exists"],
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:[true,"Username already exists"]
    },
    bio:{
        type:String
    },
    password:{
        type:String,
        required:true,
        select:false,
       

    },
    profile_pic:{
        type:String,
        default:"https://imgs.search.brave.com/7_-25qcHnU9PLXYYiiK-IwkQx93yFpp__txSD1are3s/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAwLzY0LzY3LzYz/LzM2MF9GXzY0Njc2/MzgzX0xkYm1oaU5N/NllwemIzRk00UFB1/RlA5ckhlN3JpOEp1/LmpwZw"

    }
})
let userModel=mongoose.model("users",userSchema)
module.exports=userModel