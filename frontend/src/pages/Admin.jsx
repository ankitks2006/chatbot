import axios from 'axios'
import { useState}from 'react'
function Admin(){
    const [key,setKey]=useState('')
    const [solution,setSolution]=useState('')
    // const [updatekey,setUpdatekey]=useState('')
    // const [updatesolution,setUpdatedsolution]=useState('')
    const [data,setData]=useState([])
    const [selectedId, setSelectedId] = useState('null');
    const [editid ,setEditid]=useState('null')
    const token = localStorage.getItem('token')
    const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: { p: `Bearer ${token}` }
    });
    
    const Adminhandling=()=>{
    api.post('/additem', { key, solution });
    setKey('')
    setSolution('')
    }
    const Admingetdata=async()=>{
     const response =await api.get('/getdata');
     console.log(response)   
     setData(response.data.finddata)
    }
    const Admindelete=(id)=>{
     api.delete(`/deletitem/${id}`)
    }
    const handleShow = (id) => {
        setEditid('null')
    if (selectedId !== 'null'){
        setSelectedId('null');
    }else{
        setSelectedId(id);
    }
        
    };
    const Adminedit=(id)=>{
    if(editid!=='null'){
    setEditid('null')
    }else{
    setEditid(id)    
    }
  
    }
    const Adminupdate =async(id)=>{
     const response=await api.put(`/edititem/${id}`,{key,solution})
      console.log(response)
    }
  
    return(
        <div>
            <div>
                <input type="text" value={key} onChange={(e)=>setKey(e.target.value)} />
                <input type="text" value={solution} onChange={(e)=>setSolution(e.target.value)} />
                <button onClick={Adminhandling}>submit</button>
                <div>
                    <button onClick={Admingetdata}>showdata</button>
                    {data.map((item)=>(
                        <>
                          <div key={item._id} onClick={() => handleShow(item._id)}>
                             
                            <h1>{item.key}</h1>
                            <p>{item.solution}</p>

                        </div>
                           {selectedId === item._id && (
                            <>
                            <button onClick={() => Admindelete(item._id)}>Delete</button>
                            <button onClick={() => Adminedit(item._id)}>Edit</button>
                           </>
                             )}
                             {editid === item._id&&(
                             <>
                             <input type="text" placeholder={item.key}  value={key} onChange={(e)=>setKey(e.target.value)}/>
                             <input type="text" placeholder={item.solution} value={solution} onChange={(e)=>setSolution(e.target.value)} />
                             <button onClick={()=>{Adminupdate(item._id)}} >update</button>
                             </>
                             )}
                        </>
                        
                    ))}
                    
                </div>
            </div>
        </div>
    )
}
export default Admin