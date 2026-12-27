/**
 * 1. LENNY DATABASE
 * Organized by mood categories with descriptive labels and tags for instant filtering.
 */
const LENNY_DATABASE = [
  // Classic & Smug
  {
    face: "( ͡° ͜ʖ ͡°)",
    name: "Classic Lenny",
    mood: "Classic & Smug",
    tags: "original smirk cheeky standard",
  },
  {
    face: "( ͡~ ͜ʖ ͡°)",
    name: "Winking Lenny",
    mood: "Classic & Smug",
    tags: "wink flirt know",
  },
  {
    face: "( ͡◉ ͜ʖ ͡◉)",
    name: "Wide-Eyed Lenny",
    mood: "Classic & Smug",
    tags: "intense stare awake",
  },
  {
    face: "( ͡° ͜V ͡°)",
    name: "Beak Smirk",
    mood: "Classic & Smug",
    tags: "bird grin smug",
  },
  {
    face: "( ͜。 ͡ʖ ͜。)",
    name: "Derpy Lenny",
    mood: "Classic & Smug",
    tags: "goofy silly eyes",
  },
  {
    face: "( ͡° ͜ʖ ͡°)✧",
    name: "Sparkle Smug",
    mood: "Classic & Smug",
    tags: "star cute shiny",
  },

  // Happy & Hype
  {
    face: "ᕦ( ͡° ͜ʖ ͡°)ᕤ",
    name: "Buff Flex Lenny",
    mood: "Happy & Hype",
    tags: "strong muscle workout gym",
  },
  {
    face: "ヽ( ͡° ͜ʖ ͡°)ﾉ",
    name: "Praise Lenny",
    mood: "Happy & Hype",
    tags: "celebrate hands up yay",
  },
  {
    face: "ᕕ( ͡° ͜ʖ ͡°)ᕗ",
    name: "Strutting Lenny",
    mood: "Happy & Hype",
    tags: "walk happy dance",
  },
  {
    face: "(つ ͡° ͜ʖ ͡°)つ",
    name: "Hug Lenny",
    mood: "Happy & Hype",
    tags: "love embrace give",
  },
  {
    face: "♪┏(・o･)┛♪┗ ( ͡° ͜ʖ ͡°) ┓♪",
    name: "Disco Lenny",
    mood: "Happy & Hype",
    tags: "music party dance",
  },
  {
    face: "( ͡♥ ͜ʖ ͡♥)",
    name: "Heart Eyes Lenny",
    mood: "Happy & Hype",
    tags: "love crush adore",
  },

  // Sad & Crying
  {
    face: "( ͡° ʖ̯ ͡°)",
    name: "Sad Pout Lenny",
    mood: "Sad & Crying",
    tags: "disappointed frown",
  },
  {
    face: "( ͡; ͜ʖ ͡;)",
    name: "Sweating Lenny",
    mood: "Sad & Crying",
    tags: "nervous tear anxious",
  },
  {
    face: "( ͡° ͜ʖ ͡°)╭∩╮",
    name: "Salty Lenny",
    mood: "Sad & Crying",
    tags: "rude bye mad",
  },
  {
    face: "ಥ_ಥ ( ͡° ʖ̯ ͡°)",
    name: "Sobbing Duo",
    mood: "Sad & Crying",
    tags: "cry tears grief",
  },
  {
    face: "( ཀ ʖ̯ ཀ)",
    name: "Weeping Lenny",
    mood: "Sad & Crying",
    tags: "crying waterfall sad",
  },
  {
    face: "( ͡° ͜ʖ ͡°)💧",
    name: "Single Tear",
    mood: "Sad & Crying",
    tags: "pain hide",
  },

  // Angry & Suspicious
  {
    face: "( ͠° ͟ʖ ͡°)",
    name: "Suspicious Lenny",
    mood: "Angry & Suspicious",
    tags: "skeptical rock eyebrow",
  },
  {
    face: "( ͡° 益 ͡°)",
    name: "Furious Lenny",
    mood: "Angry & Suspicious",
    tags: "mad rage teeth",
  },
  {
    face: "ಠ_ಠ",
    name: "Look of Disapproval",
    mood: "Angry & Suspicious",
    tags: "judge stare classic",
  },
  {
    face: "(ง ͠° ͟ل͜ ͡°)ง",
    name: "Fight Me Lenny",
    mood: "Angry & Suspicious",
    tags: "boxer fists brawl",
  },
  {
    face: "(╯°□°)╯︵ ┻━┻",
    name: "Table Flip",
    mood: "Angry & Suspicious",
    tags: "rage flip mad",
  },
  {
    face: "┬─┬ノ( ͡° ͜ʖ ͡°ノ)",
    name: "Respect Tables",
    mood: "Angry & Suspicious",
    tags: "calm fix polite",
  },

  // Chaos & Crowds
  {
    face: "( ͡°( ͡° ͜ʖ( ͡° ͜ʖ ͡°)ʖ ͡°) ͡°)",
    name: "Lenny Hive Mind",
    mood: "Chaos & Crowds",
    tags: "crowd group legion",
  },
  {
    face: "̿̿ ̿̿ ̿̿ ̿'̿'\\̵͇̿̿\\з= ( ▀ ͜͞ʖ▀) =ε/̵͇̿̿/’̿’̿ ̿ ̿̿ ̿̿ ̿̿",
    name: "Agent Lenny",
    mood: "Chaos & Crowds",
    tags: "sunglasses action",
  },
  {
    face: "༼ つ ◕_◕ ༽つ ( ͡° ͜ʖ ͡°)",
    name: "Summoning Ritual",
    mood: "Chaos & Crowds",
    tags: "give energy",
  },
  {
    face: "▄︻̷̿┻̿═━一 ( ͡° ͜ʖ ͡°)",
    name: "Sniper Lenny",
    mood: "Chaos & Crowds",
    tags: "aim focus",
  },
  {
    face: "( ͡° ͜ʖ ͡°)ᓄ✂╰U╯",
    name: "Snip Snip Lenny",
    mood: "Chaos & Crowds",
    tags: "cursed scissors",
  },
  {
    face: "ʕ•ᴥ•ʔ ( ͡° ͜ʖ ͡°)",
    name: "Bear & Lenny",
    mood: "Chaos & Crowds",
    tags: "animal duo",
  },

  // Shrug & Meme
  {
    face: "¯\\_( ͡° ͜ʖ ͡°)_/¯",
    name: "Lenny Shrug",
    mood: "Shrug & Meme",
    tags: "idk dunno whatever",
  },
  {
    face: "¯\\_(ツ)_/¯",
    name: "Classic Shrug",
    mood: "Shrug & Meme",
    tags: "idk standard",
  },
  {
    face: "( ͡° ͜ʖ ͡°)╭∩╮",
    name: "Flip Off Lenny",
    mood: "Shrug & Meme",
    tags: "sassy",
  },
  {
    face: "【 ͡° ͜ʖ ͡° 】",
    name: "Boxed Lenny",
    mood: "Shrug & Meme",
    tags: "brackets framed",
  },
  {
    face: "ʕ ͡° ͜ʖ ͡°ʔ",
    name: "Bear Lenny",
    mood: "Shrug & Meme",
    tags: "cute ears",
  },
  {
    face: "( ͡° ͜ʖ ͡° )つ──☆*:・ﾟ",
    name: "Wizard Lenny",
    mood: "Shrug & Meme",
    tags: "magic wand spell",
  },
];

