const lesson = document.querySelector("[data-letter]");
const consonant = CONSONANTS.find(letter => letter.th === lesson.dataset.letter);
const [englishClass, thaiClass] = THAI_CONSONANT_CLASSES[consonant.class];

lesson.querySelector("#letter-class").textContent = englishClass;
lesson.querySelector("#thai-class").textContent = thaiClass;
lesson.querySelector("#initial-rtgs").textContent = consonant.initial ?? "—";
lesson.querySelector("#final-rtgs").textContent = consonant.final ?? "—";

const soundNote = lesson.querySelector("#sound-note");
if (consonant.note) {
    soundNote.textContent = consonant.note;
    soundNote.hidden = false;
}
const toneList = lesson.querySelector("#letter-tones");
for (const [index, tone] of LIVE_TONE_RULES[toneClassOf(consonant)].entries()) {
    if (tone === null) continue;
    const item = document.createElement("li");
    const syllable = document.createElement("span");
    syllable.className = "tone-letter";
    syllable.lang = "th";
    syllable.textContent = consonant.th + THAI_TONE_MARKS[index] + "า";
    const label = document.createElement("span");
    label.className = "tone-name";
    label.textContent = tone;
    item.append(syllable, label);
    toneList.append(item);
}

const audio = lesson.querySelector("audio");
const audioButton = lesson.querySelector("#play-audio");
const status = lesson.querySelector("#audio-status");

if (audio.getAttribute("src") || audio.querySelector("source[src]")) {
    audioButton.disabled = false;
    status.textContent = "";
    audioButton.addEventListener("click", async () => {
        try {
            audio.currentTime = 0;
            await audio.play();
            status.textContent = "";
        } catch {
            status.textContent = "Audio could not play.";
        }
    });
}
