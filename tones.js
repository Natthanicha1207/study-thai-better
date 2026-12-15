// Rows are middle, high, and low class. Columns are no mark on a live
// syllable, mai ek, mai tho, mai tri, and mai chattawa.
const LIVE_TONE_RULES = {
    mid: ["Mid", "Low", "Falling", "High", "Rising"],
    high: ["Rising", "Low", "Falling", null, null],
    low: ["Mid", "Falling", "High", null, null],
};
const UNMARKED_DEAD_TONES = {
    mid: ["Low", "Low"],
    high: ["Low", "Low"],
    low: ["High", "Falling"],
};
const THAI_TONE_NAMES = { Mid: "สามัญ", Low: "เอก", Falling: "โท", High: "ตรี", Rising: "จัตวา" };
const THAI_TONE_MARKS = ["", "่", "้", "๊", "๋"];
const THAI_CONSONANT_CLASSES = {
    mid: ["Middle", "อักษรกลาง"],
    high: ["High", "อักษรสูง"],
    "low-paired": ["Low paired", "อักษรต่ำคู่"],
    "low-single": ["Low single", "อักษรต่ำเดี่ยว"],
};
function toneClassOf(letter) {
    return letter.class.startsWith("low-") ? "low" : letter.class;
}
