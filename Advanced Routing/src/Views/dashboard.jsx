import React from 'react'
import Navbar from '../Component/Navbar'
import { useParams }  from 'react-router-dom'


const Dashboard=()=>{
  let {id}= useParams()
  console.log(id);
  
   
   return(
      <>
      <Navbar/>
    <div className='font-bold'>Dashboard {id}</div>
    </>
   )
}
export default Dashboard