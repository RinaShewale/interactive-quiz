const LEVELS = ["easy", "medium", "hard"];
const QUESTIONS_PER_LEVEL = 5;
const TIMER_SECONDS = 15;

// 45 Categorized Questions (15 Easy, 15 Medium, 15 Hard)
const QUESTIONS = {
  easy: [
    { id: 1, question: "Which HTML tag is used to link an external JavaScript file?", options: ["<javascript>", "<script>", "<js>", "<link>"], correctIndex: 1, explanation: "The <script src='...'></script> tag embeds or loads JavaScript." },
    { id: 2, question: "Which HTML tag creates the largest main heading?", options: ["<h1>", "<heading>", "<h6>", "<head>"], correctIndex: 0, explanation: "<h1> represents the highest-level heading in HTML." },
    { id: 3, question: "Which CSS property changes the text color of an element?", options: ["font-color", "text-color", "color", "foreground"], correctIndex: 2, explanation: "The 'color' property sets the foreground text color." },
    { id: 4, question: "Which CSS property controls the space inside an element's border?", options: ["margin", "spacing", "padding", "gap"], correctIndex: 2, explanation: "Padding adds space inside the border, around the content." },
    { id: 5, question: "Which HTML attribute specifies the URL of an image?", options: ["href", "src", "link", "url"], correctIndex: 1, explanation: "The 'src' attribute tells the <img> tag where to fetch the image." },
    { id: 6, question: "Which JavaScript keyword declares a variable that cannot be reassigned?", options: ["const", "let", "var", "static"], correctIndex: 0, explanation: "'const' creates a block-scoped constant binding." },
    { id: 7, question: "What is the standard file extension for Cascading Style Sheets?", options: [".html", ".js", ".css", ".style"], correctIndex: 2, explanation: "Stylesheets use the .css file extension." },
    { id: 8, question: "Which HTML tag creates a clickable hyperlink?", options: ["<a>", "<link>", "<href>", "<url>"], correctIndex: 0, explanation: "The anchor tag <a> with an href attribute creates links." },
    { id: 9, question: "Which JavaScript operator checks both value AND type equality?", options: ["=", "==", "===", "!="], correctIndex: 2, explanation: "=== is the strict equality operator." },
    { id: 10, question: "Which CSS property makes text bold?", options: ["font-style", "font-weight", "text-bold", "font-size"], correctIndex: 1, explanation: "font-weight: bold (or 700) makes text thicker." },
    { id: 11, question: "Which HTML tag creates an unordered (bulleted) list?", options: ["<ol>", "<dl>", "<list>", "<ul>"], correctIndex: 3, explanation: "<ul> stands for Unordered List." },
    { id: 12, question: "Which JavaScript method prints messages to the developer console?", options: ["console.log()", "print()", "echo()", "alert.log()"], correctIndex: 0, explanation: "console.log() outputs debugging messages to the console." },
    { id: 13, question: "Which CSS property rounds the corners of a box?", options: ["corner-radius", "border-radius", "box-round", "border-curve"], correctIndex: 1, explanation: "border-radius curves the corners of an element." },
    { id: 14, question: "What does DOM stand for in web development?", options: ["Data Object Mode", "Document Order Map", "Document Object Model", "Display Object Model"], correctIndex: 2, explanation: "The DOM is the tree representation of an HTML document." },
    { id: 15, question: "Which HTML tag inserts a single line break?", options: ["<lb>", "<br>", "<break>", "<hr>"], correctIndex: 1, explanation: "<br> produces a line break in text." }
  ],
  medium: [
    { id: 16, question: "What does `Array.prototype.map()` return in JavaScript?", options: ["A single accumulated value", "A new array with transformed elements", "The first matching element", "Undefined"], correctIndex: 1, explanation: "map() returns a new array populated with transformed elements." },
    { id: 17, question: "Which HTTP method is typically used to send new data to a server?", options: ["GET", "POST", "HEAD", "OPTIONS"], correctIndex: 1, explanation: "POST submits data to create or process a resource." },
    { id: 18, question: "Which DOM method selects the FIRST element matching a CSS selector?", options: ["document.getElementById()", "document.querySelectorAll()", "document.querySelector()", "document.getElementsByClassName()"], correctIndex: 2, explanation: "querySelector() returns only the first matching element." },
    { id: 19, question: "In CSS Flexbox, which property aligns items along the main axis?", options: ["justify-content", "align-items", "flex-wrap", "place-self"], correctIndex: 0, explanation: "justify-content controls alignment along the main flex axis." },
    { id: 20, question: "What does `JSON.parse()` do?", options: ["Converts a JS object to a string", "Converts a JSON string into a JS object", "Fetches JSON from a URL", "Validates CSS syntax"], correctIndex: 1, explanation: "JSON.parse() parses a JSON string into a JavaScript object." },
    { id: 21, question: "Which event fires when an HTML form is submitted?", options: ["click", "change", "submit", "send"], correctIndex: 2, explanation: "The 'submit' event fires on the <form> element itself." },
    { id: 22, question: "An element with `position: fixed` is positioned relative to what?", options: ["Its parent element", "The body tag", "The nearest flex container", "The browser viewport"], correctIndex: 3, explanation: "Fixed elements stay anchored relative to the viewport." },
    { id: 23, question: "Which array method returns a new array containing only elements that pass a test?", options: ["filter()", "reduce()", "forEach()", "slice()"], correctIndex: 0, explanation: "filter() keeps elements for which the callback returns true." },
    { id: 24, question: "Which HTTP status code means 'Not Found'?", options: ["200", "301", "404", "500"], correctIndex: 2, explanation: "404 indicates the requested resource could not be found." },
    { id: 25, question: "In JavaScript, what does `typeof []` evaluate to?", options: ['"array"', '"object"', '"list"', '"undefined"'], correctIndex: 1, explanation: "Arrays are specialized objects in JS, so typeof [] is 'object'." },
    { id: 26, question: "`localStorage.setItem()` stores values in the browser as what type?", options: ["Strings", "Binary blobs", "Live JS functions", "DOM nodes"], correctIndex: 0, explanation: "Web Storage stores data as strings." },
    { id: 27, question: "The CSS unit `rem` is relative to what?", options: ["Parent element font-size", "Viewport width", "Root (html) element font-size", "Device pixel ratio"], correctIndex: 2, explanation: "'rem' stands for Root EM, relative to the <html> font size." },
    { id: 28, question: "What does `event.preventDefault()` do?", options: ["Deletes the DOM element", "Stops the browser's default action for the event", "Clears all event listeners", "Refreshes the page"], correctIndex: 1, explanation: "For example, it stops a form submission from reloading the page." },
    { id: 29, question: "Which array method adds one or more elements to the END of an array?", options: ["push()", "unshift()", "pop()", "shift()"], correctIndex: 0, explanation: "push() appends to the end, whereas unshift() adds to the start." },
    { id: 30, question: "Which array method combines all elements into a single value?", options: ["map()", "filter()", "reduce()", "find()"], correctIndex: 2, explanation: "reduce() executes a reducer function to output a single value." }
  ],
  hard: [
    { id: 31, question: "In the JS Event Loop, which queue runs right after the synchronous call stack clears?", options: ["Macrotasks (setTimeout)", "Microtasks (Promise.then)", "requestAnimationFrame", "I/O callbacks"], correctIndex: 1, explanation: "Microtasks always drain before the next macrotask." },
    { id: 32, question: "What is a closure in JavaScript?", options: ["A function bundled with its lexical scope", "A loop that never terminates", "A private CSS selector", "A method that closes the browser tab"], correctIndex: 0, explanation: "Closures allow an inner function to remember variables from its outer scope." },
    { id: 33, question: "What does HTTP status code `201` specifically mean?", options: ["OK", "Accepted", "Created", "No Content"], correctIndex: 2, explanation: "201 Created means the request succeeded and a new resource was created." },
    { id: 34, question: "What does `grid-template-columns: repeat(3, 1fr)` create in CSS Grid?", options: ["3 fixed 1px columns", "3 equal-width flexible columns", "1 column repeated 3 rows", "3 auto-hidden columns"], correctIndex: 1, explanation: "1fr distributes available free space equally across the 3 columns." },
    { id: 35, question: "What does `Object.freeze(obj)` do in JavaScript?", options: ["Deletes all object properties", "Deep-clones the object", "Prevents adding, removing, or modifying top-level properties", "Converts keys to symbols"], correctIndex: 2, explanation: "Object.freeze() makes an object shallowly immutable." },
    { id: 36, question: "What is the average time complexity of accessing a JS object property by key?", options: ["O(1)", "O(n log n)", "O(n^2)", "O(2^n)"], correctIndex: 0, explanation: "JS engines use hash tables / hidden classes for O(1) lookup." },
    { id: 37, question: "Which Web API allows cancelling an ongoing `fetch()` request?", options: ["AbortController", "CancelToken", "StopSignal", "FetchBreaker"], correctIndex: 0, explanation: "AbortController provides a signal to abort fetch requests." },
    { id: 38, question: "When does `Promise.all([p1, p2, p3])` reject?", options: ["Only after all promises finish", "Only if all promises reject", "As soon as any single promise rejects", "When the first promise resolves"], correctIndex: 2, explanation: "Promise.all is fail-fast: one rejection immediately rejects it." },
    { id: 39, question: "What does `event.stopPropagation()` do?", options: ["Prevents the event from bubbling/capturing to parent elements", "Stops CSS animations", "Prevents page reload", "Cancels fetch requests"], correctIndex: 0, explanation: "It stops further propagation of the event through the DOM tree." },
    { id: 40, question: "In REST APIs, which HTTP method is idempotent and replaces an entire resource?", options: ["POST", "PUT", "PATCH", "CONNECT"], correctIndex: 1, explanation: "PUT replaces the target resource completely and is idempotent." },
    { id: 41, question: "What is the correct CSS specificity order from lowest to highest?", options: ["ID < Class < Element < Inline", "Class < Element < Inline < ID", "Element < Class < ID < Inline", "Inline < ID < Class < Element"], correctIndex: 2, explanation: "Inline styles > IDs > Classes/Attributes > Element tags." },
    { id: 42, question: "In JavaScript, keys in a `WeakMap` must be:", options: ["Strings only", "Objects (or non-registered Symbols)", "Numbers only", "Booleans"], correctIndex: 1, explanation: "WeakMap keys must be garbage-collectable references." },
    { id: 43, question: "What does `CORS` stand for?", options: ["Cross-Origin Resource Sharing", "Core Object Request System", "Client Output Rendering Service", "Cached Origin Route Storage"], correctIndex: 0, explanation: "CORS controls which origins can access resources from a server." },
    { id: 44, question: "What is Event Delegation in JavaScript?", options: ["Attaching one listener to a parent to handle child events", "Removing all event listeners on unload", "Delaying click events with setTimeout", "Creating custom HTML tags"], correctIndex: 0, explanation: "Event delegation leverages bubbling to handle many child events efficiently." },
    { id: 45, question: "Debouncing a function ensures that it executes:", options: ["Every single millisecond", "Only after a pause of N ms since the last call", "Before the DOM loads", "Exactly once per page session"], correctIndex: 1, explanation: "Debouncing delays execution until user activity settles." }
  ]
};

