
const giftBox = document.getElementById("giftBox");
const giftScreen = document.getElementById("giftScreen");
const mainContent = document.getElementById("mainContent");

const audio = document.getElementById("loveSong");
const musicToggle = document.getElementById("musicToggle");
const songName = document.getElementById("songName");
const artistName = document.getElementById("artistName");

const playlist = [
    {
        name: "Superpowers",
        artist: "Daniel Caesar",
        src: "assets/songs/superpowers.mp3"
    },
    {
        name: "Blessed",
        artist: "Daniel Caesar",
        src: "assets/songs/blessed.mp3"
    }
];

let currentSong = 0;
let giftOpened = false;

function updateButton() {
    if (audio.paused) {
        musicToggle.textContent = "▶";
        musicToggle.setAttribute("aria-label", "Play music");
    } else {
        musicToggle.textContent = "Ⅱ";
        musicToggle.setAttribute("aria-label", "Pause music");
    }
}

function playSong(index) {
    if (!playlist[index]) return;

    currentSong = index;

    songName.textContent = playlist[index].name;
    artistName.textContent = playlist[index].artist;

    audio.src = playlist[index].src;
    audio.load();

    audio.play()
        .then(updateButton)
        .catch(error => {
            console.error("Audio could not play:", error);
            updateButton();
        });
}

function openGift() {
    if (giftOpened) return;

    giftOpened = true;

    giftBox.classList.add("open");
    giftScreen.classList.add("hide");

    mainContent.classList.add("visible");

    // Start music immediately from the gift click.
    playSong(0);

    setTimeout(() => {
        giftScreen.style.display = "none";
    }, 800);
}

giftBox.addEventListener("click", openGift);

musicToggle.addEventListener("click", () => {
    if (audio.paused) {
        audio.play()
            .then(updateButton)
            .catch(error => {
                console.error("Audio could not play:", error);
                alert("Couldn't play the song. Check that the MP3 file exists in assets/songs.");
            });
    } else {
        audio.pause();
        updateButton();
    }
});

audio.addEventListener("ended", () => {
    const nextSong = (currentSong + 1) % playlist.length;
    playSong(nextSong);
});

audio.addEventListener("play", updateButton);
audio.addEventListener("pause", updateButton);

audio.addEventListener("error", () => {
    console.error("Could not load audio file:", audio.src, audio.error);
    musicToggle.textContent = "▶";
});
