const LEVELS = ["easy", "medium", "hard"];
const QUESTIONS_PER_LEVEL = 5;
const TIMER_SECONDS = 15;

// Local fallback pool (used if opened without Node server)
const FALLBACK_POOL = {
  easy: [
    { id: 1, question: "Which HTML tag links an external JS file?", options: ["<js>", "<script>", "<link>", "<code>"], correctIndex: 1, explanation: "<script> embeds or references JS." },
    { id: 2, question: "Which HTML tag creates the largest heading?", options: ["<h1>", "<head>", "<h6>", "<title>"], correctIndex: 0, explanation: "<h1> is the primary top-level heading." },
    { id: 3, question: "Which CSS property changes text color?", options: ["font-color", "color", "text-fill", "ink"], correctIndex: 1, explanation: "The CSS 'color' property sets text color." },
    { id: 4, question: "Which JS keyword creates a constant?", options: ["var", "let", "const", "fixed"], correctIndex: 2, explanation: "'const' cannot be reassigned." },
    { id: 5, question: "Which HTML tag creates a hyperlink?", options: ["<a>", "<href>", "<url>", "<nav>"], correctIndex: 0, explanation: "<a> defines a hyperlink." }
  ],
  medium: [
    { id: 16, question: "What does Array.prototype.map() return?", options: ["Undefined", "A new transformed array", "A boolean", "A single sum"], correctIndex: 1, explanation: "map() returns a new array of equal length." },
    { id: 17, question: "Which HTTP status code means Not Found?", options: ["200", "302", "404", "500"], correctIndex: 2, explanation: "404 indicates the resource does not exist." },
    { id: 18, question: "In Flexbox, which property aligns along the main axis?", options: ["justify-content", "align-items", "gap", "order"], correctIndex: 0, explanation: "justify-content controls main-axis alignment." },
    { id: 19, question: "Which method converts a JSON string to a JS object?", options: ["JSON.stringify()", "JSON.parse()", "JSON.read()", "JSON.obj()"], correctIndex: 1, explanation: "JSON.parse() parses a JSON string into an object." },
    { id: 20, question: "What does `typeof []` return in JS?", options: ['"array"', '"object"', '"list"', '"null"'], correctIndex: 1, explanation: "Arrays have typeof 'object' in JS." }
  ],
  hard: [
    { id: 31, question: "Which runs first after synchronous code in the JS Event Loop?", options: ["setTimeout", "Microtasks (Promises)", "setInterval", "I/O"], correctIndex: 1, explanation: "Microtasks drain immediately after the call stack empties." },
    { id: 32, question: "What is a closure in JavaScript?", options: ["A function with its lexical scope", "An infinite loop", "A CSS rule", "A class destructor"], correctIndex: 0, explanation: "Closures preserve access to outer scope variables." },
    { id: 33, question: "Which Express middleware parses JSON bodies?", options: ["express.static()", "express.json()", "express.text()", "express.url()"], correctIndex: 1, explanation: "express.json() parses JSON payloads into req.body." },
    { id: 34, question: "When does Promise.all() reject?", options: ["When all reject", "When any single promise rejects", "Never", "After 5 seconds"], correctIndex: 1, explanation: "Promise.all() rejects immediately on the first rejection." },
    { id: 35, question: "What does CORS stand for?", options: ["Cross-Origin Resource Sharing", "Core Object Request System", "Client Origin Route Service", "Cached Output Store"], correctIndex: 0, explanation: "CORS manages cross-origin HTTP requests." }
  ]
};

// Game State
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
let usingBackend = false;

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

// Simple Retro Sound Effects via Web Audio API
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
  } catch {
    // Ignore audio context restriction errors
  }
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

// Fetch random questions for current level
async function fetchLevelQuestions(level) {
  const excludeParam = seenIds[level].join(",");
  try {
    const res = await fetch(
      `/api/questions?level=${level}&count=${QUESTIONS_PER_LEVEL}&exclude=${excludeParam}`
    );
    if (!res.ok) throw new Error("API unavailable");
    const data = await res.json();
    usingBackend = true;
    // Track seen IDs; reset cycle after seeing all 15
    data.forEach((q) => {
      if (!seenIds[level].includes(q.id)) seenIds[level].push(q.id);
    });
    if (seenIds[level].length >= 15) seenIds[level] = [];
    return data;
  } catch {
    usingBackend = false;
    // Shuffle fallback
    return [...FALLBACK_POOL[level]].sort(() => Math.random() - 0.5);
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

async function startNewGame() {
  currentLevelIdx = 0;
  totalScore = 0;
  totalXP = 0;
  streak = 0;
  updateHUD();
  winnerModal.classList.add("hidden");
  levelModal.classList.add("hidden");
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  await startLevel();
}

async function startLevel() {
  const levelName = LEVELS[currentLevelIdx];
  questionIdx = 0;
  levelScore = 0;
  updateStepper();

  levelBadge.className = `level-pill ${levelName}`;
  levelBadge.textContent = `LEVEL ${currentLevelIdx + 1} • ${levelName.toUpperCase()}`;
  scoreLive.textContent = `0 / ${QUESTIONS_PER_LEVEL}`;

  questionText.textContent = "Generating fresh random questions...";
  optionsContainer.innerHTML = "";
  levelQuestions = await fetchLevelQuestions(levelName);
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
    const baseXP = (currentLevelIdx + 1) * 100; // Easy: 100, Med: 200, Hard: 300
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

  const stars = levelScore >= 5 ? "⭐⭐⭐" : levelScore >= 3 ? "⭐⭐" : "⭐";
  lvlStars.textContent = stars;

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

async function handleSaveScore(e) {
  e.preventDefault();
  const name = playerNameInput.value.trim();
  if (!name) return;

  const maxTotal = LEVELS.length * QUESTIONS_PER_LEVEL;
  const accuracy = Math.round((totalScore / maxTotal) * 100);
  const payload = { name, score: totalScore, total: maxTotal, accuracy, xp: totalXP };

  if (usingBackend) {
    await fetch("/api/scores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } else {
    const saved = JSON.parse(localStorage.getItem("devquest_scores") || "[]");
    saved.push(payload);
    saved.sort((a, b) => b.xp - a.xp || b.score - a.score);
    localStorage.setItem("devquest_scores", JSON.stringify(saved));
  }

  saveScoreForm.classList.add("hidden");
  loadLeaderboard();
}

async function loadLeaderboard() {
  let scores = [];
  try {
    const res = await fetch("/api/scores");
    if (!res.ok) throw new Error();
    scores = await res.json();
    usingBackend = true;
  } catch {
    scores = JSON.parse(localStorage.getItem("devquest_scores") || "[]");
  }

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

// Lightweight Confetti Animation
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

nextLevelBtn.addEventListener("click", async () => {
  levelModal.classList.add("hidden");
  currentLevelIdx++;
  await startLevel();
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