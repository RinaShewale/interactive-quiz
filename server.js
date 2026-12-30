const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const SCORES_FILE = path.join(__dirname, "scores.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const QUESTIONS = {
  easy: [
    {
      id: 1,
      question: "Which HTML tag is used to link an external JavaScript file?",
      options: ["<javascript>", "<script>", "<js>", "<link>"],
      correctIndex: 1,
      explanation: "The <script src='...'></script> tag embeds or loads JavaScript."
    },
    {
      id: 2,
      question: "Which HTML tag creates the largest main heading?",
      options: ["<h1>", "<heading>", "<h6>", "<head>"],
      correctIndex: 0,
      explanation: "<h1> represents the highest-level heading in HTML."
    },
    {
      id: 3,
      question: "Which CSS property changes the text color of an element?",
      options: ["font-color", "text-color", "color", "foreground"],
      correctIndex: 2,
      explanation: "The 'color' property sets the foreground text color."
    },
    {
      id: 4,
      question: "Which CSS property controls the space inside an element's border?",
      options: ["margin", "spacing", "padding", "gap"],
      correctIndex: 2,
      explanation: "Padding adds space inside the border, around the content."
    },
    {
      id: 5,
      question: "Which HTML attribute specifies the URL of an image?",
      options: ["href", "src", "link", "url"],
      correctIndex: 1,
      explanation: "The 'src' attribute tells the <img> tag where to fetch the image."
    },
    {
      id: 6,
      question: "Which JavaScript keyword declares a variable that cannot be reassigned?",
      options: ["const", "let", "var", "static"],
      correctIndex: 0,
      explanation: "'const' creates a block-scoped constant binding."
    },
    {
      id: 7,
      question: "What is the standard file extension for Cascading Style Sheets?",
      options: [".html", ".js", ".css", ".style"],
      correctIndex: 2,
      explanation: "Stylesheets use the .css file extension."
    },
    {
      id: 8,
      question: "Which HTML tag creates a clickable hyperlink?",
      options: ["<a>", "<link>", "<href>", "<url>"],
      correctIndex: 0,
      explanation: "The anchor tag <a> with an href attribute creates links."
    },
    {
      id: 9,
      question: "Which JavaScript operator checks both value AND type equality?",
      options: ["=", "==", "===", "!="],
      correctIndex: 2,
      explanation: "=== is the strict equality operator (no type coercion)."
    },
    {
      id: 10,
      question: "Which CSS property makes text bold?",
      options: ["font-style", "font-weight", "text-bold", "font-size"],
      correctIndex: 1,
      explanation: "font-weight: bold (or 700) makes text thicker."
    },
    {
      id: 11,
      question: "Which HTML tag creates an unordered (bulleted) list?",
      options: ["<ol>", "<dl>", "<list>", "<ul>"],
      correctIndex: 3,
      explanation: "<ul> stands for Unordered List."
    },
    {
      id: 12,
      question: "Which JavaScript method prints messages to the developer console?",
      options: ["console.log()", "print()", "echo()", "alert.log()"],
      correctIndex: 0,
      explanation: "console.log() outputs debugging messages to the console."
    },
    {
      id: 13,
      question: "Which CSS property rounds the corners of a box?",
      options: ["corner-radius", "border-radius", "box-round", "border-curve"],
      correctIndex: 1,
      explanation: "border-radius curves the corners of an element."
    },
    {
      id: 14,
      question: "What does DOM stand for in web development?",
      options: [
        "Data Object Mode",
        "Document Order Map",
        "Document Object Model",
        "Display Object Model"
      ],
      correctIndex: 2,
      explanation: "The DOM is the tree representation of an HTML document."
    },
    {
      id: 15,
      question: "Which HTML tag inserts a single line break?",
      options: ["<lb>", "<br>", "<break>", "<hr>"],
      correctIndex: 1,
      explanation: "<br> produces a line break in text."
    }
  ],
  medium: [
    {
      id: 16,
      question: "What does `Array.prototype.map()` return in JavaScript?",
      options: [
        "A single accumulated value",
        "A new array with transformed elements",
        "The first matching element",
        "Undefined"
      ],
      correctIndex: 1,
      explanation: "map() creates a new array populated with the results of calling a function on every element."
    },
    {
      id: 17,
      question: "Which HTTP method is typically used to send new data to a server?",
      options: ["GET", "POST", "HEAD", "OPTIONS"],
      correctIndex: 1,
      explanation: "POST submits data to create or process a resource on the server."
    },
    {
      id: 18,
      question: "Which DOM method selects the FIRST element matching a CSS selector?",
      options: [
        "document.getElementById()",
        "document.querySelectorAll()",
        "document.querySelector()",
        "document.getElementsByClassName()"
      ],
      correctIndex: 2,
      explanation: "querySelector() returns only the first matching element."
    },
    {
      id: 19,
      question: "In CSS Flexbox, which property aligns items along the main axis?",
      options: ["justify-content", "align-items", "flex-wrap", "place-self"],
      correctIndex: 0,
      explanation: "justify-content controls alignment along the main flex axis."
    },
    {
      id: 20,
      question: "What does `JSON.parse()` do?",
      options: [
        "Converts a JS object to a string",
        "Converts a JSON string into a JS object",
        "Fetches JSON from a URL",
        "Validates CSS syntax"
      ],
      correctIndex: 1,
      explanation: "JSON.parse() parses a JSON string and constructs the JavaScript value."
    },
    {
      id: 21,
      question: "Which event fires when an HTML form is submitted?",
      options: ["click", "change", "submit", "send"],
      correctIndex: 2,
      explanation: "The 'submit' event fires on the <form> element itself."
    },
    {
      id: 22,
      question: "An element with `position: fixed` is positioned relative to what?",
      options: [
        "Its parent element",
        "The body tag",
        "The nearest flex container",
        "The browser viewport"
      ],
      correctIndex: 3,
      explanation: "Fixed elements stay anchored relative to the viewport even when scrolling."
    },
    {
      id: 23,
      question: "Which array method returns a new array containing only elements that pass a test?",
      options: ["filter()", "reduce()", "forEach()", "slice()"],
      correctIndex: 0,
      explanation: "filter() keeps elements for which the callback returns true."
    },
    {
      id: 24,
      question: "Which HTTP status code means 'Not Found'?",
      options: ["200", "301", "404", "500"],
      correctIndex: 2,
      explanation: "404 indicates the server cannot find the requested resource."
    },
    {
      id: 25,
      question: "In JavaScript, what does `typeof []` evaluate to?",
      options: ['"array"', '"object"', '"list"', '"undefined"'],
      correctIndex: 1,
      explanation: "Arrays are specialized objects in JavaScript, so typeof [] is 'object'."
    },
    {
      id: 26,
      question: "`localStorage.setItem()` stores values in the browser as what type?",
      options: ["Strings", "Binary blobs", "Live JS functions", "DOM nodes"],
      correctIndex: 0,
      explanation: "Web Storage only stores strings—objects must be JSON.stringify()'d first."
    },
    {
      id: 27,
      question: "The CSS unit `rem` is relative to what?",
      options: [
        "Parent element font-size",
        "Viewport width",
        "Root (html) element font-size",
        "Device pixel ratio"
      ],
      correctIndex: 2,
      explanation: "'rem' stands for Root EM, relative to the <html> font size."
    },
    {
      id: 28,
      question: "What does `event.preventDefault()` do?",
      options: [
        "Deletes the DOM element",
        "Stops the browser's default action for the event",
        "Clears all event listeners",
        "Refreshes the page"
      ],
      correctIndex: 1,
      explanation: "For example, it stops a form submission from reloading the page."
    },
    {
      id: 29,
      question: "Which array method adds one or more elements to the END of an array?",
      options: ["push()", "unshift()", "pop()", "shift()"],
      correctIndex: 0,
      explanation: "push() appends to the end, whereas unshift() adds to the start."
    },
    {
      id: 30,
      question: "In Express.js, what does `req.params` contain?",
      options: [
        "Query string values (?a=1)",
        "Request JSON body",
        "Route parameters from the URL path",
        "HTTP headers"
      ],
      correctIndex: 2,
      explanation: "req.params holds named route segments like /users/:id."
    }
  ],
  hard: [
    {
      id: 31,
      question: "In the JS Event Loop, which queue runs right after the synchronous call stack clears?",
      options: [
        "Macrotasks (setTimeout)",
        "Microtasks (Promise.then)",
        "requestAnimationFrame",
        "I/O callbacks"
      ],
      correctIndex: 1,
      explanation: "Microtasks (Promises, queueMicrotask) always drain before the next macrotask."
    },
    {
      id: 32,
      question: "What is a closure in JavaScript?",
      options: [
        "A function bundled with its lexical scope",
        "A loop that never terminates",
        "A private CSS selector",
        "A method that closes the browser tab"
      ],
      correctIndex: 0,
      explanation: "Closures allow an inner function to remember variables from its outer scope."
    },
    {
      id: 33,
      question: "What does HTTP status code `201` specifically mean?",
      options: ["OK", "Accepted", "Created", "No Content"],
      correctIndex: 2,
      explanation: "201 Created means the request succeeded and a new resource was created."
    },
    {
      id: 34,
      question: "What does `grid-template-columns: repeat(3, 1fr)` create in CSS Grid?",
      options: [
        "3 fixed 1px columns",
        "3 equal-width flexible columns",
        "1 column repeated 3 rows",
        "3 auto-hidden columns"
      ],
      correctIndex: 1,
      explanation: "1fr distributes available free space equally across the 3 columns."
    },
    {
      id: 35,
      question: "What does `Object.freeze(obj)` do in JavaScript?",
      options: [
        "Deletes all object properties",
        "Deep-clones the object",
        "Prevents adding, removing, or modifying top-level properties",
        "Converts keys to symbols"
      ],
      correctIndex: 2,
      explanation: "Object.freeze() makes an object shallowly immutable."
    },
    {
      id: 36,
      question: "What is the average time complexity of accessing a JS object property by key?",
      options: ["O(1)", "O(n log n)", "O(n^2)", "O(2^n)"],
      correctIndex: 0,
      explanation: "JS engines use hash tables / hidden classes for constant-time O(1) lookup."
    },
    {
      id: 37,
      question: "Which built-in Express middleware parses incoming JSON request bodies?",
      options: ["express.static()", "express.json()", "express.router()", "express.cors()"],
      correctIndex: 1,
      explanation: "app.use(express.json()) populates req.body with parsed JSON."
    },
    {
      id: 38,
      question: "When does `Promise.all([p1, p2, p3])` reject?",
      options: [
        "Only after all promises finish",
        "Only if all promises reject",
        "As soon as any single promise rejects",
        "When the first promise resolves"
      ],
      correctIndex: 2,
      explanation: "Promise.all is fail-fast: one rejection immediately rejects the returned promise."
    },
    {
      id: 39,
      question: "What does `event.stopPropagation()` do?",
      options: [
        "Prevents the event from bubbling/capturing to parent elements",
        "Stops CSS animations",
        "Prevents page reload",
        "Cancels fetch requests"
      ],
      correctIndex: 0,
      explanation: "It stops further propagation of the current event through the DOM tree."
    },
    {
      id: 40,
      question: "In REST APIs, which HTTP method is idempotent and replaces an entire resource?",
      options: ["POST", "PUT", "PATCH", "CONNECT"],
      correctIndex: 1,
      explanation: "PUT replaces the target resource completely and is idempotent."
    },
    {
      id: 41,
      question: "What is the correct CSS specificity order from lowest to highest?",
      options: [
        "ID < Class < Element < Inline",
        "Class < Element < Inline < ID",
        "Element < Class < ID < Inline",
        "Inline < ID < Class < Element"
      ],
      correctIndex: 2,
      explanation: "Inline styles > IDs > Classes/Attributes > Element tags."
    },
    {
      id: 42,
      question: "In JavaScript, keys in a `WeakMap` must be:",
      options: [
        "Strings only",
        "Objects (or non-registered Symbols)",
        "Numbers only",
        "Booleans"
      ],
      correctIndex: 1,
      explanation: "WeakMap keys must be garbage-collectable references (objects or symbols)."
    },
    {
      id: 43,
      question: "What does `CORS` stand for?",
      options: [
        "Cross-Origin Resource Sharing",
        "Core Object Request System",
        "Client Output Rendering Service",
        "Cached Origin Route Storage"
      ],
      correctIndex: 0,
      explanation: "CORS controls which origins are allowed to read responses from a server."
    },
    {
      id: 44,
      question: "Which built-in Node.js module handles file paths safely across Windows/Mac/Linux?",
      options: ["url", "os-path", "path", "router"],
      correctIndex: 2,
      explanation: "The 'path' module provides path.join() and path.resolve() cross-platform."
    },
    {
      id: 45,
      question: "Debouncing a function ensures that it executes:",
      options: [
        "Every single millisecond",
        "Only after a pause of N ms since the last call",
        "Before the DOM loads",
        "Exactly once per page session"
      ],
      correctIndex: 1,
      explanation: "Debouncing delays execution until user activity (e.g., typing) settles."
    }
  ]
};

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

