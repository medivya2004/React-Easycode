import React from 'react'
import {Link} from 'react-router-dom'


const Navbar=()=>{
    return(
        <div className='Navbar'>
          <a href="/">Home</a>
          <a href="/login">Login</a>
          <a href="/signup">Signup</a>
        
        </div>
    )
}

export default Navbar