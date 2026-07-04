import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Navbar from './RoutingExamples/Components/Navbar'
import Footer from './RoutingExamples/Components/Footer'
import HomePage from './RoutingExamples/Pages/HomePage'
import AboutPage from './RoutingExamples/Pages/AboutPage'
import ProfilePage from './RoutingExamples/Pages/ProfilePage'
import ContactUsPage from './RoutingExamples/Pages/ContactUsPage'
import ErrorPage from './RoutingExamples/Pages/ErrorPage'

export default function App() {
  return (
    <BrowserRouter>
        <Navbar/>
            <Routes>
                <Route path='' element={<HomePage/>}/>
                <Route path='/about' element={<AboutPage/>}/>
                <Route path='/profile/:name/:dsg/:salary' element={<ProfilePage/>}/>
                <Route path='/contactus' element={<ContactUsPage/>}/>
                <Route path='/*' element={<ErrorPage/>}/>
            </Routes>
        <Footer/>
    </BrowserRouter>
  )
}