function readScores() {
  if (!fs.existsSync(SCORES_FILE)) return [];
  return JSON.parse(fs.readFileSync(SCORES_FILE, "utf-8"));
}

// GET random questions for a level (?level=easy|medium|hard&count=5&exclude=1,2)
app.get("/api/questions", (req, res) => {
  const level = ["easy", "medium", "hard"].includes(req.query.level)
    ? req.query.level
    : "easy";
  const count = Math.min(Math.max(parseInt(req.query.count, 10) || 5, 1), 15);
  const excludeIds = new Set(
    (req.query.exclude || "")
      .split(",")
      .map((n) => parseInt(n, 10))
      .filter(Boolean)
  );

  const pool = QUESTIONS[level];
  const unseen = pool.filter((q) => !excludeIds.has(q.id));

  let picked = [];
  if (unseen.length >= count) {
    picked = shuffleArray(unseen).slice(0, count);
  } else {
    const seen = shuffleArray(pool.filter((q) => excludeIds.has(q.id)));
    picked = [...shuffleArray(unseen), ...seen].slice(0, count);
  }

  res.json(picked.map(randomizeOptions));
});

// GET leaderboard scores
app.get("/api/scores", (req, res) => {
  const scores = readScores();
  scores.sort((a, b) => (b.xp || 0) - (a.xp || 0) || b.score - a.score);
  res.json(scores);
});

// POST new score
app.post("/api/scores", (req, res) => {
  const { name, score, total, accuracy, xp } = req.body;
  if (!name || typeof score !== "number") {
    return res.status(400).json({ error: "Invalid score payload" });
  }

  const scores = readScores();
  scores.push({
    name: String(name).slice(0, 24),
    score,
    total,
    accuracy,
    xp: Number(xp) || 0,
    date: new Date().toISOString()
  });

  fs.writeFileSync(SCORES_FILE, JSON.stringify(scores, null, 2));
  res.status(201).json({ message: "Score saved" });
});

app.listen(PORT, () => {
  console.log(`Gamified Quiz App running at http://localhost:${PORT}`);
});