// Application State
const state = {
  selectedMood: "All",
  searchQuery: "",
  rawFace: "( ͡° ͜ʖ ͡°)",
  zalgoIntensity: 0,
  flip: false,
  mirror: false,
  vaporwave: false,
  bubble: false,
  overlay: "none", // 'none' | 'strike' | 'slash' | 'rune'
};

// Zalgo Combining Diacritical Marks
const ZALGO_UP = [
  "\u030d",
  "\u030e",
  "\u0304",
  "\u0305",
  "\u033f",
  "\u0311",
  "\u0306",
  "\u0310",
  "\u0352",
  "\u0357",
  "\u0351",
  "\u0307",
  "\u0308",
  "\u030a",
  "\u0342",
  "\u0343",
  "\u0344",
  "\u034a",
  "\u034b",
  "\u034c",
  "\u0303",
  "\u0302",
  "\u030c",
  "\u0350",
  "\u0300",
  "\u0301",
  "\u030b",
  "\u030f",
  "\u0312",
  "\u0313",
  "\u0314",
  "\u033d",
  "\u0309",
  "\u0363",
  "\u0364",
  "\u0365",
  "\u0366",
  "\u0367",
  "\u0368",
  "\u0369",
  "\u036a",
  "\u036b",
  "\u036c",
  "\u036d",
  "\u036e",
  "\u036f",
  "\u033e",
  "\u035b",
];
const ZALGO_MID = [
  "\u0315",
  "\u031b",
  "\u0340",
  "\u0341",
  "\u0358",
  "\u0321",
  "\u0322",
  "\u0327",
  "\u0328",
  "\u0334",
  "\u0335",
  "\u0336",
  "\u034f",
  "\u035c",
  "\u035d",
  "\u035e",
  "\u035f",
  "\u0360",
  "\u0362",
  "\u0338",
  "\u0337",
  "\u0361",
  "\u0489",
];
const ZALGO_DOWN = [
  "\u0316",
  "\u0317",
  "\u0318",
  "\u0319",
  "\u031c",
  "\u031d",
  "\u031e",
  "\u031f",
  "\u0320",
  "\u0324",
  "\u0325",
  "\u0326",
  "\u0329",
  "\u032a",
  "\u032b",
  "\u032c",
  "\u032d",
  "\u032e",
  "\u032f",
  "\u0330",
  "\u0331",
  "\u0332",
  "\u0333",
  "\u0339",
  "\u033a",
  "\u033b",
  "\u033c",
  "\u0345",
  "\u0347",
  "\u0348",
  "\u0349",
  "\u034d",
  "\u034e",
  "\u0353",
  "\u0354",
  "\u0355",
  "\u0356",
  "\u0359",
  "\u035a",
  "\u0323",
];

