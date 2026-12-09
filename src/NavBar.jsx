import React from 'react'
import logo from './assets/cropped-logo-1.png'
function NavBar() {
  return (
    <nav className='bar'>
        <img src={logo} alt="" id='logo' />
        <h1 className='bar-opt' id='home' onClick={() => {
    document.getElementById("page").scrollIntoView({
        behavior: "smooth"
    });
}}>Home</h1>
        <h1 className='bar-opt' id='home' onClick={() => {
    document.getElementById("riya-page").scrollIntoView({
        behavior: "smooth"
    });
}}>Meet Riya</h1>
        <h1 className='bar-opt' id='home' onClick={()=>window.location.href="https://clidemy.com/story/"}>Our Story</h1>
    </nav>
  )
}

export default NavBar