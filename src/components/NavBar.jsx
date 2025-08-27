import React from 'react'
import Logo from './Logo'
import './NavBar.css'
import { NavLink } from 'react-router-dom'

function NavBar() {
  return (

    <nav className="navbar navbar-expand-lg navbar-light bg-light bg-opacity-75">
 <div className="container">
    <a className="navbar-brand" href="#"><img src="/logo.svg" alt="logo" />
     
    </a>
    <div className="collapse navbar-collapse" id="navbarSupportedContent"> 
     
    
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <NavLink to="/" className="nav-link" aria-current="page" >HOME</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="./about us" className="nav-link" href="">ABOUT US</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="./tour package" className="nav-link">TOUR PACKAGE</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="./our services" className="nav-link">OUR SERVICES</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="./gallery" className="nav-link">GALLERY</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="./contact" className="nav-link">CONTACT</NavLink>
        </li>
      </ul>
    </div>
  </div>
      
        <button className="btn" type="submit">
          Sign up
        </button>
  
    </div>
  </nav>
  
  )
}

export default NavBar