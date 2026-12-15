const search = document.querySelector("[data-vocab-search]");
const query = search.querySelector("input");
const searchStatus = search.querySelector("[role=status]");
const normalize = value => value.normalize("NFKC").toLowerCase().trim().replace(/\s+/g, " ");
function matches(value, term) {
    const text = normalize(value);
    if (/^[0-9๐-๙]+(?:,[0-9๐-๙]{3})*$/u.test(term)) {
        return text.split(" ").includes(term.replaceAll(",", ""));
    }
    return text.includes(term);
}
const resultLabel = count => count === 1 ? "1 match" : `${count} matches`;

function searchAll(term) {
    const results = document.querySelector("[data-vocab-results]");
    const found = term ? noviceVocabulary.filter(entry =>
        matches(`${entry.word} ${entry.meaning} ${entry.alias}`, term)
    ) : [];
    results.replaceChildren(...found.map(entry => {
        const row = document.createElement("li");
        const link = document.createElement("a");
        link.href = `vocabulary/novice.html#${entry.id}`;
        const word = document.createElement("strong");
        word.lang = "th";
        word.textContent = entry.word;
        const description = document.createElement("span");
        description.textContent = `Beginner · ${entry.meaning}`;
        link.append(word, description);
        row.append(link);
        return row;
    }));
    results.hidden = found.length === 0;
    searchStatus.textContent = term ? (found.length ? resultLabel(found.length) : "No vocabulary matches.") : "";
}

function searchNovice(term) {
    let count = 0;
    document.querySelector(".vocab-topic-nav").hidden = Boolean(term);
    for (const topic of document.querySelectorAll(".vocab-topic")) {
        let topicCount = 0;
        for (const row of topic.querySelectorAll("[data-vocab-word]")) {
            const visible = matches(row.dataset.vocabWord, term);
            row.hidden = !visible;
            if (visible) topicCount++;
        }
        topic.hidden = topicCount === 0;
        count += topicCount;
    }
    searchStatus.textContent = term ? (count ? resultLabel(count) : "No Beginner words match this search.") : "";
}

const update = search.dataset.vocabSearch === "all" ? searchAll : searchNovice;
search.hidden = false;
query.addEventListener("input", () => update(normalize(query.value)));
search.addEventListener("submit", event => event.preventDefault());
update(normalize(query.value));

function openLinkedWord() {
    const word = document.getElementById(location.hash.slice(1));
    if (!word?.matches(".vocab-entry")) return;
    if (word.hidden) {
        query.value = "";
        searchNovice("");
    }
    word.querySelector("details").open = true;
    word.scrollIntoView({ block: "nearest" });
}

if (search.dataset.vocabSearch === "novice") {
    openLinkedWord();
    window.addEventListener("hashchange", openLinkedWord);

    const speaker = window.speechSynthesis;
    const pageMessage = document.querySelector("[data-audio-status]");
    document.querySelector("[data-audio-note]").hidden = false;
    for (const button of document.querySelectorAll("[data-pronounce]")) {
        button.hidden = false;
        button.addEventListener("click", () => {
            const note = button.closest(".vocab-pronunciation-note");
            const message = note?.querySelector("[data-audio-status]") ?? pageMessage;
            const voice = speaker?.getVoices().find(candidate => /^th(?:[-_]|$)/i.test(candidate.lang) && candidate.localService);
            if (!voice) {
                message.textContent = "Thai pronunciation needs a Thai voice installed on this device.";
                return;
            }
            speaker.cancel();
            const utterance = new SpeechSynthesisUtterance(button.dataset.pronounce);
            utterance.lang = voice.lang;
            utterance.voice = voice;
            utterance.rate = 0.9;
            utterance.onerror = event => {
                if (event.error !== "interrupted" && event.error !== "canceled") {
                    message.textContent = "The Thai voice could not play this word.";
                }
            };
            message.textContent = "";
            speaker.speak(utterance);
        });
    }
}
