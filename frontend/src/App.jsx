import React from 'react'
import Home from './components/home/Home.jsx'
import Feed from './components/feed/Feed.jsx'
import Navbar from './components/navbar/Navbar.jsx'
import {Routes,Route} from 'react-router-dom'
const App = () => {


  return (<>
   <Navbar />
  <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/feed' element={<Feed/>}/>

   </Routes>
  
    </>
  )
}

export default App
