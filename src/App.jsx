import React from 'react';
import NavBar from './components/NavBar';
import ReactDOM from 'react-dom/client'
import { Routes, Route, NavLink } from "react-router-dom";
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';


function App(){
    return (

        <>
        <h1 className='container text-xl-center'>WELCOME TO VOYAGECRAFT</h1>
        <NavBar />
        
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
        
        
        </>
       
        
        
        
     
    )
}

export default App;


//Zjcompt