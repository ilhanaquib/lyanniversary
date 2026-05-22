document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('bgAudio');
    const loveBtn = document.getElementById('loveBtn');

    // Set standard comfortable volume level (0.0 to 1.0)
    audio.volume = 0.5;

    // 1. Try to autoplay quietly if her device allows it natively
    audio.play().then(() => {
        loveBtn.textContent = "Playing Our Song 💕";
        loveBtn.classList.add('playing');
    }).catch(error => {
        console.log("Autoplay paused. Awaiting button interaction.");
    });

    // 2. Handle button click to start/toggle music smoothly
    loveBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            loveBtn.textContent = "Playing Our Song 💕";
            loveBtn.classList.add('playing');
        } else {
            audio.pause();
            loveBtn.textContent = "Press for Our Song 🎵";
            loveBtn.classList.remove('playing');
        }
    });
});