const table = document.querySelector("#tone-table tbody");
const practice = document.querySelector("#tone-practice");
const result = practice.querySelector("output");
const classes = { mid: "Middle", high: "High", low: "Low" };

for (const [key, label] of Object.entries(classes)) {
    const row = table.insertRow();
    const heading = document.createElement("th");
    heading.scope = "row";
    heading.textContent = label;
    row.append(heading);
    const [unmarked, ...marked] = LIVE_TONE_RULES[key];
    for (const tone of [unmarked, ...UNMARKED_DEAD_TONES[key], ...marked]) {
        row.insertCell().textContent = tone ?? "—";
    }
}

function displayTone() {
    const form = new FormData(practice);
    const classKey = form.get("consonant");
    const ending = form.get("ending");
    const mark = Number(form.get("mark"));
    const tone = mark === 0 && ending !== "live"
        ? UNMARKED_DEAD_TONES[classKey][ending === "short" ? 0 : 1]
        : LIVE_TONE_RULES[classKey][mark];

    result.textContent = tone ? `${tone} tone (${THAI_TONE_NAMES[tone]})`
        : "This mark is not normally used with this class.";
}

practice.addEventListener("submit", event => event.preventDefault());
practice.addEventListener("change", displayTone);
displayTone();
