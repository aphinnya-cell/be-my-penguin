document.addEventListener("DOMContentLoaded", () => {
    const envelope = document.getElementById('envelope');
    const envelopeContainer = document.getElementById('envelope-container');
    const letterContainer = document.getElementById('letter-container');
    const music = document.getElementById('bg-music');
    const yesBtn = document.querySelector('.yes-btn');
    const noBtn = document.getElementById('no-button');
    const windowEl = document.querySelector('.letter-window');
    const specialBtn = document.getElementById('special-letter-btn');
    const specialScreen = document.getElementById('special-letter-screen');

    // 1. Open Envelope
    envelope.addEventListener('click', () => {
        music.play().catch(e => console.log("Audio play blocked"));
        envelopeContainer.style.display = 'none';
        letterContainer.style.display = 'flex';
        setTimeout(() => { windowEl.style.opacity = "1"; }, 50);
    });

    // 2. No Button Chase
    noBtn.addEventListener('mouseover', () => {
        const x = Math.random() * (window.innerWidth - 150);
        const y = Math.random() * (window.innerHeight - 150);
        noBtn.style.position = 'fixed';
        noBtn.style.left = x + 'px';
        noBtn.style.top = y + 'px';
    });

    // 3. Yes Button Success
    yesBtn.addEventListener('click', () => {
        windowEl.style.backgroundImage = "none";
        document.getElementById('letter-buttons').style.display = 'none';
        document.getElementById('letter-cat').src = "happy P.gif";
        document.getElementById('letter-title').innerText = "That's Real Love Penguin, One Rock At A Time❤️";
        document.getElementById('final-text').style.display = 'block';
    });

    // 4. CONTINUOUS RAIN OF HEARTS
    specialBtn.addEventListener('click', () => {
        specialScreen.style.display = 'flex';
        
        const end = Date.now() + (25 * 1000); // Rain for 25 seconds

        (function frame() {
          confetti({
            particleCount: 2,
            angle: 90,
            spread: 360,
            origin: { x: Math.random(), y: -0.2 },
            colors: ['#ff4d6d', '#ff0000', '#ffffff'],
            shapes: ['heart'],
            gravity: 0.4,
            scalar: Math.random() * (1.5 - 0.5) + 0.5,
            ticks: 200
          });

          if (Date.now() < end) {
            requestAnimationFrame(frame);
          }
        }());
    });

    document.getElementById('close-letter').addEventListener('click', () => {
        specialScreen.style.display = 'none';
    });
});