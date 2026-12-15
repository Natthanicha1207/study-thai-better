const greeting = document.querySelector(".home-title svg");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const playbackSpeed = 0.5;

function handwritingFrames(stroke, length) {
    // Hold the pen a little longer at tight turns, without stopping between curves.
    const segments = Math.max(5, Math.ceil(length / 5));
    const points = Array.from({ length: segments + 1 }, (_, index) =>
        stroke.getPointAtLength(length * index / segments));
    const headings = points.slice(1).map((point, index) =>
        Math.atan2(point.y - points[index].y, point.x - points[index].x));
    const turnAt = index => {
        if (index <= 0 || index >= segments) return 0;
        const angle = headings[index] - headings[index - 1];
        return Math.abs(Math.atan2(Math.sin(angle), Math.cos(angle)));
    };
    const elapsed = [0];
    for (let index = 0; index < segments; index++) {
        elapsed.push(elapsed[index] + 1 + 0.34 * (turnAt(index) + turnAt(index + 1)));
    }

    const penWidth = Number(stroke.getAttribute("stroke-width"));
    return elapsed.map((time, index) => ({
        offset: time / elapsed.at(-1),
        strokeDashoffset: String(1 - index / segments),
        strokeWidth: `${index === 0 ? penWidth * 0.45 : penWidth}px`,
        opacity: index === 0 ? 0 : 1,
    }));
}

if (greeting && !reducedMotion.matches && typeof Element.prototype.animate === "function") {
    const letters = [...greeting.querySelectorAll("[data-writing-piece]")];
    const animations = [];
    let start = 80;

    for (const [index, letter] of letters.entries()) {
        const outline = letter.querySelector(".writing-outline");
        const strokes = [...letter.querySelectorAll(".writing-stroke")];
        outline.style.opacity = "0";

        for (const [strokeIndex, stroke] of strokes.entries()) {
            if (strokeIndex > 0) start += 64;
            const length = stroke.getTotalLength();
            const duration = Math.max(140, length * 3.7);
            stroke.style.display = "inline";
            animations.push(stroke.animate(handwritingFrames(stroke, length), {
                duration: duration / playbackSpeed,
                delay: start / playbackSpeed,
                easing: "cubic-bezier(.35, 0, .65, 1)",
                fill: "both",
            }));
            start += duration;
        }

        // Blend in the final contour after the pen lifts so no edges pop into view.
        const settle = outline.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 120,
            delay: start / playbackSpeed,
            fill: "both",
        });
        animations.push(settle);
        settle.finished.then(() => {
            outline.style.opacity = "1";
            for (const stroke of strokes) stroke.style.display = "none";
        }).catch(() => {});

        const next = letters[index + 1]?.dataset.writingPiece ?? "";
        const beforeSecondWord = letter.dataset.writingPiece === "ี" && next === "ต";
        start += beforeSecondWord ? 125 : /^[ิีั้]$/.test(next) ? 33 : 53;
    }

    reducedMotion.addEventListener("change", () => {
        if (!reducedMotion.matches) return;
        for (const animation of animations) animation.cancel();
        for (const letter of letters) {
            letter.querySelector(".writing-outline").style.opacity = "1";
            for (const stroke of letter.querySelectorAll(".writing-stroke")) {
                stroke.style.display = "none";
            }
        }
    });
}
