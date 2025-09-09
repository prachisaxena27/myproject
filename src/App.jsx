import React from 'react'
import Home from './Home'
import Nav from './Nav'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import About from './About'


const App = () => {
  return (
    <div>

      

      <BrowserRouter>
      
      <Nav/>

      <Routes>

        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>


      </Routes>
      
      
      </BrowserRouter>

      

    </div>
  )
}

export default App