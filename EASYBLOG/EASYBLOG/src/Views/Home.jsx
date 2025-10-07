import React from 'react'
import Blog from "../lib/Data.js"
import BlogCard from '../components/Blogcard'


 const Home = () => {
  
  console.log(Blog);
  
  return (
    <>
    <h1>Welcome in Easycode</h1>
    {
       Blog?.map((blog,index)=>
      {
        return(<BlogCard blog={blog} key={index}/>)
      })
    }
    </>
  )
}
export default Home