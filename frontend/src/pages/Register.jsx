import { useState } from "react"
import axios from 'axios'
import { useNavigate } from "react-router-dom"
import '../App.css';
function Register (){
    const [name,setName]=useState('')
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const Navigate =useNavigate()
  const Registerhandling = async(e)=>{
      e.preventDefault()
    try{
        await axios.post('http://localhost:5000/api/',{
            name,email,password
        })
        Navigate('/login')
    }catch(error){
      console.log(error)
    }
  }  
    return(
        <div>
        <div className="register-box">
            <form className="register-form" onSubmit={Registerhandling}>
                <label >Name</label>
                <input type="text" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
                <label >Email</label>
                <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
                <label >Password</label>
                <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
                <button className="register-button">submit</button>
            </form>
        
        </div>
        </div>
    )
}
export default Register