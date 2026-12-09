
import React from 'react'
import thumb1 from "./assets/thumb1.png"
import thumb2 from "./assets/thumb2.png"
import thumb3 from "./assets/thumb3.png"
import thumb4 from "./assets/thumb4.png"
import thumb5 from "./assets/thumb5.png"
import thumb6 from "./assets/thumb6.png"
import thumb7 from "./assets/thumb7.png"

function Thumb() {
  return (
    <div id='thumb'>
      <p id='thumb-subt'>INSTAGRAM & SHORTS STYLE</p>
      <h1 id='thumb-universe'>SHORTS UNIVERSE</h1>
      <p id='thumb-desc'>Bite-sized climate revelations in 60 seconds or less. Hover to preview, click for the fullscreen swipeable experience!</p>

      <div id='thumb-container'>
        <div id='thumb-img-container'>
          <img id='thumb-img' src={thumb1} alt="" onClick={()=>window.location.href="https://www.youtube.com/shorts/Si46_8vGV9I"} />
          <h1 id='thumb-img-title'>Meet Tom & Riya | Making Energy Simple</h1>
        </div>

        <div id='thumb-img-container'>
          <img id='thumb-img' src={thumb2} alt="" onClick={()=>window.location.href="https://www.youtube.com/shorts/BZBlLbwQO68"} />
          <h1 id='thumb-img-title'>Batteries are so so useful</h1>
        </div>

        <div id='thumb-img-container'>
          <img id='thumb-img' src={thumb3} alt="" onClick={()=>window.location.href="https://www.youtube.com/shorts/EJU-pCsqHHo"} />
          <h1 id='thumb-img-title'>Recycling or Bicycling? | Tom & Riya</h1>
        </div>

        <div id='thumb-img-container'>
          <img id='thumb-img' src={thumb4} alt="" onClick={()=>window.location.href="https://www.youtube.com/shorts/DJSCscWrUaQ"} / >
          <h1 id='thumb-img-title'>Don't hurt Earthworms ' Here's why ...</h1>
        </div>

        <div id='thumb-img-container'>
          <img id='thumb-img' src={thumb5} alt="" onClick={()=>window.location.href="https://www.youtube.com/shorts/AETZ4aKPveI"} />
          <h1 id='thumb-img-title'>What Can a Banana Peel Do? | Riya & Roger</h1>
        </div>

        <div id='thumb-img-container'>
          <img id='thumb-img' src={thumb6} alt="" onClick={()=>window.location.href="https://www.youtube.com/shorts/0h1BF6dIbG4"} />
          <h1 id='thumb-img-title'>Welcome to the Amazing World of Microbes!</h1>
        </div>

        <div id='thumb-img-container'>
          <img id='thumb-img' src={thumb7} alt="" onClick={()=>window.location.href="https://www.youtube.com/shorts/am0hwiGDWGE"} />
          <h1 id='thumb-img-title'>Whales Are Lovable! | Fun Ocean Adventure C</h1>
        </div>
      </div>
      
    </div>
  )
}

export default Thumb
