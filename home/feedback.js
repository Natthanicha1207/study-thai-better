const form = document.querySelector(".feedback-form");
const status = form.querySelector(".feedback-status");
const draftKey = "study-thai-better.feedback-draft";
const fields = ["name", "email", "topic", "message"];
const message = form.elements.namedItem("message");

try {
    const draft = JSON.parse(localStorage.getItem(draftKey) ?? "{}");
    for (const name of fields) {
        if (typeof draft?.[name] === "string") form.elements.namedItem(name).value = draft[name];
    }
} catch {
    status.textContent = "The saved draft could not be loaded.";
}

message.addEventListener("input", () => message.setCustomValidity(""));
form.addEventListener("submit", event => {
    event.preventDefault();
    if (!message.value.trim()) {
        message.setCustomValidity("Enter a feedback message.");
        message.reportValidity();
        return;
    }

    try {
        localStorage.setItem(draftKey, JSON.stringify(Object.fromEntries(new FormData(form))));
        status.textContent = "Draft saved in this browser.";
    } catch {
        status.textContent = "This browser couldn’t save your draft.";
    }
});

form.addEventListener("reset", event => {
    try {
        localStorage.removeItem(draftKey);
        message.setCustomValidity("");
        status.textContent = "Draft cleared.";
    } catch {
        event.preventDefault();
        status.textContent = "This browser couldn’t clear the saved draft.";
    }
});

for (const button of form.querySelectorAll("button")) button.disabled = false;