// State
let currentLevelIdx = 0;
let levelQuestions = [];
let questionIdx = 0;
let levelScore = 0;
let totalScore = 0;
let totalXP = 0;
let streak = 0;
let answered = false;
let soundEnabled = true;
let timerInterval = null;
let timeLeft = TIMER_SECONDS;
let seenIds = { easy: [], medium: [], hard: [] };

// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const soundToggle = document.getElementById("sound-toggle");
const hudXP = document.getElementById("hud-xp");
const hudStreak = document.getElementById("hud-streak");
const levelBadge = document.getElementById("level-badge");
const questionCounter = document.getElementById("question-counter");
const progressFill = document.getElementById("progress-fill");
const timerText = document.getElementById("timer-text");
const timerFill = document.getElementById("timer-fill");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackBox = document.getElementById("feedback-box");
const feedbackMsg = document.getElementById("feedback-msg");
const scoreLive = document.getElementById("score-live");
const leaderboardList = document.getElementById("leaderboard-list");

// Modals
const levelModal = document.getElementById("level-modal");
const lvlModalTitle = document.getElementById("lvl-modal-title");
const lvlStars = document.getElementById("lvl-stars");
const lvlModalScore = document.getElementById("lvl-modal-score");
const lvlModalXP = document.getElementById("lvl-modal-xp");
const nextLevelBtn = document.getElementById("next-level-btn");

