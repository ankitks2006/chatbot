import '../App.css'
import { useEffect, useState } from 'react'
function Nav(){
     const [user,setUser]=useState('') 
   const t = localStorage.getItem('user')

 useEffect(()=>{
     try{
 const p =JSON.parse(t)
  setUser(p.name.charAt(0).toUpperCase())
  }catch{

  }
 })


    return(
        <div>
            <div className="nav-box">
                <div>Chatboat</div>
                <ul>
                    <li><a href="/register">Sinup</a></li>
                    <li><a href="/login">Login</a></li>
                    <li><a href="/edit" className='nav-fistletter'>{user}</a></li>
                </ul>
                
            </div>
        </div>
    )
}
export default Nav