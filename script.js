
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");

const letterToggle = document.getElementById("letterToggle");
const letterContent = document.getElementById("letterContent");
const letterButtonText = document.getElementById("letterButtonText");

// MUSIC SETTINGS
music.volume = 1;

function updateMusicUI() {
    const isPlaying = !music.paused;

    musicButton.classList.toggle("playing", isPlaying);

    musicLabel.textContent = isPlaying
        ? "Pause music"
        : "Play music";
}

// AUTOPLAY
async function startMusic() {
    try {
        await music.play();
        updateMusicUI();
        console.log("Music started.");
    } catch (error) {
        updateMusicUI();
        console.log("Browser blocked autoplay. User interaction is required.");
    }
}

// Jalankan percobaan autoplay saat halaman selesai dimuat
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startMusic);
} else {
    startMusic();
}

// PLAY / PAUSE BUTTON
musicButton.addEventListener("click", async () => {

    if (music.paused) {

        try {
            await music.play();
        } catch (error) {
            console.log("Music could not be played.");
        }

    } else {
        music.pause();
    }

    updateMusicUI();
});

music.addEventListener("play", updateMusicUI);
music.addEventListener("pause", updateMusicUI);

// LETTER TOGGLE
letterToggle.addEventListener("click", () => {

    const isOpen =
        letterToggle.getAttribute("aria-expanded") === "true";

    letterToggle.setAttribute(
        "aria-expanded",
        String(!isOpen)
    );

    letterContent.classList.toggle("open", !isOpen);

    letterContent.setAttribute(
        "aria-hidden",
        String(isOpen)
    );

    letterButtonText.textContent = isOpen
        ? "Open the letter"
        : "Close the letter";
});
