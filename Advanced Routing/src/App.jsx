import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'

import Home from './Views/home'
import Dashboard from './Views/dashboard'
import  About from './Views/About'

const App =()=>{
  
  return(
  
     <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/dashboard/:id' element={<Dashboard/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='*' element={<h1>404 Not Found</h1>}/>
          
      </Routes>
     </BrowserRouter>
  )
}
export default App