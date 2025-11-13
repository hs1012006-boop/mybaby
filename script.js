// Simple fade-in animation when scrolling
window.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('section, footer');
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add('visible');
        }
    });
});
window.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('section, footer');
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add('visible');
        }
    });
});

// Music fade-in
const music = document.getElementById('bg-music');

function fadeInMusic(audio, duration = 5000) {
    audio.volume = 0; // start at 0
    audio.play();
    const step = 0.01; // volume increment
    const intervalTime = duration * step; // how fast it fades
    const fade = setInterval(() => {
        if (audio.volume < 1.0) {
            audio.volume = Math.min(audio.volume + step, 1);
        } else {
            clearInterval(fade);
        }
    }, intervalTime);
}

// Start fade-in on page load
window.addEventListener('DOMContentLoaded', () => {
    fadeInMusic(music, 5000); // 5 seconds fade-in
});

// Music toggle button
function toggleMusic() {
    if (music.paused) {
        fadeInMusic(music, 2000); // quick fade-in if user resumes
    } else {
        music.pause();
    }
}