const winnerModal = document.getElementById("winner-modal");
const winnerRank = document.getElementById("winner-rank");
const finalScore = document.getElementById("final-score");
const finalAccuracy = document.getElementById("final-accuracy");
const finalXP = document.getElementById("final-xp");
const saveScoreForm = document.getElementById("save-score-form");
const playerNameInput = document.getElementById("player-name");
const tryAgainBtn = document.getElementById("try-again-btn");
const homeBtn = document.getElementById("home-btn");

// Helpers
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function randomizeOptions(q) {
  const indexed = q.options.map((text, idx) => ({
    text,
    isCorrect: idx === q.correctIndex
  }));
  const shuffled = shuffleArray(indexed);
  return {
    id: q.id,
    question: q.question,
    options: shuffled.map((item) => item.text),
    correctIndex: shuffled.findIndex((item) => item.isCorrect),
    explanation: q.explanation
  };
}

function getRandomLevelQuestions(level) {
  const pool = QUESTIONS[level];
  const excludeSet = new Set(seenIds[level]);
  const unseen = pool.filter((q) => !excludeSet.has(q.id));

  let picked = [];
  if (unseen.length >= QUESTIONS_PER_LEVEL) {
    picked = shuffleArray(unseen).slice(0, QUESTIONS_PER_LEVEL);
  } else {
    const seen = shuffleArray(pool.filter((q) => excludeSet.has(q.id)));
    picked = [...shuffleArray(unseen), ...seen].slice(0, QUESTIONS_PER_LEVEL);
  }

  picked.forEach((q) => {
    if (!seenIds[level].includes(q.id)) seenIds[level].push(q.id);
  });
  if (seenIds[level].length >= pool.length) {
    seenIds[level] = [];
  }

  return picked.map(randomizeOptions);
}

