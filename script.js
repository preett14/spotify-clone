/const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const progressBar = document.getElementById("progressBar");

let isPlaying = false;

const songs = [
  "./songs/sapphire.mp3",
  "./songs/thodisi_daru.mp3"
];

let songIndex = 0;

// pehla song load
audio.src = songs[songIndex];

// play / pause
playBtn.addEventListener("click", () => {
  if (!isPlaying) {
    audio.play();
    isPlaying = true;
    playBtn.src = "./assets/player_icon4.png"; // pause icon
  } else {
    audio.pause();
    isPlaying = false;
    playBtn.src = "./assets/player_icon3.png"; // play icon
  }
});

// progress bar move
audio.addEventListener("timeupdate", () => {
  if (!isNaN(audio.duration)) {
    progressBar.value = (audio.currentTime / audio.duration) * 100;
  }
});

// progress bar se seek
progressBar.addEventListener("input", () => {
  audio.currentTime = (progressBar.value * audio.duration) / 100;
});
