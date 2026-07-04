import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'
import HomePage from './Pages/HomePage'

export default function App() {
  return (
    <BrowserRouter>
            <Navbar/>
                <Routes>
                    <Route path='' element={<HomePage/>}/>
                </Routes>
            <Footer/>
    </BrowserRouter>
  )
}
