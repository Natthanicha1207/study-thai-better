/*
    All 44 Thai consonants and their tone classes (ไตรยางศ์).
    roman is the letter name. initial and final are RTGS romanizations
    in syllable-initial and syllable-final position, respectively.
    A null sound means RTGS assigns no separate letter in that position.
    href is null when no letter page is linked.

    Royal Society RTGS consonant and vowel tables:
    https://www.orst.go.th/iwfm_table.asp?a=36&i=0040002104011001%2F63ERJ5814038
    Tone classes: https://tutor-vip.com/thai-letters-and-tones/
    Cross-check: https://dltv.ac.th/utils/files/download/151301
*/
const CONSONANTS = [
    { th: "ก", roman: "ko kai", initial: "k", final: "k", class: "mid", href: "letters/kor-kai.html" },
    { th: "ข", roman: "kho khai", initial: "kh", final: "k", class: "high", href: "letters/kho-khai.html" },
    { th: "ฃ", roman: "kho khuat", initial: "kh", final: "k", class: "high", href: "letters/kho-khuat.html", note: "Obsolete letter." },
    { th: "ค", roman: "kho khwai", initial: "kh", final: "k", class: "low-paired", href: "letters/kho-khwai.html" },
    { th: "ฅ", roman: "kho khon", initial: "kh", final: "k", class: "low-paired", href: "letters/kho-khon.html", note: "Obsolete letter." },
    { th: "ฆ", roman: "kho rakhang", initial: "kh", final: "k", class: "low-paired", href: "letters/kho-rak-hang.html" },
    { th: "ง", roman: "ngo ngu", initial: "ng", final: "ng", class: "low-single", href: "letters/ngor-ngu.html" },
    { th: "จ", roman: "cho chan", initial: "ch", final: "t", class: "mid", href: "letters/jor-jan.html" },
    { th: "ฉ", roman: "cho ching", initial: "ch", final: "t", class: "high", href: "letters/cho-ching.html",
        note: "RTGS groups it with final t. In ordinary Thai spelling, ฉ is used as an initial." },
    { th: "ช", roman: "cho chang", initial: "ch", final: "t", class: "low-paired", href: "letters/cho-chang.html" },
    { th: "ซ", roman: "so so", initial: "s", final: "t", class: "low-paired", href: "letters/so-so.html" },
    { th: "ฌ", roman: "cho choe", initial: "ch", final: "t", class: "low-paired", href: "letters/cho-choe.html",
        note: "RTGS groups it with final t. In ordinary Thai spelling, ฌ is used as an initial." },
    { th: "ญ", roman: "yo ying", initial: "y", final: "n", class: "low-single", href: "letters/yor-ying.html" },
    { th: "ฎ", roman: "do chada", initial: "d", final: "t", class: "mid", href: "letters/do-chada.html" },
    { th: "ฏ", roman: "to patak", initial: "t", final: "t", class: "mid", href: "letters/to-patak.html" },
    { th: "ฐ", roman: "tho than", initial: "th", final: "t", class: "high", href: "letters/tho-than.html" },
    { th: "ฑ", roman: "tho montho", initial: "th", final: "t", class: "low-paired", href: "letters/tho-montho.html",
        note: "The initial can also be d, as in บัณฑิต (bandit)." },
    { th: "ฒ", roman: "tho phuthao", initial: "th", final: "t", class: "low-paired", href: "letters/tho-phuthao.html" },
    { th: "ณ", roman: "no nen", initial: "n", final: "n", class: "low-single", href: "letters/no-nen.html" },
    { th: "ด", roman: "do dek", initial: "d", final: "t", class: "mid", href: "letters/dor-dek.html" },
    { th: "ต", roman: "to tao", initial: "t", final: "t", class: "mid", href: "letters/tor-tao.html" },
    { th: "ถ", roman: "tho thung", initial: "th", final: "t", class: "high", href: "letters/thor-thung.html" },
    { th: "ท", roman: "tho thahan", initial: "th", final: "t", class: "low-paired", href: "letters/thor-thahan.html" },
    { th: "ธ", roman: "tho thong", initial: "th", final: "t", class: "low-paired", href: "letters/tho-thong.html" },
    { th: "น", roman: "no nu", initial: "n", final: "n", class: "low-single", href: "letters/nor-nu.html" },
    { th: "บ", roman: "bo baimai", initial: "b", final: "p", class: "mid", href: "letters/bor-bai-mai.html" },
    { th: "ป", roman: "po pla", initial: "p", final: "p", class: "mid", href: "letters/por-pla.html" },
    { th: "ผ", roman: "pho phueng", initial: "ph", final: "p", class: "high", href: "letters/phor-phung.html",
        note: "RTGS groups it with final p. In ordinary Thai spelling, ผ is used as an initial." },
    { th: "ฝ", roman: "fo fa", initial: "f", final: "p", class: "high", href: "letters/fo-fa.html",
        note: "RTGS groups it with final p. In ordinary Thai spelling, ฝ is used as an initial." },
    { th: "พ", roman: "pho phan", initial: "ph", final: "p", class: "low-paired", href: "letters/phor-phan.html" },
    { th: "ฟ", roman: "fo fan", initial: "f", final: "p", class: "low-paired", href: "letters/fo-fan.html" },
    { th: "ภ", roman: "pho samphao", initial: "ph", final: "p", class: "low-paired", href: "letters/pho-samphao.html" },
    { th: "ม", roman: "mo ma", initial: "m", final: "m", class: "low-single", href: "letters/mor-ma.html" },
    { th: "ย", roman: "yo yak", initial: "y", final: null, class: "low-single", href: "letters/yor-yak.html",
        note: "The final glide /j/ is included in the vowel spelling, as in ขาย (khai)." },
    { th: "ร", roman: "ro ruea", initial: "r", final: "n", class: "low-single", href: "letters/ror-ruea.html" },
    { th: "ล", roman: "lo ling", initial: "l", final: "n", class: "low-single", href: "letters/lor-ling.html" },
    { th: "ว", roman: "wo waen", initial: "w", final: null, class: "low-single", href: "letters/wor-waen.html",
        note: "The final glide /w/ is included in the vowel spelling, as in ดาว (dao)." },
    { th: "ศ", roman: "so sala", initial: "s", final: "t", class: "high", href: "letters/so-sala.html" },
    { th: "ษ", roman: "so ruesi", initial: "s", final: "t", class: "high", href: "letters/so-ruesi.html" },
    { th: "ส", roman: "so suea", initial: "s", final: "t", class: "high", href: "letters/so-suea.html" },
    { th: "ห", roman: "ho hip", initial: "h", final: null, class: "high", href: "letters/hor-hip.html" },
    { th: "ฬ", roman: "lo chula", initial: "l", final: "n", class: "low-single", href: "letters/lo-chula.html" },
    { th: "อ", roman: "o ang", initial: null, final: null, class: "mid", href: "letters/or-ang.html",
        note: "As a vowel carrier, อ can mark an initial glottal stop /ʔ/. RTGS writes the vowel, as in อรุณ (arun)." },
    { th: "ฮ", roman: "ho nokhuk", initial: "h", final: null, class: "low-paired", href: "letters/ho-nokhuk.html" },
];