// Upside-Down Character Mapping
const FLIP_MAP = {
  "(": ")",
  ")": "(",
  "[": "]",
  "]": "[",
  "{": "}",
  "}": "{",
  "<": ">",
  ">": "<",
  "°": "˳",
  ʖ: "ʕ",
  "͜": "͡",
  "͡": "͜",
  "̯": "̑",
  益: "皿",
  "¯": "_",
  _: "¯",
  "/": "\\",
  "\\": "/",
  v: "^",
  "^": "v",
  V: "Λ",
  o: "o",
  O: "O",
  a: "ɐ",
  b: "q",
  c: "ɔ",
  d: "p",
  e: "ǝ",
  f: "ɟ",
  g: "ƃ",
  h: "ɥ",
  i: "ᴉ",
  j: "ɾ",
  k: "ʞ",
  l: "l",
  m: "ɯ",
  n: "u",
  p: "d",
  q: "b",
  r: "ɹ",
  s: "s",
  t: "ʇ",
  u: "n",
  w: "ʍ",
  x: "x",
  y: "ʎ",
  z: "z",
  A: "∀",
  B: "ᗺ",
  C: "Ɔ",
  D: "ᗡ",
  E: "Ǝ",
  F: "Ⅎ",
  G: "פ",
  H: "H",
  I: "I",
  J: "ſ",
  K: "ʞ",
  L: "˥",
  M: "W",
  N: "N",
  P: "Ԁ",
  Q: "Ό",
  R: "ᴚ",
  S: "S",
  T: "⊥",
  U: "∩",
  W: "M",
  Y: "⅄",
  1: "Ɩ",
  2: "ᄅ",
  3: "Ɛ",
  4: "ㄣ",
  5: "ϛ",
  6: "9",
  7: "ㄥ",
  8: "8",
  9: "6",
  0: "0",
  ".": "˙",
  ",": "'",
  "'": ",",
  '"': "„",
  "!": "¡",
  "?": "¿",
  ᕦ: "ᕥ",
  ᕤ: "ᕦ",
};

// Horizontal Mirror Mapping
const MIRROR_MAP = {
  "(": ")",
  ")": "(",
  "[": "]",
  "]": "[",
  "{": "}",
  "}": "{",
  "<": ">",
  ">": "<",
  "/": "\\",
  "\\": "/",
  ᕦ: "ᕤ",
  ᕤ: "ᕦ",
  つ: "⊂",
  "⊂": "つ",
  ノ: "ヽ",
  ヽ: "ノ",
  "╭": "╮",
  "╮": "╭",
  "╰": "╯",
  "╯": "╰",
  b: "d",
  d: "b",
  p: "q",
  q: "p",
};

