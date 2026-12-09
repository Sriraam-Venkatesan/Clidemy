import React from 'react'
import short1 from './assets/Futuristic Microbial Bioreactor Tank.png'
import short2 from './assets/Sunlit Solar City Panorama.png'
import short3 from './assets/Solar Canopy EV Plaza.png'
function Shorts() {
  return (
    <div id='shorts-page'>
        <h1 id='shorts-title'>Explore the Miniature Worlds of CliDemy</h1>
        <p id='shorts-desc'>Step into the living biomes of climate action. Each realm brings real science to life with animated character stories, research breakthroughs, and practical solutions. Click any realm to open all its episodes!</p>
        <div id='shorts-container'>
            <div id='short1'>
                <div>
                    <img src={short1} alt="" id='shorts-img1' />
                    <p id='shorts-title1'>Nature's Superheroes</p>
                    <p id='shorts-epi1'>6 episodes</p>
                   
                </div>
                 <div id='icon-container1'>
                        <i class="fa-brands fa-pagelines" id='shorts-icon1'></i>
                        <h1 id='shorts-sub1'>Microbes Forest</h1>
                        <p id='shorts-subt1'>Living Biome</p>
                    </div>
                    <p id='shorts-desc1'>Discover how microscopic cleanup crews recycle leftover food, generate clean biogas, purify industrial wastewater, neutralize toxic chemicals, and restore oil-polluted oceans!</p>
                <div id='shorts-list1'>
                    <h1 id='epis1'>EPISODES IN THIS SERIES</h1>
                    <p id='ft1'>Ft. RIYA & Dr.ROOT</p>
                    <div id='shorts-playlist1'>
                        <div id='shorts-play1' onClick={()=>window.location.href="https://youtu.be/ZY0RptTTSTs"}>
                            <p id='video-title1'>EP0 - Meet the Cleanup Crew.</p>
                            <i class="fa-solid fa-play" id='play-icon1'></i>
                        </div>
                        <div id="shorts-play1" onClick={()=>window.location.href="https://youtu.be/lswdWlgmhb4"}>
    <p id="video-title1">EP1 - How Do Microbes Help Manage Food Waste?</p>
    <i class="fa-solid fa-play" id="play-icon1"></i>
</div>

<div id="shorts-play1" onClick={()=>window.location.href="https://youtu.be/eHvN1d0aoRI"}>
    <p id="video-title1">EP2 - How Do Microbes Help Manage Human Waste?</p>
    <i class="fa-solid fa-play" id="play-icon1"></i>
</div>

<div id="shorts-play1" onClick={()=>window.location.href="https://youtu.be/kIE5AqADOw4"}>
    <p id="video-title1">EP3 - How Do Microbes Help Clean Industrial Waste?</p>
    <i class="fa-solid fa-play" id="play-icon1"></i>
</div>

<div id="shorts-play1" onClick={()=>window.location.href="https://youtu.be/_yKenFllMng"}>
    <p id="video-title1">EP4 - How Do Microbes Help Clean Toxins?</p>
    <i class="fa-solid fa-play" id="play-icon1"></i>
</div>

<div id="shorts-play1" onClick={()=>window.location.href="https://youtu.be/5FRuXrycfSM"}>
    <p id="video-title1">EP5 - How Do Microbes Help Clean Up Oil Spills?</p>
    <i class="fa-solid fa-play" id="play-icon1"></i>
</div>
                    </div>
                    <button id='watch-button1' onClick={()=>window.open("https://www.youtube.com/playlist?list=PLeEEENb773fA","_blank")}>WATCH ALL EPISODES </button>
                </div>
            </div>
      <div id='short2'>
    <div>
        <img src={short2} alt="" id='shorts-img2' />
        <p id='shorts-title2'>Clean Energy & Grid</p>
        <p id='shorts-epi2'>4 Episodes</p>
    </div>

    <div id='icon-container2'>
       <i class="fa-solid fa-bolt" id='shorts-icon2'></i>
        <h1 id='shorts-sub2'>Solar City</h1>
        <p id='shorts-subt2'>Power Biome</p>
    </div>

    <p id='shorts-desc2'>Explore the sun-powered metropolis! Discover record-breaking solar installations, why farming crops under solar panels (Agrivoltaics) saves water, and the 30,000 TWh power surge.</p>

    <div id='shorts-list2'>
        <h1 id='epis2'>EPISODES IN THIS SERIES</h1>
        <p id='ft2'>CLIMATE DATA & FUTURE TECH</p>

        <div id='shorts-playlist2'>
            <div id='shorts-play2' onClick={()=>window.location.href="https://youtu.be/V8lT4P-3NBM?si=kmYbbT1zD0wx7oId"}>
                <p id='video-title2'>EP 0 - Welcome to the World of Solar Power</p>
                <i class="fa-solid fa-play" id='play-icon2'></i>
            </div>

            <div id='shorts-play2' onClick={()=>window.location.href="https://youtu.be/UWM6HbEOJCk?si=G338NV5DlHocCkTE"}>
                <p id='video-title2'>EP 1 - How fast is Solar Power Growing?</p>
                <i class="fa-solid fa-play" id='play-icon2'></i>
            </div>

            <div id='shorts-play2' onClick={()=>window.location.href="https://youtu.be/nqXwUDOwyuc?si=MGQ4C3jv-pyBing8"}>
                <p id='video-title2'>EP 2 - Solar Panels 101: What's Inside a Solar Panel?</p>
                <i class="fa-solid fa-play" id='play-icon2'></i>
            </div>

            <div id='shorts-play2' onClick={()=>window.location.href="https://youtu.be/noxmkyPyX0g?si=otc22O9mEJPJFnGR"}>
                <p id='video-title2'>EP 3 - Rooftop Solar vs Solar Farms: What's the Difference?</p>
                <i class="fa-solid fa-play" id='play-icon2'></i>
            </div>

            

            <button id='watch-button2' onClick={()=>window.open("https://www.youtube.com/playlist?list=PLcvVUWwVpFJc","_blank")}>WATCH ALL EPISODES</button>
        </div>
    </div>
</div>
<div id='short3'>
    <div>
        <img src={short3} alt="" id='shorts-img3' />
        <p id='shorts-title3'>Clean Mobility & Batteries</p>
        <p id='shorts-epi3'>4 Episodes</p>
    </div>

    <div id='icon-container3'>
        <i class="fa-brands fa-pagelines" id='shorts-icon3'></i>
        <h1 id='shorts-sub3'>EV Street</h1>
        <p id='shorts-subt3'>MOBILITY BIOME</p>
    </div>

    <p id='shorts-desc3'>Take the fast lane into zero-emission transportation! Unpack the truth about fossil fuel engine waste, how the Battery Management System (BMS) thinks, and heavy fleet solutions.</p>

    <div id='shorts-list3'>
        <h1 id='epis3'>EPISODES IN THIS SERIES</h1>
        <p id='ft3'>MOBILITY SCIENCE & BMS</p>

        <div id='shorts-playlist3'>
            <div id='shorts-play3' onClick={()=>window.location.href="https://youtu.be/KUfd8R1_AHU"}>
                <p id='video-title3'>EP 0 - All about EVs | Everything You Need to Know</p>
                <i class="fa-solid fa-play" id='play-icon3'></i>
            </div>

            <div id='shorts-play3' onClick={()=>window.location.href="https://youtu.be/feUTKGDW_EQ"}>
                <p id='video-title3'>EP 1 - Electric Cars vs Normal Cars: How are they Different?</p>
                <i class="fa-solid fa-play" id='play-icon3'></i>
            </div>

            <div id='shorts-play3' onClick={()=>window.location.href="https://youtu.be/9Uyd2uW4TI0"}>
                <p id='video-title3'>EP 2 - EV Batteries: Lithium, Charging & Cost Explained</p>
                <i class="fa-solid fa-play" id='play-icon3'></i>
            </div>

            <div id='shorts-play3' onClick={()=>window.location.href="https://youtu.be/eSzeb08txN0"}>
                <p id='video-title3'>EP 3 - What are the Different Types of Electric Vehicles?</p>
                <i class="fa-solid fa-play" id='play-icon3'></i>
            </div>

            <div id='shorts-play3' onClick={()=>window.location.href="https://youtu.be/QPrW-0R-hdo?si=ibctibmxe-zkHu-M"}>
                <p id='video-title3'>EP 4 - 3 Surprising Facts about Electric Vehicles</p>
                <i class="fa-solid fa-play" id='play-icon3'></i>
            </div>

            

            <button id='watch-button3' onClick={()=>window.open("https://www.youtube.com/playlist?list=PLR69IizBBWqw","_blank")}>WATCH ALL EPISODES</button>
        </div>
    </div>
</div>
        </div>
    </div>
  )
}

export default Shorts