// Retro Sound Effects
function playTone(freq, duration, type = "sine") {
  if (!soundEnabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {}
}

function playSfx(kind) {
  if (kind === "correct") {
    playTone(523.25, 0.12, "triangle");
    setTimeout(() => playTone(659.25, 0.18, "triangle"), 90);
  } else if (kind === "wrong") {
    playTone(220, 0.22, "sawtooth");
  } else if (kind === "levelUp") {
    [440, 554, 659].forEach((f, i) => setTimeout(() => playTone(f, 0.18, "triangle"), i * 100));
  } else if (kind === "winner") {
    [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => playTone(f, 0.25, "triangle"), i * 120));
  }
}

function updateStepper() {
  document.querySelectorAll(".step").forEach((el, idx) => {
    el.classList.remove("active", "done");
    if (idx < currentLevelIdx) el.classList.add("done");
    else if (idx === currentLevelIdx) el.classList.add("active");
  });
}

function updateHUD() {
  hudXP.textContent = totalXP;
  hudStreak.textContent = streak;
}

function startNewGame() {
  currentLevelIdx = 0;
  totalScore = 0;
  totalXP = 0;
  streak = 0;
  updateHUD();
  winnerModal.classList.add("hidden");
  levelModal.classList.add("hidden");
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  startLevel();
}

