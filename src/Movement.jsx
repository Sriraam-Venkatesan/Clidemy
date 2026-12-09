import React from 'react'

function Movement() {
  return (
    <div id='movement-page'>
        <p id='movement-subt'>JOIN THE MOVEMENT</p>
        <h1 id='movement-title'>Ready to Take Real Climate Action?</h1>
        <p id='movement-desc'>Empowering 1 billion minds by 2030 and 3 billion by 2035 with the knowledge, skills, and tools for global regeneration.</p>
        <div id='movement-buttons'>
                <button id='movement-youtube' onClick={()=>window.open("https://www.youtube.com/@CliDemy","_blank")}>Subscribe on YouTube</button>
                <button id='movement-story' onClick={()=>window.open("https://clidemy.com/story/","_blank")}>Read our Story</button>
                
            </div>
    </div>
  )
}

export default Movement