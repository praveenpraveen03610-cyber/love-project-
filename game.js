function startAnimation() {
    document.getElementById('start-overlay').style.display = 'none';
    const music = document.getElementById('bg-music');
    music.play().catch(e => console.log("Audio started"));
    
    runLoveLogic();
}

function runLoveLogic() {
    const countdownEl = document.getElementById('countdown-text');
    const mainDisplay = document.getElementById('main-display');
    const heartContent = document.getElementById('heart-content');
    
    let seconds = 1;
    let heartText = "I LOVE YOU "; 
    
    function createHeartPattern() {
        heartContent.innerHTML = ''; 
        let count = 55; 
        
        for (let i = 0; i < count; i++) {
            let t = (i / count) * 2 * Math.PI;
            let x = 16 * Math.pow(Math.sin(t), 3);
            let y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
            
            let leftPos = 175 + x * 9;
            let topPos = 150 - y * 9;
            
            let span = document.createElement('span');
            span.className = 'heart-txt';
            span.innerText = heartText.charAt(i % heartText.length);
            
            span.style.left = leftPos + 'px';
            span.style.top = topPos + 'px';
            span.style.transform = 'rotate(' + (x * 1.5) + 'deg)'; 
            heartContent.appendChild(span);
        }
    }

    // First time heart draw
    createHeartPattern();
    
    // 1 to 9 seconds timer loop
    let interval = setInterval(function() {
        seconds++;
        if (seconds <= 9) {
            countdownEl.innerText = "0:0" + seconds;
            createHeartPattern();
        } else {
            clearInterval(interval);
            
            // Countdown-ah hide pannidalam
            countdownEl.style.display = 'none';
            
            // SCREEN 1: Bujjikutty message mattum show panrom (Name illaama)
            mainDisplay.innerHTML = `
                <div class="bujjikutty-screen">
                    Bujjikutty i love you too soo much di pondati 🥹💋🫂
                </div>
            `;
            
            // EXACT DELAY: 1.5 seconds kazhichu automatic-ah next screen maathrom
            setTimeout(function() {
                // SCREEN 2: Message clear aagi thuniya name mattum animation-oda varum
                mainDisplay.innerHTML = `
                    <div class="name-screen">
                        Praveen ❤️ Yogeshwari
                    </div>
                `;
            }, 1800); // 1.8 seconds delay for perfect reel effect timing
        }
    }, 1000);
}
