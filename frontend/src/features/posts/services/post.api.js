import axios from 'axios'

let api=axios.create({
    baseURL:"http://localhost:3000/api/post",
    withCredentials:true
})

// get feed

async function getFeed(){
   let res=await api.get("/feed")
   
   return res.data
    
}
async function myPosts(){
   let res=await api.get("/")
   return res.data
    
}
async function createPost(caption,image){
   let res=await api.post("/",{
    caption,
    image
   })
   return res.data
    
}
async function postDetails(){
   let res=await api.get("/:id")
   return res.data
    
}

export {getFeed,postDetails,createPost,myPosts}