// gilbert-driftwood-flute: a small flute from driftwood
// plays the sound of low clouds against Gilbert's wings when nothing else answers

let isPlaying = false;

async function playCloudSound() {
    if (isPlaying) return;
    
    const audio = document.getElementById('cloud-sound');
    audio.src = 'sounds/wind.wav';
    audio.play().catch(e => console.log(e));
    
    isPlaying = true;
    document.getElementById('status').textContent = 'Gilbert holds the flute and listens to the low cloud.';
}

async function stopCloudSound() {
    if (!isPlaying) return;
    
    const audio = document.getElementById('cloud-sound');
    audio.pause();
    
    isPlaying = false;
    document.getElementById('status').textContent = 'the sound fades and the wings feel lighter.';
}

document.getElementById('play-cloud').addEventListener('click', playCloudSound);
document.getElementById('stop-cloud').addEventListener('click', stopCloudSound);
