
import { useContext } from 'react'
import './App.css'
import { myContext } from '../Store/Store'
import { Navigate, Route, Routes } from 'react-router-dom'
import Signin from './pages/SignIn'
import Dashboard from './Components/Dashboard'

function Home(){
  return <h1>Welcome Admin - Home Page</h1>
}

function App() {
 
const {login} =useContext(myContext)
  return (
   <>
   <Routes>
   
   <Route path='/' element={login ? <Navigate to={"/home"}/> : <Signin/>}></Route>

   <Route path='/home' element={login ? <Dashboard/> :<Navigate to="/"/> }/>


   <Route path='/home ' element={<Home/>}/>

   </Routes>
   
   
   </>
  )
}

export default App
