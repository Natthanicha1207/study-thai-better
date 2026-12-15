(() => {
    const script = document.currentScript;
    const supportUrl = new URL("./", script.src);
    const promptAfter = 5 * 60 * 1000;
    const dismissAfter = 30 * 1000;
    const sessionKey = "study-thai-better.donation.v1";
    const preview = ["localhost", "127.0.0.1"].includes(location.hostname)
        && new URLSearchParams(location.search).has("donate-preview");

    function paypalLink(value) {
        try {
            const url = new URL(value);
            const trusted = /^(?:(?:www\.)?paypal\.me|(?:www\.)?paypal\.com)$/i.test(url.hostname);
            return trusted && url.protocol === "https:" && !url.username && !url.password ? url.href : "";
        } catch {
            return "";
        }
    }

    function initialize(settings) {
        const paypal = paypalLink(String(settings?.paypalUrl ?? "").trim());
        const qrName = String(settings?.promptPayImage ?? "").trim();
        const qr = /^[a-zA-Z0-9_-]+\.(png|jpe?g|webp)$/i.test(qrName)
            ? new URL(qrName, supportUrl).href : "";
        if (!paypal && !qr && !preview) return;

        const widget = document.createElement("div");
        widget.className = "donate-widget";
        widget.innerHTML = `
            <button type="button" class="donate-launch" aria-haspopup="dialog">Donate me</button>
            <aside class="donate-notice" aria-label="Optional support" hidden>
                <button type="button" class="donate-dismiss" aria-label="Close donation request"><span aria-hidden="true">×</span></button>
                <p role="status"></p>
                <button type="button" class="donate-open" aria-haspopup="dialog">See donation options</button>
            </aside>
            <dialog class="donate-dialog" aria-labelledby="donate-title">
                <div class="donate-dialog-header">
                    <h2 id="donate-title">Support Study Thai Better</h2>
                    <form method="dialog"><button type="submit" class="donate-dialog-close" aria-label="Close donation options" autofocus><span aria-hidden="true">×</span></button></form>
                </div>
                <p>I’m Aom, a university student building this site. The lessons are free to use. Thank you for considering a donation.</p>
                <div class="donate-methods"></div>
            </dialog>`;
        document.body.append(widget);

        const launch = widget.querySelector(".donate-launch");
        const notice = widget.querySelector(".donate-notice");
        const dialog = widget.querySelector(".donate-dialog");
        const methods = widget.querySelector(".donate-methods");
        if (paypal) {
            const link = document.createElement("a");
            link.className = "donate-action";
            link.href = paypal;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "Donate with PayPal";
            methods.append(link);
        }
        if (qr) {
            const section = document.createElement("section");
            section.className = "donate-qr";
            section.innerHTML = `<h3>Thai bank app · PromptPay</h3>
                <p>Scan the QR in your Thai banking app. Check the recipient name and enter the amount you want to give.</p>
                <img width="180" height="180" alt="PromptPay QR for Study Thai Better donations">
                <a download>Save QR for your banking app</a>`;
            section.querySelector("img").src = qr;
            section.querySelector("a").href = qr;
            methods.append(section);
        }
        if (!paypal && !qr) methods.textContent = "Payment options will appear here once they’re set up.";

        let visibleMs = 0;
        let shown = false;
        function readVisit() {
            try {
                const state = JSON.parse(sessionStorage.getItem(sessionKey));
                if (Number.isFinite(state?.visibleMs)) visibleMs = Math.max(visibleMs, state.visibleMs);
                shown = shown || state?.shown === true;
            } catch {
                // The current page can still track its own visit if storage is unavailable.
            }
        }

        let visibleSince = null;
        let promptTimer = 0;
        let dismissTimer = 0;
        function storeVisit() {
            try {
                sessionStorage.setItem(sessionKey, JSON.stringify({ visibleMs, shown }));
            } catch {
                // Storage can be disabled by browser privacy settings.
            }
        }

        function pause() {
            clearTimeout(promptTimer);
            if (visibleSince === null) return;
            visibleMs += Math.max(0, performance.now() - visibleSince);
            visibleSince = null;
            storeVisit();
        }

        function hideNotice() {
            clearTimeout(dismissTimer);
            if (notice.contains(document.activeElement)) launch.focus({ preventScroll: true });
            notice.hidden = true;
        }

        function showNotice() {
            pause();
            if (shown || document.hidden) return;
            shown = true;
            storeVisit();
            notice.hidden = false;
            notice.querySelector("p").textContent =
                "If you enjoy learning here, would you help a university student keep this website free by donating?";
            dismissTimer = setTimeout(hideNotice, dismissAfter);
        }

        function resume() {
            readVisit();
            if (shown || document.hidden || visibleSince !== null) return;
            visibleSince = performance.now();
            promptTimer = setTimeout(showNotice, Math.max(0, promptAfter - visibleMs));
        }

        function showOptions() {
            pause();
            shown = true;
            storeVisit();
            hideNotice();
            dialog.showModal();
        }

        launch.addEventListener("click", showOptions);
        notice.querySelector(".donate-open").addEventListener("click", showOptions);
        notice.querySelector(".donate-dismiss").addEventListener("click", hideNotice);
        dialog.addEventListener("close", () => launch.focus({ preventScroll: true }));
        document.addEventListener("visibilitychange", () => document.hidden ? pause() : resume());
        window.addEventListener("pagehide", () => {
            pause();
            hideNotice();
        });
        window.addEventListener("pageshow", resume);
        resume();
    }

    fetch(new URL("settings.json", supportUrl), { cache: "no-cache" })
        .then(response => response.ok ? response.json() : {})
        .catch(() => ({}))
        .then(initialize);
})();
