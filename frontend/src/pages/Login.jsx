import { useState } from "react"
import axios from 'axios'
import { useNavigate } from "react-router-dom"
import '../App.css';
function Login(){
 const [email ,setEmail]=useState('')
 const[password,setPassword]=useState('')
 const [messages,setMessage]=useState('')
 const Navigate = useNavigate()
 const Loginhandel =async(e)=>{
    e.preventDefault()
    try{
     const response=await axios.post('http://localhost:5000/api/login',{
        email,password
     })
     console.log(response)
     localStorage.setItem('token',response.data.Token)
     localStorage.setItem('user',JSON.stringify(response.data.user))
    //  const etrue = response.data.Token
    //  if(etrue){
         Navigate('/search')
    //  }
     
    }catch(error){
        console.log(error.response.data.message)
        setMessage(error.response.data.message)
    }
  
 }
    return(
        <div>
            <div className="login-box">
                <form onSubmit={Loginhandel}>
                    <label >Email</label>
                    <input type="email" placeholder="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
                    <label>Password</label>
                    <input type="Password" placeholder="Password" value={password}  onChange={(e)=>setPassword(e.target.value)}  />
                    <button className="login-button">submit</button>
                    <label >{messages}</label>
                </form>
                
            </div>
        </div>
    )
}
export default Login