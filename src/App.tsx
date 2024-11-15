import {Routes , Route } from 'react-router-dom'
import Home from './Home/home'
import Login from "./Authentication/login.tsx";
import SignUp from "./Authentication/signup.tsx";


function App() {
  return (

      <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<SignUp />} />

      </Routes>

  )
}
export default App
