import React from 'react'
import Card from './Components/Card/Card'
import './App.css'

// const App = () => {
//     return (
//         <div>
//             <Card/>
//             <Card/>
//              <Card/>
//         </div>
//     )
// }
// export default App


// const App = () => {
//     const message="Hello I am Dynamic message"
//     let user ="Easycode"
//     return(
//         <div>
//         {message}
//         </div>
//     )
// }
// export default App




const App = () => {
    let colors = ["red", "green", "blue", "yellow", "purple"]

    return(
        <div className='container'>
            <Card name={"Divya"} age={22}/>
            <Card name={"Disha"} age={13}/>
            <Card name={"Karan"} age={24}/>
            <Card name={"Himanshi"} age={24}/>
        </div>
    )
}

export default App