function startLevel() {
  const levelName = LEVELS[currentLevelIdx];
  questionIdx = 0;
  levelScore = 0;
  updateStepper();

  levelBadge.className = `level-pill ${levelName}`;
  levelBadge.textContent = `LEVEL ${currentLevelIdx + 1} • ${levelName.toUpperCase()}`;
  scoreLive.textContent = `0 / ${QUESTIONS_PER_LEVEL}`;

  levelQuestions = getRandomLevelQuestions(levelName);
  renderQuestion();
}

function startTimer() {
  clearInterval(timerInterval);
  timeLeft = TIMER_SECONDS;
  timerText.textContent = `${timeLeft}s`;
  timerFill.style.width = "100%";
  timerFill.style.background = "#22d3ee";

  timerInterval = setInterval(() => {
    timeLeft--;
    timerText.textContent = timeLeft > 0 ? `${timeLeft}s` : "0s (No bonus)";
    const pct = Math.max((timeLeft / TIMER_SECONDS) * 100, 0);
    timerFill.style.width = `${pct}%`;
    if (timeLeft <= 5) timerFill.style.background = "#f59e0b";
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timerFill.style.background = "#ef4444";
    }
  }, 1000);
}

function renderQuestion() {
  answered = false;
  nextBtn.disabled = true;
  feedbackBox.classList.add("hidden");

  const q = levelQuestions[questionIdx];
  questionCounter.textContent = `Question ${questionIdx + 1} / ${levelQuestions.length}`;
  progressFill.style.width = `${((questionIdx + 1) / levelQuestions.length) * 100}%`;
  questionText.textContent = q.question;

  const keys = ["A", "B", "C", "D"];
  optionsContainer.innerHTML = "";
  q.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerHTML = `
      <span class="option-key">${keys[idx]}</span>
      <span>${escapeHtml(optText)}</span>
    `;
    btn.addEventListener("click", () => handleAnswer(idx, btn));
    optionsContainer.appendChild(btn);
  });

  const isLastOfLevel = questionIdx === levelQuestions.length - 1;
  const isFinalLevel = currentLevelIdx === LEVELS.length - 1;
  nextBtn.textContent = isLastOfLevel
    ? isFinalLevel
      ? "Claim Victory 🏆"
      : "Complete Level →"
    : "Next →";

  startTimer();
}

function handleAnswer(selectedIdx, selectedBtn) {
  if (answered) return;
  answered = true;
  clearInterval(timerInterval);

  const q = levelQuestions[questionIdx];
  const isCorrect = selectedIdx === q.correctIndex;
  const allBtns = optionsContainer.querySelectorAll(".option-btn");

  allBtns.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correctIndex) btn.classList.add("correct");
  });

  let gainedXP = 0;
  if (isCorrect) {
    levelScore++;
    totalScore++;
    streak++;
    const baseXP = (currentLevelIdx + 1) * 100;
    const speedBonus = timeLeft > 0 ? timeLeft * 5 : 0;
    const streakBonus = streak >= 2 ? streak * 15 : 0;
    gainedXP = baseXP + speedBonus + streakBonus;
    totalXP += gainedXP;
    playSfx("correct");
  } else {
    selectedBtn.classList.add("wrong");
    streak = 0;
    playSfx("wrong");
  }

  updateHUD();
  scoreLive.textContent = `${levelScore} / ${levelQuestions.length}`;
  feedbackMsg.textContent = isCorrect
    ? `✅ Correct! +${gainedXP} XP — ${q.explanation}`
    : `❌ Incorrect. ${q.explanation}`;
  feedbackBox.classList.remove("hidden");
  nextBtn.disabled = false;
}

function handleNext() {
  if (questionIdx < levelQuestions.length - 1) {
    questionIdx++;
    renderQuestion();
  } else if (currentLevelIdx < LEVELS.length - 1) {
    showLevelCompleteModal();
  } else {
    showWinnerModal();
  }
}

