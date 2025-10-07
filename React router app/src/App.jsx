import Login from "./Views/Login"
import Signup from "./Views/Signup"
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from "./Views/Home"

const App =()=>{
  return(
    <BrowserRouter>
    <Routes>
        <Route path='/' element={<Home/>}/>
         <Route path='/login' element={<Login/>}/>
          <Route path='/signup' element={<Signup/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App