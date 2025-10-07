import React,{useEffect, useState} from 'react';

// const App = () => {

//   return(
//     <div>App</div>
//   )
// }

// export default App;


const App = () => {
 const [count, setCount] = useState(0);

 const increment = () => {
  setCount(count + 1);
 }


 const decrement= () => {
  setCount(count - 1);
 }


 const Reset =()=>{
  setCount(0);
 }

 const sayHello = () => {
  console.log("Hello");
 }

 useEffect(()=>{
  sayHello();
 },[count])


 const loaddata = async() => {
  try{
    let responce = await fetch("https://dummyjson.com/products")
    let data = await responce.json();
    console.log(data);
  
  }
  catch(error){
    console.log(error);
    }
  }
  useEffect(() =>{
    loaddata();
  },[count])

  return(
    <>
    <div>counter App</div>
    <h1>count: {count}</h1>
    <button onClick={()=>increment()}>+</button>
     <button onClick={()=>decrement()}>-</button>
     <button onClick={()=>Reset()}>Reset</button>
    </>
  )
}

export default App;