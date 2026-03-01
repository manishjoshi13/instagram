import { createContext } from "react";
import { useState } from "react";
import {login,register,getMe} from './services/auth.api'

export const authContext=createContext()

const AuthProvider = ({children}) => {
    let [user,setUser]=useState(null)
    let [loading,setLoading]=useState(false)

    const handleLogin=async(username,password)=>{
        
        setLoading(true)
       

        try{
            let res=await login(username,password)
            setUser(res.user)
            

        }
        catch(err){
            throw err
        }
        finally{
            setLoading(false)
        }
        
        
        
    }
    const handleRegister=async(username,email,password)=>{
        setLoading(true)
       

        try{
            let res=await register(username,email,password)
            setUser(res.user)
            

        }
        catch(err){
            throw err
        }
        finally{
            setLoading(false)
        }
        
  
        
    }
    const getUser=async()=>{
        setLoading(true)
        try{
            let res=await getMe()
            setUser(res.user)

        }
        catch(err){
            throw err
        }
        finally{
            setLoading(false)
        }
        
    }


  return (
    <authContext.Provider value={{handleLogin,handleRegister,getUser,user,loading}}>
        {children}
    </authContext.Provider>
  )
}

export default AuthProvider