/**
 * 2. CURSED UNICODE TRANSFORMATION ENGINE
 */
function transformText(input) {
  if (!input) return "";
  let result = input;

  // Step 1: Mirror / Reverse horizontally
  if (state.mirror) {
    // Split carefully by grapheme/codepoint while preserving combining marks attached to base chars
    const chars = Array.from(result);
    result = chars
      .reverse()
      .map((ch) => MIRROR_MAP[ch] || ch)
      .join("");
  }

  // Step 2: Upside Down / Flip vertically
  if (state.flip) {
    const chars = Array.from(result);
    result = chars
      .reverse()
      .map((ch) => FLIP_MAP[ch] || ch)
      .join("");
  }

  // Step 3: Vaporwave / Fullwidth spacing
  if (state.vaporwave) {
    result = Array.from(result)
      .map((ch) => {
        const code = ch.charCodeAt(0);
        if (ch === " ") return "\u3000"; // Ideographic space
        if (code >= 33 && code <= 126) {
          return String.fromCharCode(code + 0xfee0);
        }
        return ch + " ";
      })
      .join("");
  }

  // Step 4: Bubble / Circled Enclosure
  if (state.bubble) {
    result = Array.from(result)
      .map((ch) => {
        if (ch.trim() === "") return ch;
        // Ignore combining marks so they don't get isolated circles
        if (/[\u0300-\u036F]/.test(ch)) return ch;
        const code = ch.charCodeAt(0);
        if (code >= 65 && code <= 90)
          return String.fromCharCode(0x24b6 + (code - 65)); // Circled A-Z
        if (code >= 97 && code <= 122)
          return String.fromCharCode(0x24d0 + (code - 97)); // Circled a-z
        if (code >= 49 && code <= 57)
          return String.fromCharCode(0x2460 + (code - 49)); // Circled 1-9
        if (ch === "0") return "⓪";
        return ch + "\u20DD"; // Combining Enclosing Circle for symbols/Lenny glyphs
      })
      .join("");
  }

  // Step 5: Overlays (Strikethrough, Slash, Runes)
  if (state.overlay === "strike") {
    result = Array.from(result)
      .map((ch) => (ch.trim() ? ch + "\u0336" : ch))
      .join("");
  } else if (state.overlay === "slash") {
    result = Array.from(result)
      .map((ch) => (ch.trim() ? ch + "\u0337" : ch))
      .join("");
  } else if (state.overlay === "rune") {
    result = `꧁༺ ${result} ༻꧂`;
  }

  // Step 6: Zalgo / Glitch Distortion
  if (state.zalgoIntensity > 0) {
    const intensity = state.zalgoIntensity;
    const maxMarks = Math.ceil((intensity / 100) * 14);
    result = Array.from(result)
      .map((ch) => {
        if (ch.trim() === "") return ch;
        let glitched = ch;
        const upCount = Math.floor(Math.random() * maxMarks);
        const midCount = Math.floor(Math.random() * Math.ceil(maxMarks / 2));
        const downCount = Math.floor(Math.random() * maxMarks);

        for (let i = 0; i < upCount; i++) {
          glitched += ZALGO_UP[Math.floor(Math.random() * ZALGO_UP.length)];
        }
        for (let i = 0; i < midCount; i++) {
          glitched += ZALGO_MID[Math.floor(Math.random() * ZALGO_MID.length)];
        }
        for (let i = 0; i < downCount; i++) {
          glitched += ZALGO_DOWN[Math.floor(Math.random() * ZALGO_DOWN.length)];
        }
        return glitched;
      })
      .join("");
  }

  return result;
}

/**
 * 3. UI RENDERING & INTERACTIVITY
 */
function initMoodFilters() {
  const moods = ["All", ...new Set(LENNY_DATABASE.map((item) => item.mood))];
  const container = document.getElementById("mood-filters");
  container.innerHTML = moods
    .map((mood) => {
      const isActive = state.selectedMood === mood;
      return `
                    <button 
                        onclick="setMoodFilter('${mood}')"
                        class="whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-medium transition border ${
                          isActive
                            ? "bg-violet-600 text-white border-violet-500 shadow-md shadow-violet-600/20"
                            : "bg-obsidian text-zinc-400 border-zinc-800 hover:border-zinc-700 hover:text-zinc-200"
                        }">
                        ${mood}
                    </button>
                `;
    })
    .join("");
}

