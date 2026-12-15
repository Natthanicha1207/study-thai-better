const pronunciation = document.querySelector("#pronunciation-audio");
const playButton = document.querySelector("#play-audio");
const audioStatus = document.querySelector("#audio-status");

if (pronunciation.getAttribute("src") || pronunciation.querySelector("source[src]")) {
    playButton.disabled = false;
    audioStatus.textContent = "";
    playButton.addEventListener("click", async () => {
        try {
            pronunciation.currentTime = 0;
            await pronunciation.play();
            audioStatus.textContent = "";
        } catch {
            audioStatus.textContent = "Audio could not play.";
        }
    });
}
