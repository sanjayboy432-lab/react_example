import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './component/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Buy from './pages/Buy'
import Footer from './component/Footer'
function App() {
  return (
    <div>
        <BrowserRouter>
        <Navbar />
        <Routes>
            <Route path='/' element={<Home />}></Route>
            <Route path='/buy' element={<Buy />}> </Route>
        </Routes>
        <Footer />

        </BrowserRouter>
      
    </div>
  )
}

export default App