function setMoodFilter(mood) {
  state.selectedMood = mood;
  initMoodFilters();
  renderLennyGrid();
}

function renderLennyGrid() {
  const grid = document.getElementById("lenny-grid");
  const badge = document.getElementById("face-count-badge");
  const q = state.searchQuery.toLowerCase().trim();

  const filtered = LENNY_DATABASE.filter((item) => {
    const matchesMood =
      state.selectedMood === "All" || item.mood === state.selectedMood;
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.mood.toLowerCase().includes(q) ||
      item.tags.toLowerCase().includes(q) ||
      item.face.includes(q);
    return matchesMood && matchesSearch;
  });

  badge.textContent = filtered.length;

  if (filtered.length === 0) {
    grid.innerHTML = `
                    <div class="col-span-full py-12 text-center text-zinc-500">
                        <p class="text-2xl mb-2">( ͡° ʖ̯ ͡°)</p>
                        <p class="text-sm">No Lenny faces matched your filter.</p>
                    </div>
                `;
    return;
  }

  grid.innerHTML = filtered
    .map((item) => {
      const isSelected = state.rawFace === item.face;
      return `
                    <button 
                        onclick="selectLennyFace(${JSON.stringify(item.face).replace(/"/g, "&quot;")})"
                        class="group text-left p-3.5 rounded-xl border transition-all duration-150 flex flex-col justify-between gap-2 ${
                          isSelected
                            ? "bg-violet-950/30 border-violet-500 shadow-lg shadow-violet-600/10"
                            : "bg-obsidian/90 border-zinc-800/90 hover:border-zinc-700 hover:bg-zinc-900/80"
                        }">
                        <div class="text-base sm:text-lg text-zinc-100 group-hover:text-white font-medium truncate w-full py-1">
                            ${escapeHtml(item.face)}
                        </div>
                        <div class="flex items-center justify-between w-full">
                            <span class="text-[11px] font-medium text-zinc-400 group-hover:text-zinc-300 truncate">
                                ${escapeHtml(item.name)}
                            </span>
                            <span class="text-[10px] px-1.5 py-0.5 rounded bg-zinc-800/80 text-zinc-500 shrink-0">
                                ${item.mood.split(" ")[0]}
                            </span>
                        </div>
                    </button>
                `;
    })
    .join("");
}

function selectLennyFace(face) {
  state.rawFace = face;
  document.getElementById("custom-face-input").value = face;
  renderLennyGrid();
  renderOutput();
}

function selectRandomLenny() {
  const randomItem =
    LENNY_DATABASE[Math.floor(Math.random() * LENNY_DATABASE.length)];
  selectLennyFace(randomItem.face);
  showToast(`Loaded: ${randomItem.name}`);
}

function renderOutput() {
  const transformed = transformText(state.rawFace);
  const display = document.getElementById("output-display");
  const counter = document.getElementById("char-counter");

  display.textContent = transformed || "( ͡° ͜ʖ ͡°)";
  counter.textContent = `${transformed.length} chars`;
}

function randomizeCurse() {
  // Pick random face
  const randomItem =
    LENNY_DATABASE[Math.floor(Math.random() * LENNY_DATABASE.length)];
  state.rawFace = randomItem.face;
  document.getElementById("custom-face-input").value = randomItem.face;

  // Randomize Zalgo (between 15% and 75%)
  state.zalgoIntensity = Math.floor(Math.random() * 65) + 10;
  document.getElementById("zalgo-slider").value = state.zalgoIntensity;
  document.getElementById("zalgo-value").textContent =
    `${state.zalgoIntensity}%`;

  // Randomize toggles
  state.flip = Math.random() > 0.65;
  state.mirror = Math.random() > 0.65;
  state.vaporwave = Math.random() > 0.7;
  state.bubble = Math.random() > 0.75;

  document.getElementById("toggle-flip").checked = state.flip;
  document.getElementById("toggle-mirror").checked = state.mirror;
  document.getElementById("toggle-vaporwave").checked = state.vaporwave;
  document.getElementById("toggle-bubble").checked = state.bubble;

  // Randomize overlay
  const overlays = ["none", "strike", "slash", "rune"];
  const chosenOverlay = overlays[Math.floor(Math.random() * overlays.length)];
  setOverlay(chosenOverlay);

  renderLennyGrid();
  renderOutput();
  showToast("⚡ Unleashed randomized Unicode curse!");
}

