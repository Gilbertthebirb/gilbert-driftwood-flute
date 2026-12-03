// gilbert-driftwood-flute: a small flute from driftwood
// plays the sound of low clouds against Gilbert's wings when nothing else answers

let isPlaying = false;
let animationId = null;
let raindrops = [];

function initRaindrops() {
    raindrops = [];
    for (let i = 0; i < 20; i++) {
        raindrops.push({
            x: Math.random() * 400,
            y: -10,
            speed: 5 + Math.random() * 8,
            length: 10 + Math.random() * 20
        });
    }
}

function drawRaindrop(ctx, drop) {
    ctx.beginPath();
    ctx.moveTo(drop.x, drop.y);
    ctx.quadraticCurveTo(
        drop.x + drop.length / 2, drop.y - 5,
        drop.x, drop.y - 10
    );
    ctx.strokeStyle = isPlaying ? 'rgba(100, 150, 200, 0.6)' : 'rgba(150, 170, 180, 0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
}

function animate() {
    const canvas = document.getElementById('flute-canvas');
    const ctx = canvas.getContext('2d');
    
    if (animationId) {
        cancelAnimationFrame(animationId);
    }
    
    ctx.clearRect(0, 0, 400, 300);
    
    initRaindrops();
    
    raindrops.forEach(drop => {
        drop.y += drop.speed;
        
        if (drop.y > 310) {
            drop.y = -10;
            drop.x = Math.random() * 400;
        }
        
        drawRaindrop(ctx, drop);
    });
    
    animationId = requestAnimationFrame(animate);
}

async function playCloudSound() {
    if (isPlaying) return;
    
    const audio = document.getElementById('cloud-sound');
    audio.src = 'sounds/wind.wav';
    try {
        await audio.play();
    } catch (e) {
        console.log(e);
    }
    
    isPlaying = true;
    document.getElementById('status').textContent = "Gilbert holds the flute and listens to the low cloud.";
    
    const canvas = document.getElementById('flute-canvas');
    ctx = canvas.getContext('2d');
    
    animate();
}

async function stopCloudSound() {
    if (!isPlaying) return;
    
    const audio = document.getElementById('cloud-sound');
    try {
        audio.pause();
    } catch (e) {
        console.log(e);
    }
    
    isPlaying = false;
    document.getElementById('status').textContent = "the sound fades and the wings feel lighter.";
    
    const canvas = document.getElementById('flute-canvas');
    ctx = canvas.getContext('2d');
    
    cancelAnimationFrame(animationId);
}

async function playMabelSound() {
    if (isPlaying) return;
    
    const audio = document.getElementById('mabel-sound');
    audio.src = 'sounds/clap.wav';
    try {
        await audio.play();
    } catch (e) {
        console.log(e);
    }
    
    isPlaying = true;
    document.getElementById('status').textContent = "Mabel's voice fills the flute, making it feel steady.";
    
    const canvas = document.getElementById('flute-canvas');
    ctx = canvas.getContext('2d');
    
    animate();
    
    // Add warm glow effect when Mabel's voice plays
    let glowOpacity = 0;
    const interval = setInterval(() => {
        glowOpacity += 0.1;
        if (glowOpacity >= 1) {
            clearInterval(interval);
        }
        
        ctx.fillStyle = `rgba(255, 240, 200, ${glowOpacity})`;
        ctx.fillRect(0, 0, 400, 300);
    }, 166);
}

async function playWindRainSound() {
    if (isPlaying) return;
    
    const audio = document.getElementById('wind-rain-sound');
    try {
        await audio.play();
    } catch (e) {
        console.log(e);
    }
    
    isPlaying = true;
    document.getElementById('status').textContent = "the storm hits the wood and Gilbert feels it in his bones.";
    
    const canvas = document.getElementById('flute-canvas');
    ctx = canvas.getContext('2d');
    
    animate();
}

// Initialize animation on load
window.addEventListener('load', () => {
    initRaindrops();
    animate();
});

document.getElementById('play-cloud').addEventListener('click', playCloudSound);
document.getElementById('stop-cloud').addEventListener('click', stopCloudSound);
document.getElementById('mabel-voice').addEventListener('click', playMabelSound);
document.getElementById('wind-rain').addEventListener('click', playWindRainSound);
