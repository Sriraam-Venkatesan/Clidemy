import React from 'react'
import Logo from './assets/cropped-logo-1 (1).png'
function Helpline() {
  return (
    <div id='helpline-page'>
      <div id='helpline-container'>
        <div id='helpline-left'>
            <img src={Logo} alt="" id='helpline-logo'/>
            <p id='helpline-desc'>CliDemy is on a mission to bring climate education, skilling, and action to 1 billion people by 2030 and 3 billion by 2035 through engaging stories, accessible data, and empowering knowledge.</p>
            <div id='helpline-icon-bar'>
                <i class="fa-brands fa-youtube" id='helpline-youtube' onClick={() => window.open("https://www.youtube.com/@CliDemy", "_blank")}></i>
                <i class="fa-brands fa-linkedin" id='helpline-linkedin'onClick={() => window.open("https://www.linkedin.com/company/clidemy/", "_blank")}></i>
                <i class="fa-brands fa-x-twitter" id='helpline-x' onClick={() => window.open("https://twitter.com/clidemy", "_blank")}></i>
            </div>
        </div>
        
        <div id='helpline-middle'>
            <h1 id='helpline-nav'>NAVIGATION</h1>
            <p id='helpline-opt' onClick={() => {
    document.getElementById("page").scrollIntoView({
        behavior: "smooth"
    });
}}>Home</p>
            <p id='helpline-opt' onClick={() => {
    document.getElementById("riya-page").scrollIntoView({
        behavior: "smooth"
    });
}}>Meet Riya</p>
            <p id='helpline-opt' onClick={() => {
    document.getElementById("shorts-page").scrollIntoView({
        behavior: "smooth"
    });
}}>Clidemy Map</p>
            <p id='helpline-opt' onClick={() => {
    document.getElementById("thumb").scrollIntoView({
        behavior: "smooth"
    });
}}>Short Universe</p>
        </div>
        <div id='helpline-middle'>
            <h1 id='helpline-nav'>VIDEO REALMS</h1>
            <p id='helpline-opt' onClick={() => {
    document.getElementById("shorts-page").scrollIntoView({
        behavior: "smooth"
    });
}}>☀️ Solar City & Agrivoltaics</p>
            <p id='helpline-opt' onClick={() => {
    document.getElementById("shorts-page").scrollIntoView({
        behavior: "smooth"
    });
}}>⚡ EV Street & Clean Mobil</p>
            <p id='helpline-opt' onClick={() => {
    document.getElementById("shorts-page").scrollIntoView({
        behavior: "smooth"
    });
}}>🦠 Microbes Forest & Bio-Recycling</p>
            <p id='helpline-opt' onClick={() => {
    document.getElementById("thumb").scrollIntoView({
        behavior: "smooth"
    });
}}>📊 Climate Data Matters in 30 Seconds</p>
        </div>
    </div>
        <hr id='helpline-line' />
        <p id='copy'>© 2026 CliDemy - The Climate Academy. All rights reserved.</p>
        <p id='design'>Designed for 1 Billion Climate Heroes</p>
    </div>
  )
}

export default Helpline


