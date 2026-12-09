
import logo from './assets/cropped-logo-1 (1).png'
function Home() {
  return (
    <div id='page' >
        
        <div id='left'>
            
        </div>
        <div id='middle'>
            <img id='center-logo' src={logo} alt="" />
            <h1 id='desc'>Climate Education for Kids</h1>
            <p id='desc2'>CliDemy is a fun, visual online platform for children to explore climate science and sustainability.</p>
            <hr id='line' />
            <div id='buttons'>
                <button id='youtube' onClick={() => window.open("https://www.youtube.com/@CliDemy", "_blank")}>Watch on YouTube</button>
                <button id='riya'>Meet Riya</button>
                
            </div>
        </div>
        <div id='right'></div>
    </div>
  )
}

export default Home