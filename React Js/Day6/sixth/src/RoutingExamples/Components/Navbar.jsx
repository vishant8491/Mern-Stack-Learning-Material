import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
   <>
    <ul style={{marginBottom:40}}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/profile/Vishant/Student/189000">Profile</Link></li>
        <li><Link to="/contactus?name=Vishant&email=vishantpal62@gmail.com&phone=8923577237">Contact Us</Link></li>
    </ul>
    <hr />
   </>
  )
}
