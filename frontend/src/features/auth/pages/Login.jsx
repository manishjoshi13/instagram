import React from 'react'
import { useState } from 'react'
import '../style/form.scss'
import axios from 'axios'
import { useAuth } from '../hooks/useAuth.js'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    let navigate=useNavigate()
    let {handleLogin,loading}=useAuth()
    let [username,setUsername]=useState("")
    let [password,setPassword]=useState("")
    async function loginSubmit(e){
       e.preventDefault()

        handleLogin(username,password)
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
        <h2>LOGIN</h2>
        <form onSubmit={loginSubmit} >
            <input type="text" value={username} onInput={(e)=>{setUsername(e.target.value)}} placeholder='Username' required/>
            <input type="text" value={password} onInput={(e)=>{setPassword(e.target.value)}} placeholder='Password' required/>
            <button type="submit" >Login</button>
        </form>
        <p>Don't Have an Accout ? <a href="/register">Register</a>
        </p>
        </div>


    </main>
  )
}

export default Login