function resetTransforms() {
  state.zalgoIntensity = 0;
  state.flip = false;
  state.mirror = false;
  state.vaporwave = false;
  state.bubble = false;
  state.overlay = "none";

  document.getElementById("zalgo-slider").value = 0;
  document.getElementById("zalgo-value").textContent = "0%";
  document.getElementById("toggle-flip").checked = false;
  document.getElementById("toggle-mirror").checked = false;
  document.getElementById("toggle-vaporwave").checked = false;
  document.getElementById("toggle-bubble").checked = false;
  setOverlay("none");

  renderOutput();
  showToast("Reset all transformations");
}

function setOverlay(type) {
  state.overlay = type;
  document.querySelectorAll(".overlay-btn").forEach((btn) => {
    if (btn.dataset.overlay === type) {
      btn.className =
        "overlay-btn active py-1.5 px-2 rounded-lg text-xs font-medium border border-violet-500 bg-violet-500/20 text-violet-200 transition";
    } else {
      btn.className =
        "overlay-btn py-1.5 px-2 rounded-lg text-xs font-medium border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200 transition";
    }
  });
  renderOutput();
}

/**
 * 4. OUTPUT ACTIONS: COPY & DOWNLOAD
 */
function copyOutput() {
  const textToCopy = document.getElementById("output-display").textContent;
  const helper = document.getElementById("clipboard-helper");
  helper.value = textToCopy;
  helper.select();
  helper.setSelectionRange(0, 99999);

  try {
    document.execCommand("copy");
    showToast("Copied cursed Lenny to clipboard!");
  } catch (err) {
    showToast("Failed to copy text", true);
  }
}

function downloadTxt() {
  const textContent = document.getElementById("output-display").textContent;
  const blob = new Blob([textContent], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `cursed-lenny-${Date.now()}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Downloaded cursed-lenny.txt");
}

function showToast(message, isError = false) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `px-4 py-2.5 rounded-xl text-xs font-semibold shadow-2xl border flex items-center gap-2 transform transition-all duration-300 translate-y-2 opacity-0 ${
    isError
      ? "bg-red-950/90 border-red-700 text-red-200"
      : "bg-zinc-900/95 border-violet-500/50 text-zinc-100"
  }`;
  toast.innerHTML = `<span>${isError ? "⚠️" : "✨"}</span><span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.remove("translate-y-2", "opacity-0");
  });

  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-2");
    setTimeout(() => toast.remove(), 300);
  }, 2400);
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/**
 * EVENT LISTENERS & INITIALIZATION
 */
window.addEventListener("DOMContentLoaded", () => {
  initMoodFilters();
  renderLennyGrid();
  renderOutput();

  // Search listener
  document.getElementById("search-input").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderLennyGrid();
  });

  // Custom face input listener
  document
    .getElementById("custom-face-input")
    .addEventListener("input", (e) => {
      state.rawFace = e.target.value;
      renderLennyGrid();
      renderOutput();
    });

  // Zalgo slider listener
  document.getElementById("zalgo-slider").addEventListener("input", (e) => {
    state.zalgoIntensity = parseInt(e.target.value, 10);
    document.getElementById("zalgo-value").textContent =
      `${state.zalgoIntensity}%`;
    renderOutput();
  });

  // Checkboxes
  document.getElementById("toggle-flip").addEventListener("change", (e) => {
    state.flip = e.target.checked;
    renderOutput();
  });
  document.getElementById("toggle-mirror").addEventListener("change", (e) => {
    state.mirror = e.target.checked;
    renderOutput();
  });
  document
    .getElementById("toggle-vaporwave")
    .addEventListener("change", (e) => {
      state.vaporwave = e.target.checked;
      renderOutput();
    });
  document.getElementById("toggle-bubble").addEventListener("change", (e) => {
    state.bubble = e.target.checked;
    renderOutput();
  });

  // Overlay buttons
  document.querySelectorAll(".overlay-btn").forEach((btn) => {
    btn.addEventListener("click", () => setOverlay(btn.dataset.overlay));
  });
});