function showLevelCompleteModal() {
  playSfx("levelUp");
  const currentName = LEVELS[currentLevelIdx];
  const nextName = LEVELS[currentLevelIdx + 1];

  lvlModalTitle.textContent = `${capitalize(currentName)} Level Complete!`;
  lvlModalScore.textContent = `${levelScore} / ${levelQuestions.length}`;
  lvlModalXP.textContent = totalXP;

  lvlStars.textContent = levelScore >= 5 ? "⭐⭐⭐" : levelScore >= 3 ? "⭐⭐" : "⭐";
  nextLevelBtn.textContent = `Start Level ${currentLevelIdx + 2}: ${capitalize(nextName)} ⚔️`;
  levelModal.classList.remove("hidden");
}

function showWinnerModal() {
  playSfx("winner");
  launchConfetti();

  const maxTotal = LEVELS.length * QUESTIONS_PER_LEVEL;
  const accuracy = Math.round((totalScore / maxTotal) * 100);

  finalScore.textContent = `${totalScore} / ${maxTotal}`;
  finalAccuracy.textContent = `${accuracy}%`;
  finalXP.textContent = totalXP;

  let rank = "Code Challenger";
  if (accuracy >= 90) rank = "👑 Legendary Grandmaster";
  else if (accuracy >= 70) rank = "⚡ Senior Cyber Architect";
  else if (accuracy >= 50) rank = "🛡️ Full-Stack Warrior";
  winnerRank.textContent = `Rank: ${rank}`;

  saveScoreForm.classList.remove("hidden");
  playerNameInput.value = "";
  winnerModal.classList.remove("hidden");
}

function handleSaveScore(e) {
  e.preventDefault();
  const name = playerNameInput.value.trim();
  if (!name) return;

  const maxTotal = LEVELS.length * QUESTIONS_PER_LEVEL;
  const accuracy = Math.round((totalScore / maxTotal) * 100);
  const payload = { name, score: totalScore, total: maxTotal, accuracy, xp: totalXP };

  const saved = JSON.parse(localStorage.getItem("devquest_scores") || "[]");
  saved.push(payload);
  saved.sort((a, b) => b.xp - a.xp || b.score - a.score);
  localStorage.setItem("devquest_scores", JSON.stringify(saved));

  saveScoreForm.classList.add("hidden");
  loadLeaderboard();
}

function loadLeaderboard() {
  const scores = JSON.parse(localStorage.getItem("devquest_scores") || "[]");

  leaderboardList.innerHTML = "";
  if (scores.length === 0) {
    leaderboardList.innerHTML = `<li class="empty-msg">No champions yet. Be the first!</li>`;
    return;
  }

  scores.slice(0, 5).forEach((s, idx) => {
    const li = document.createElement("li");
    const medal = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${idx + 1}`;
    li.innerHTML = `
      <span>${medal} ${escapeHtml(s.name)}</span>
      <strong>${s.xp || 0} XP (${s.score}/${s.total})</strong>
    `;
    leaderboardList.appendChild(li);
  });
}

function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#22d3ee", "#6366f1", "#fde047", "#10b981", "#f43f5e"];
  const pieces = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height,
    w: Math.random() * 8 + 4,
    h: Math.random() * 6 + 4,
    vy: Math.random() * 3 + 2,
    vx: (Math.random() - 0.5) * 2,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.w, p.h);
    });
    frame++;
    if (frame < 190) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// Event Listeners
startBtn.addEventListener("click", startNewGame);
nextBtn.addEventListener("click", handleNext);

nextLevelBtn.addEventListener("click", () => {
  levelModal.classList.add("hidden");
  currentLevelIdx++;
  startLevel();
});

tryAgainBtn.addEventListener("click", startNewGame);

homeBtn.addEventListener("click", () => {
  winnerModal.classList.add("hidden");
  quizScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
  currentLevelIdx = 0;
  updateStepper();
  loadLeaderboard();
});

saveScoreForm.addEventListener("submit", handleSaveScore);

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundToggle.textContent = soundEnabled ? "🔊" : "🔇";
});

loadLeaderboard();