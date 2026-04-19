import { useEffect, useState } from "react"
import axios from 'axios'
import '../css/search.css'
function Search(){
    const [key,setKey]=useState('')
    const[users,setUser]=useState('')
    const token = localStorage.getItem('token')
    const user=localStorage.getItem('user')
    
    const [message,setMessage]=useState([
        {
            text:"how can i help you",
            isboat:'false'
        }
    ])
    const Searchhandling =async(e)=>{
       try{
          const response= await axios.post('http://localhost:5000/api/search',{
           key
          },{
           headers:{
                p:`bear ${token}`
            } 
        })
          console.log(response)
        console.log(key)
        console.log (token)
      
        setMessage([...message,
            {
                text:key ,isboat:'false'
            },
            {text:response.data.data[0].solution ,isboat:'true'}
        ])

        console.log(response.data.data[0].solution)
      
       setKey('')
        
       }catch(error){
       console.log(error)
          setMessage([...message,
            {
                text:key ,isboat:'false'
            },
            {text:'some thing went worng',isboat:'true'}
        ])
        setKey('')
       }
    }
    useEffect(()=>{
          const usersting= JSON.parse(user)
        setUser(usersting.name.charAt(0).toUpperCase())
    })
    return(
        <div>
               <div>
            <div className="searchnav-box">
                <div>Chatboat</div>
                <ul>
                    <li><a href="/register">Sinup</a></li>
                    <li><a href="/login">Login</a></li>
                    <li><a href="/edit" className='nav-fistletter'>{users}</a></li>
                </ul>
                
            </div>
        </div>
            <div className="search-box">
                <div > 
                    <h1>{key}</h1>
                    {message.map((item)=>(
                        <>
                        <div className={message.isboat?"chat bot":"chat"}>
                            <h1>{item.text}</h1>
                        </div>
                        </>
                    ))}
                
                 
                     <input type="text" placeholder="How can i help you" className="search-input" value={key} onChange={(e)=>setKey(e.target.value)}/>
                      <button className="search-button" onClick={Searchhandling}>+</button>
                 </div>
               
            </div>
        </div>
    )
}
export default Search