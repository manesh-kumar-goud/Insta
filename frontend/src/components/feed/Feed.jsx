import React,{useState} from 'react'
import axios from 'axios'


 const Feed = () => {
    const [arr,setArr]=useState([])

 async function df(){
 await axios.get('http://localhost:3000/feed')
 .then((res)=>{
    setArr(res.data)
    console.log(res.data)
 })
 .catch((err)=>{
    console.log(err)
 })
    
    }
 
  return (
    <div>

       <button onClick={df}>Data</button>
       
       {arr.map((d)=><img src={d.image} style={{
        width:"100px",
        height:"100px",
        objectFit:"contain"
       }} />)}
    
    </div>
  )
}

export default Feed
