import React from 'react'
import RiyaImg from './assets/Smiling Girl Waving in Pink Shirt.png'
function Riya() {
  return (
    <div id='riya-page'>
        <img src={RiyaImg} alt="" id='riya-img' />
        <div id='riya-content'>
            <h1 id='meet-riya'>Hi,I'm Riya!</h1>
            
            <p id='riya-desc'>I will be your guide inside CliDemy. No boring lectures, just wild discoveries, super microbes, and the real solutions to protect our planet!</p>
            <h1 id='power'>Riya's Superpowers and Philosophy</h1>
            <hr id='riya-line'/>
            <div id='powers1'>
                <div id='circle1'>
                   <i className="fa-solid fa-star" id='icon' style={{ color: "rgb(245, 246, 249)" }}></i>
                   
                </div>
                <div id='power-contents'>
                    <div id='title1'>
                    <h1 id='title-left1'>Curious</h1>
                    <h1 id='title-right1'>Never Stop Asking</h1>
                   </div>
                   <p id='power-desc'>Always digging deep into "Why?" and "How?" — turning complex scientific research into everyday eureka moments</p>
                </div>
                
            </div>
            <div id='powers2'>
                <div id='circle2'>
                   <i className="fa-solid fa-leaf" id='icon'></i>
                   
                </div>
                <div id='power-contents'>
                    <div id='title2'>
                    <h1 id='title2-left'>Loves Nature</h1>
                    <h1 id='title2-right'>Living Planet</h1>
                   </div>
                   <p id='power-desc'>From microscopic forest fungi to vast ocean currents, Riya treats every ecosystem as a living wonderland worth protecting.</p>
                </div>
                
            </div>
            <div id='powers3'>
                <div id='circle3'>
                   <i className="fa-solid fa-microscope" id='icon'></i>
                   
                </div>
                <div id='power-contents'>
                    <div id='title3'>
                    <h1 id='title3-left'>Loves Science</h1>
                    <h1 id='title3-right'>Real Evidence</h1>
                   </div>
                   <p id='power-desc'>No doom-mongering — just empowering clean technology: solar photon physics, battery chemistry, and bio-recycling.</p>
                </div>
                
            </div>
            <div id='powers4'>
                <div id='circle4'>
                   <i class="fa-solid fa-gamepad" id='icon'></i>
                   
                </div>
                <div id='power-contents'>
                    <div id='title4'>
                    <h1 id='title4-left'>Learning is Fun</h1>
                    <h1 id='title4-right'>Gamified & Story-Led</h1>
                   </div>
                   <p id='power-desc'>Experience animated stories with Dr. Root, interactive 30-second quizzes, and fast-paced video shorts that stick in your mind.</p>
                </div>
                
            </div>
        <div id='powers5'>
                <div id='circle5'>
                   <i class="fa-solid fa-face-smile-beam" id='icon'></i>
                   
                </div>
                <div id='power-contents'>
                    <div id='title5'>
                    <h1 id='title5-left'>Your Guide</h1>
                    <h1 id='title5-right'>Always Along</h1>
                   </div>
                   <p id='power-desc'>Whether you are a student, teacher, or climate enthusiast, Riya is always right beside you to explain every concept!

</p>
                    
                </div>
                
            </div>
    <div id='buttons-riya'>
                <button id='shorts' onClick={() => {
    document.getElementById("thumb").scrollIntoView({
        behavior: "smooth"
    });
}} >Explore Shorts</button>
                <button id='riya-learn' onClick={() => {
    document.getElementById("shorts-page").scrollIntoView({
        behavior: "smooth"
    });
}} >Start Learning with Riya</button>
                
            </div>
        </div>
        
    </div>
  )
}

export default Riya