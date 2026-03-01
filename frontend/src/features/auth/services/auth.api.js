import axios from 'axios'
let api=axios.create({
    baseURL:"http://localhost:3000/api/auth",
    withCredentials:true
})

async function login(username,password){
    try{
        let res=await api.post("/login",{
            username,password
        })
        return res.data
    }
    catch(err){
        throw err
    }
}

async function register(username,email,password){
           
      try{
        let res=await api.post("/register",{
            username,email,password
        })
        console.log(res)
        return res.data
    }
    catch(err){
        throw err
    }
    
        }

async function getMe(){
     try{
        let res=await api.get("/get-me",{
            username,password
        })
        return res.data
    }
    catch(err){
        throw err
    }


} 

export {login,register,getMe}