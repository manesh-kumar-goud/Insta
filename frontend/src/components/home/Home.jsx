import React,{useState} from 'react'
import axios from 'axios'


const Home = () => {
const [caption,setCaption] = useState('')
const [image,setImage]=useState(undefined)
const formData = new FormData()

async function handlesubmit(){

  formData.append('image',image)
  formData.append('caption',caption)
  await axios.post('http://localhost:3000/',formData)
  .then((res)=>{
    console.log(res.data)
  })
  .catch((error)=>{
    console.error(error)
  })
}


  return (
    <div>
      <div>
        {image && <img src={URL.createObjectURL(image)} style={
            {
                width:'100px',
                height:'100px',
                objectFit:'contain'
            }
        }/>}
      <input accept='image/*' type='file' onChange={(e)=>setImage(e.target.files[0])} />
      <input value={caption} onChange={(e)=>setCaption(e.target.value)} type='text' placeholder='Write caption' />
      <button onClick={handlesubmit} >Post</button>
    </div>
      
                


                
    </div>
  )
}

export default Home
