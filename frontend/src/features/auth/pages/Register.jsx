import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

const Register = () => {
    let {handleRegister,loading}=useAuth()
    let [username,setUsername]=useState("")
    let [password,setPassword]=useState("")
    let [email,setEmail]=useState("")
    let navigate=useNavigate()
     async function registerSubmit(e){
       e.preventDefault()

        handleRegister(username,email,password)
        .then((res)=>{
            console.log(res)
            navigate("/")
        })
        .catch((err)=>{
            console.log(err)
        })
        

    }
    if(loading){
        return <h2>Loading...</h2>
    }

      return (
         <main>
            <div className="form-container">
            <h2>Register</h2>
            <form onSubmit={registerSubmit}>
                <input type="text" value={username} onInput={(e)=>{setUsername(e.target.value)}} placeholder='Username' required/>
                <input type="text" value={email} onInput={(e)=>{setEmail(e.target.value)}} placeholder='Email' required/>
                <input type="text" value={password} onInput={(e)=>{setPassword(e.target.value)}} placeholder='Password' required/>
                <button type="submit">Login</button>
            </form>
            <p>Already Have an Accout ? <a href="/login">Login</a>
            </p>
            </div>
    
    
        </main>
      )
}

export default Register
