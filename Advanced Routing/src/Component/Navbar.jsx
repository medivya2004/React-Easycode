import React from 'react'
import {Link} from 'react-router-dom'


const Navbar=()=>{
    return(
        <nav style={{
            position: 'fixed',
            top:0,
            backgroundColor:'red',
            left:0,
            width:'100vw',
            display:'flex',
            justifyContent:'space-evenly',
            alignItems:'center'
        }}>
            <h1>My Website</h1>
            {/* <div>
                <a href='/'>Home</a>   ||
                <a href='/about'>About</a>  ||
                <a href='/dashboard'>Dashboard</a>
            </div> */}


            <div>
                <Link to='/'>Home</Link>   ||
                <Link to='/about'>About</Link>  ||
                <Link to='/dashboard'>Dashboard</Link>
            </div>

        </nav>
    )
}
export default Navbar