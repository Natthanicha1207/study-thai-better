// The pen follows the handwriting path and reveals the Sarabun glyph
// beneath it, as in the ก lesson.
const writing = document.querySelector("[data-writing]");
if (writing) {
    const [offsetX, offsetY, outline, strokePaths, carrierOutline, penWidth = 10.5] =
        THAI_STROKES[writing.dataset.writing];
    const size = 112;
    const glyph = new Path2D();
    glyph.addPath(new Path2D(outline), new DOMMatrix().translate(offsetX, offsetY));
    const carrier = carrierOutline ? new Path2D(carrierOutline) : null;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function prepareCanvas(canvas, scale) {
        canvas.width = canvas.height = size * scale;
        const context = canvas.getContext("2d");
        context.scale(scale, scale);
        context.lineCap = "round";
        context.lineJoin = "round";
        return context;
    }

    function sampleStroke(path) {
        const points = [];
        const commands = path.matchAll(/([MLHVQC])([^MLHVQC]*)/g);
        const handlers = {
            L: (x, y) => [{ x, y }],
            H: x => [{ x, y: current.y }],
            V: y => [{ x: current.x, y }],
            Q: (x1, y1, x, y) => [{ x: x1, y: y1 }, { x, y }],
            C: (x1, y1, x2, y2, x, y) => [{ x: x1, y: y1 }, { x: x2, y: y2 }, { x, y }],
        };
        let current;
        let length = 0;
        for (const [, command, values] of commands) {
            const coordinates = values.trim().split(/\s+/).map(Number);
            if (command === "M") {
                const [x, y] = coordinates;
                current = { x, y };
                points.push({ x, y, distance: 0 });
                continue;
            }
            const controls = [current, ...handlers[command](...coordinates)];
            const steps = controls.length === 2 ? 1 : 24;
            for (let step = 1; step <= steps; step += 1) {
                const t = step / steps;
                const interpolated = controls.map(point => ({ ...point }));
                // Interpolate the line, quadratic, or cubic at the same t.
                for (let count = interpolated.length - 1; count > 0; count -= 1) {
                    for (let i = 0; i < count; i += 1) {
                        interpolated[i].x += (interpolated[i + 1].x - interpolated[i].x) * t;
                        interpolated[i].y += (interpolated[i + 1].y - interpolated[i].y) * t;
                    }
                }
                const { x, y } = interpolated[0];
                const previous = points[points.length - 1];
                length += Math.hypot(x - previous.x, y - previous.y);
                points.push({ x, y, distance: length });
            }
            current = controls[controls.length - 1];
        }
        return { points, length, path: new Path2D(path) };
    }

    function positionAt(stroke, distance) {
        const { points } = stroke;
        for (let i = 1; i < points.length; i += 1) {
            const a = points[i - 1];
            const b = points[i];
            if (b.distance >= distance && b.distance > a.distance) {
                const t = (distance - a.distance) / (b.distance - a.distance);
                return {
                    x: a.x + t * (b.x - a.x),
                    y: a.y + t * (b.y - a.y),
                    angle: Math.atan2(b.y - a.y, b.x - a.x),
                };
            }
        }
        const a = points[points.length - 2];
        const b = points[points.length - 1];
        return { ...b, angle: Math.atan2(b.y - a.y, b.x - a.x) };
    }

    function dot(context, point, radius, color) {
        context.fillStyle = color;
        context.beginPath();
        context.arc(point.x, point.y, radius, 0, Math.PI * 2);
        context.fill();
    }

    const penCanvas = writing.querySelector("#practice-canvas");
    const scale = Math.max(4, window.devicePixelRatio || 1);
    const ink = prepareCanvas(penCanvas, scale);
    const guide = prepareCanvas(writing.querySelector("#guide-canvas"), 2);
    const strokes = strokePaths.map(sampleStroke);
    // Allow lessons that teach a pen lift to hold the finished ink between strokes.
    const penLiftLength = writing.hasAttribute("data-show-pen-lift") ? 18 : 0;
    const inkLength = strokes.reduce((sum, stroke) => sum + stroke.length, 0);
    const totalLength = inkLength + (strokes.length - 1) * penLiftLength;
    const duration = Math.max(2400, Math.min(4800, totalLength * 15));
    let frame = 0;

    function drawCarrier(context) {
        if (!carrier) return;
        context.fillStyle = "#748981";
        context.fill(carrier);
    }

    function drawPractice(progress) {
        ink.clearRect(0, 0, size, size);
        ink.save();
        ink.translate(6, 0);
        drawCarrier(ink);
        ink.fillStyle = progress === 1 ? "#19233a" : "#cbd8d2";
        ink.fill(glyph);
        if (progress === 1) {
            ink.restore();
            return;
        }

        ink.clip(glyph);
        ink.strokeStyle = "#19233a";
        ink.lineWidth = penWidth;

        let distance = totalLength * progress;
        let tip;
        for (const stroke of strokes) {
            if (distance >= stroke.length) {
                ink.stroke(stroke.path);
                distance -= stroke.length + penLiftLength;
                if (distance < 0) break;
                continue;
            }
            tip = positionAt(stroke, distance);
            if (distance > 0) {
                ink.beginPath();
                const start = stroke.points[0];
                ink.moveTo(start.x, start.y);
                for (const point of stroke.points) {
                    if (point.distance >= distance) break;
                    ink.lineTo(point.x, point.y);
                }
                ink.lineTo(tip.x, tip.y);
                ink.stroke();
            }
            break;
        }
        if (tip) dot(ink, tip, 1.65, "#4d9b78");
        ink.restore();
    }

    function drawArrow(point) {
        const { x, y, angle } = point;
        guide.beginPath();
        for (const offset of [-0.56, 0.56]) {
            guide.moveTo(x - 4.5 * Math.cos(angle + offset), y - 4.5 * Math.sin(angle + offset));
            guide.lineTo(x, y);
        }
        guide.stroke();
    }

    guide.translate(6, 0);
    drawCarrier(guide);
    guide.fillStyle = "#d6e2dc";
    guide.fill(glyph);
    guide.strokeStyle = "#2b6249";
    guide.lineWidth = 1.5;
    guide.font = "bold 8px system-ui";
    for (const [index, stroke] of strokes.entries()) {
        guide.stroke(stroke.path);
        const start = stroke.points[0];
        dot(guide, start, 2.15, "#2b6249");
        if (strokes.length > 1) guide.fillText(String(index + 1), start.x - 10, start.y + 2);
        for (const fraction of [0.34, 0.7, 1]) {
            drawArrow(positionAt(stroke, stroke.length * fraction));
        }
    }

    function playStroke() {
        cancelAnimationFrame(frame);
        drawPractice(0);
        const started = performance.now();
        function tick(now) {
            const progress = Math.max(0, Math.min((now - started) / duration, 1));
            drawPractice(progress);
            if (progress < 1) frame = requestAnimationFrame(tick);
        }
        frame = requestAnimationFrame(tick);
    }

    writing.querySelector("#replay").addEventListener("click", playStroke);
    motion.addEventListener("change", () => {
        cancelAnimationFrame(frame);
        drawPractice(1);
    });
    if (motion.matches) drawPractice(1);
    else playStroke();
}
