import React from 'react';
import NavBar from './components/NavBar';
import ReactDOM from 'react-dom/client'
import { Routes, Route, NavLink } from "react-router-dom";
import Home from './pages/Home';
import Contact from './pages/Contact';
import Tour from './pages/tour';
import Service from './pages/service';
import AboutUs from './pages/About';
import Gallery from './pages/gallery';


function App(){
    return (

        <>
        {/* <h1 className='container text-xl-center'>WELCOME TO VOYAGECRAFT</h1> */}
        <NavBar />
        
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about us" element={<AboutUs />}/>
        <Route path="/tour package" element={<Tour />} />
         <Route path="/our services" element={<Service />} />
         <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
       
      </Routes>
{/*         
           <nav class="navbar navbar-expand-lg bg-body-tertiary">

 
</nav> */}

        
        </>
       
        
        
        
     
    )
}

export default App;


//Zjcompt