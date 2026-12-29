const ICONS = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  quiz: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  review: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
  chart: '<path d="M4 20h16M7 16v-5m5 5V5m5 11V8"/>',
  network: '<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="7" height="5" rx="1"/><rect x="15" y="17" width="7" height="5" rx="1"/><path d="M12 7v5M5.5 17v-5h13v5"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  terminal: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 9 3 3-3 3m6 0h5"/>',
  join: '<circle cx="9" cy="12" r="7"/><circle cx="15" cy="12" r="7"/>',
  braces: '<path d="M8 3H6a2 2 0 0 0-2 2v4c0 2-1 3-3 3 2 0 3 1 3 3v4a2 2 0 0 0 2 2h2m8-18h2a2 2 0 0 1 2 2v4c0 2 1 3 3 3-2 0-3 1-3 3v4a2 2 0 0 1-2 2h-2"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back: '<path d="M20 12H5m6-6-6 6 6 6"/>',
  play: '<path d="m8 5 11 7-11 7z"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  book: '<path d="M12 6c-3-3-7-3-10-2v14c4-1 7 0 10 3 3-3 6-4 10-3V4c-3-1-7-1-10 2zm0 0v15"/>',
  device: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>'
};
const icon = name => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || "") + '</svg>';
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const topicById = id => TOPICS.find(t => t.id === id);
const questionById = id => [...QUESTIONS, ...MOCK_QUESTIONS].find(q => q.id === id);
const $ = id => document.getElementById(id);
const STORAGE_KEY = "querylab-progress-v1";
let storageAvailable = true;
let progress = { attempts: [], mistakes: [], sessions: [] };
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  if (saved && Array.isArray(saved.attempts) && Array.isArray(saved.mistakes) && Array.isArray(saved.sessions)) progress = saved;
} catch { storageAvailable = false; }
function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); storageAvailable = true; }
  catch { storageAvailable = false; }
  $("save-label").textContent = storageAvailable ? "Saved locally" : "Session only";
}
function shuffle(items) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const accuracy = attempts => attempts.length ? Math.round(100 * attempts.filter(a => a.correct).length / attempts.length) : null;
const accuracyText = attempts => accuracy(attempts) === null ? "—" : accuracy(attempts) + "%";
const navItems = [
  ["overview", "Overview", "home"], ["practice", "Practice quizzes", "quiz"],
  ["mock", "Mock paper", "book"], ["review", "Review mistakes", "review"], ["progress", "Progress", "chart"]
];
let quiz = null;
let route = "overview";
let selectedTopic = "mixed";
let selectedLength = 10;
function renderNav() {
  const active = route === "quiz" ? (quiz?.kind === "mock" ? "mock" : "practice") : route.startsWith("topic/") ? "practice" : route;
  $("main-nav").innerHTML = navItems.map(([id, name, symbol]) =>
    '<button class="nav-btn ' + (active === id ? "active" : "") + '" data-go="' + id + '"' +
    (active === id ? ' aria-current="page"' : "") + '>' + icon(symbol) + '<span>' + name + '</span></button>').join("");
  $("topic-nav").innerHTML = TOPICS.map(t =>
    '<button class="topic-link ' + (route === "topic/" + t.id ? "active" : "") + '" data-go="topic/' + t.id + '">' +
    '<span class="topic-dot" style="background:' + t.color + '"></span>' + escapeHTML(t.name) + '</button>').join("");
}
function closeMenu() {
  document.body.classList.remove("nav-open");
  $("menu-toggle").setAttribute("aria-expanded", "false");
  $("menu-toggle").setAttribute("aria-label", "Open navigation");
}
function go(destination) {
  closeMenu();
  if (route === "quiz" && quiz && !quiz.done && destination !== "quiz") {
    if (!confirm("Leave this quiz? Your answered questions will remain in your progress.")) return;
    quiz = null;
  }
  if (location.hash.slice(1) === destination) { route = destination; render(); }
  else location.hash = destination;
}
function topicCard(t) {
  return '<button class="topic-card" data-go="topic/' + t.id + '">' +
    '<div class="topic-top"><span class="topic-icon" style="background:' + t.tint + ';color:' + t.color + '">' + icon(t.icon) + '</span>' +
    '<div><h3>' + escapeHTML(t.name) + '</h3><p>' + escapeHTML(t.short) + '</p></div></div>' +
    '<div class="topic-foot"><span>' + t.rows.length + ' questions</span>' + icon("arrow") + '</div></button>';
}
function stat(symbol, value, label, tint, color) {
  return '<div class="stat"><span class="stat-icon" style="background:' + tint + ';color:' + color + '">' + icon(symbol) +
    '</span><div><strong>' + value + '</strong><small>' + label + '</small></div></div>';
}
function overview() {
  return '<section class="hero"><div class="hero-copy"><div class="eyebrow">' + icon("database") +
    ' 5COSC020W · Database systems</div><h1>Database practice hub</h1>' +
    '<p>Build confidence with focused quizzes on database design, SQL and MongoDB.</p>' +
    '<button class="primary" data-action="mixed">' + icon("play") + ' Start practice quiz ' + icon("arrow") + '</button></div>' +
    '<img class="hero-art" src="database-art.svg" alt="" aria-hidden="true"></section>' +
    '<section class="stats" aria-label="Workspace summary">' +
    stat("quiz", QUESTIONS.length + MOCK_QUESTIONS.length, "Practice questions", "#eee9ff", "#684be5") +
    stat("layers", TOPICS.length, "Study topics", "#e2f4ef", "#168a83") +
    stat("target", accuracyText(progress.attempts), "Overall accuracy", "#fff0dc", "#a46920") + '</section>' +
    '<section class="mock-callout"><span class="topic-icon" style="background:#e9e2ff;color:#684be5">' + icon("book") +
    '</span><div><h2>Mock paper practice</h2><p>24 questions using the archived ER diagram and MongoDB collection.</p></div>' +
    '<button class="secondary" data-go="mock">Open mock paper ' + icon("arrow") + '</button></section>' +
    '<section><div class="section-head"><div><h2>Explore topics</h2><p>Choose a subject to practise at your own pace.</p></div>' +
    '<button class="text-btn" data-go="practice">Quiz options ' + icon("arrow") + '</button></div>' +
    '<div class="topic-grid">' + TOPICS.map(topicCard).join("") + '</div></section>';
}
function setup() {
  const t = route.startsWith("topic/") ? topicById(route.split("/")[1]) : null;
  if (t) selectedTopic = t.id;
  else if (route.startsWith("topic/")) selectedTopic = "mixed";
  const options = '<option value="mixed">All topics · mixed</option>' + TOPICS.map(x =>
    '<option value="' + x.id + '"' + (selectedTopic === x.id ? " selected" : "") + '>' + escapeHTML(x.name) + '</option>').join("");
  const lengths = [5, 10, 12, 20, 30];
  return '<div class="page-intro"><h1 class="page-title">' + (t ? escapeHTML(t.name) : "Practice quizzes") + '</h1>' +
    '<p class="page-sub">' + (t ? escapeHTML(t.short) + " · " + t.rows.length + " available questions" : "Choose a topic and the length of your next quiz.") + '</p></div>' +
    '<section class="panel"><h2>Set up your quiz</h2><div class="setup-grid">' +
    '<label class="field">Topic<select id="select-topic">' + options + '</select></label>' +
    '<label class="field">Number of questions<select id="select-length">' +
    lengths.map(n => '<option value="' + n + '"' + (n === selectedLength ? " selected" : "") + '>' + n + ' questions</option>').join("") +
    '</select></label></div><p class="page-sub" id="length-note"></p>' +
    '<div class="quiz-actions"><button class="primary" data-action="start">' + icon("play") + ' Start quiz</button></div></section>' +
    '<div class="section-head"><div><h2>Topic library</h2><p>Browse the available question sets.</p></div></div>' +
    '<div class="topic-grid">' + TOPICS.map(topicCard).join("") + '</div>';
}
function updateLengthNote() {
  const note = $("length-note");
  if (!note) return;
  const available = selectedTopic === "mixed" ? QUESTIONS.length : topicById(selectedTopic).rows.length;
  note.textContent = selectedLength > available ? "This topic has " + available + " questions. Your quiz will use all of them." :
    "Questions and answer choices are shuffled for each quiz.";
}
function startQuiz(pool, count, title, kind = "practice") {
  if (!pool.length) return;
  quiz = {
    title, kind, index: 0, answers: [], done: false, started: Date.now(),
    questions: (kind === "mock" ? [...pool] : shuffle(pool)).slice(0, count).map(q => ({...q, options: shuffle(q.options)}))
  };
  go("quiz");
}
function startSelected() {
  const pool = selectedTopic === "mixed" ? QUESTIONS : QUESTIONS.filter(q => q.topic === selectedTopic);
  startQuiz(pool, selectedLength, selectedTopic === "mixed" ? "Mixed practice" : topicById(selectedTopic).name);
}
function referencePanel(reference, expanded = false) {
  if (!reference) return "";
  const isERD = reference === "erd";
  return '<details class="reference-panel"' + (expanded ? " open" : "") + '><summary>' + (isERD ? "Reference · Logical ER diagram" : "Reference · city_library.books") +
    '</summary>' + (isERD ?
      '<div class="diagram-scroll"><img src="mock-erd.svg" alt="Logical ER diagram showing Dept, Emp and Device, with keys and relationship cardinalities"></div>' :
      '<pre class="book-data">' + escapeHTML(JSON.stringify(MOCK_BOOKS, null, 2)) + '</pre>') + '</details>';
}
function mockView() {
  return '<div class="page-intro"><h1 class="page-title">Mock paper practice</h1>' +
    '<p class="page-sub">Practise interpreting the reference materials from the archived mock paper.</p></div>' +
    '<section class="panel"><h2>Mock paper 01 · ERD &amp; JSON</h2>' +
    '<p class="page-sub">24 original practice questions in two sections. An elapsed-time clock runs during the paper. Answers and explanations appear after each question.</p>' +
    '<div class="mock-sections"><div><strong>Section A</strong><span>Logical ER diagram · 12 questions</span></div>' +
    '<div><strong>Section B</strong><span>MongoDB collection · 12 questions</span></div></div>' +
    '<button class="primary" data-action="mock-start">' + icon("play") + ' Start mock paper</button>' +
    '<p class="page-sub">These questions are original practice based on the supplied reference sheet. They are not verified copies of Blackboard exam questions.</p></section>' +
    '<div class="section-head"><h2>Reference materials</h2></div>' + referencePanel("erd", true) + referencePanel("mongo");
}
function elapsedText() {
  const seconds = Math.max(0, Math.floor((Date.now() - quiz.started) / 1000));
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}
setInterval(() => {
  if (route === "quiz" && quiz?.kind === "mock" && !quiz.done && $("elapsed")) $("elapsed").textContent = elapsedText();
}, 1000);
function quizView() {
  if (!quiz) return '<div class="panel empty"><h2>No active quiz</h2><button class="primary" data-go="practice">Set up a quiz</button></div>';
  if (quiz.done) {
    const correct = quiz.answers.filter(a => a.correct).length;
    return '<div class="quiz-wrap"><section class="panel empty"><span class="stat-icon" style="background:#eee9ff;color:#684be5;margin:auto">' +
      icon("check") + '</span><h2>Quiz complete</h2><p>' + escapeHTML(quiz.title) + ' · ' + correct + ' of ' + quiz.questions.length +
      ' correct' + (quiz.kind === "mock" ? ' · Time ' + quiz.elapsed : "") + '</p><div class="quiz-actions" style="justify-content:center"><button class="primary" data-go="practice">Start another quiz ' + icon("arrow") +
      '</button><button class="secondary" data-go="review">Review mistakes</button></div></section>' +
      '<div class="section-head"><h2>Answer summary</h2></div><section class="panel">' +
      quiz.questions.map((q, i) => '<div class="review-item"><span class="pill" style="background:' +
        (quiz.answers[i].correct ? "#e4f5e9;color:#246a40" : "#fff0ef;color:#a33732") + '">' +
        (quiz.answers[i].correct ? "Correct" : "Incorrect") + '</span><h3>' + (i+1) + '. ' + escapeHTML(q.question) +
        '</h3><p>Answer · ' + escapeHTML(q.correct) + '</p><p>' + escapeHTML(q.explanation) + '</p></div>').join("") +
      '</section></div>';
  }
  const q = quiz.questions[quiz.index];
  const answer = quiz.answers[quiz.index];
  const t = topicById(q.topic);
  return '<div class="quiz-wrap"><div class="page-intro"><h1 class="page-title">' + escapeHTML(quiz.title) +
    '</h1><p class="page-sub">' + (quiz.kind === "mock" ? (q.reference === "erd" ? "Section A · Logical ER diagram" : "Section B · MongoDB") : "Select one answer to continue.") + '</p></div>' +
    '<div class="quiz-meta"><span>Question ' + (quiz.index+1) + ' of ' + quiz.questions.length +
    '</span>' + (quiz.kind === "mock" ? '<span>Elapsed <b id="elapsed">' + elapsedText() + '</b></span>' : "") +
    '<span class="pill" style="background:' + t.tint + ';color:' + t.color + '">' + escapeHTML(t.name) + '</span></div>' +
    '<div class="progress-track"><div class="progress-fill" style="width:' + ((quiz.index + (answer ? 1 : 0)) / quiz.questions.length * 100) + '%"></div></div>' +
    referencePanel(q.reference) + '<section class="panel"><h2 class="quiz-question">' + escapeHTML(q.question) + '</h2><div class="answers">' +
    q.options.map((o, i) => {
      const cls = answer ? (o === q.correct ? "correct" : o === answer.choice ? "wrong" : "") : "";
      return '<button class="answer ' + cls + '" data-answer="' + i + '"' + (answer ? " disabled" : "") +
        '><span class="answer-letter">' + "ABCD"[i] + '</span><span>' + escapeHTML(o) + '</span></button>';
    }).join("") + '</div>' +
    (answer ? '<div class="feedback" role="status"><strong>' + (answer.correct ? "Correct!" : "Not quite") +
      '</strong>' + escapeHTML(q.explanation) + '</div><div class="quiz-actions"><span></span><button class="primary" data-action="next">' +
      (quiz.index + 1 === quiz.questions.length ? "See results" : "Next question") + ' ' + icon("arrow") + '</button></div>' : "") +
    '</section><div class="quiz-actions"><button class="text-btn" data-go="practice">' + icon("back") + ' Leave quiz</button></div></div>';
}
function answerQuestion(index) {
  if (!quiz || quiz.done || quiz.answers[quiz.index]) return;
  const q = quiz.questions[quiz.index], choice = q.options[index];
  if (choice === undefined) return;
  const correct = choice === q.correct;
  quiz.answers.push({choice, correct});
  progress.attempts.push({id:q.id, topic:q.topic, correct, date:Date.now()});
  if (correct) progress.mistakes = progress.mistakes.filter(id => id !== q.id);
  else if (!progress.mistakes.includes(q.id)) progress.mistakes.push(q.id);
  save();
  render();
  document.querySelector('[data-action="next"]')?.focus();
}
function nextQuestion() {
  if (!quiz || quiz.done || !quiz.answers[quiz.index]) return;
  if (quiz.index + 1 >= quiz.questions.length) {
    quiz.elapsed = elapsedText();
    quiz.done = true;
    progress.sessions.unshift({title:quiz.title, count:quiz.questions.length, correct:quiz.answers.filter(a => a.correct).length, date:Date.now()});
    save();
  } else quiz.index++;
  render();
  $("main").focus();
}
function reviewView() {
  const missed = progress.mistakes.map(questionById).filter(Boolean);
  return '<div class="page-intro"><h1 class="page-title">Review mistakes</h1><p class="page-sub">Revisit questions you missed and practise them again.</p></div>' +
    (missed.length ? '<section class="panel"><div class="quiz-actions" style="margin-top:0"><h2>' + missed.length +
      ' to review</h2><button class="primary" data-action="retry">' + icon("review") + ' Retry mistakes</button></div>' +
      missed.map(q => '<div class="review-item"><span class="pill" style="background:' + topicById(q.topic).tint + ';color:' +
        topicById(q.topic).color + '">' + escapeHTML(topicById(q.topic).name) + '</span><h3>' + escapeHTML(q.question) +
        '</h3><p>Answer · ' + escapeHTML(q.correct) + '</p><p>' + escapeHTML(q.explanation) + '</p>' +
        referencePanel(q.reference) + '</div>').join("") + '</section>' :
      '<section class="panel empty"><span class="stat-icon" style="background:#e4f5e9;color:#24784a;margin:auto">' +
      icon("check") + '</span><h2>No mistakes to review</h2><p>Missed questions will appear here after you answer them.</p>' +
      '<button class="primary" data-go="practice">Practice quizzes ' + icon("arrow") + '</button></section>');
}
function progressView() {
  return '<div class="page-intro"><h1 class="page-title">Your progress</h1><p class="page-sub">Your study activity on this browser.</p></div>' +
    '<section class="stats" style="margin-top:0">' +
    stat("quiz", progress.attempts.length, "Answers submitted", "#eee9ff", "#684be5") +
    stat("check", progress.sessions.length, "Quizzes completed", "#e2f4ef", "#168a83") +
    stat("target", accuracyText(progress.attempts), "Overall accuracy", "#fff0dc", "#a46920") + '</section>' +
    '<div class="section-head"><h2>Accuracy by topic</h2></div><section class="panel">' +
    TOPICS.map(t => {
      const a = progress.attempts.filter(x => x.topic === t.id);
      return '<div class="progress-row"><strong>' + escapeHTML(t.name) + '</strong><div class="progress-track"><div class="progress-fill" style="background:' +
        t.color + ';width:' + (accuracy(a) || 0) + '%"></div></div><span>' + accuracyText(a) + '</span></div>';
    }).join("") + '</section><div class="section-head"><h2>Recent quizzes</h2></div><section class="panel">' +
    (progress.sessions.length ? progress.sessions.slice(0, 10).map(s => '<div class="review-item"><h3>' + escapeHTML(s.title) +
      '</h3><p>' + s.correct + ' / ' + s.count + ' correct · ' + new Date(s.date).toLocaleDateString() + '</p></div>').join("") :
      '<p class="page-sub">Complete a quiz to see it here.</p>') +
    '</section><div class="quiz-actions"><button class="secondary" data-action="reset">Clear saved progress</button></div>';
}
function render() {
  const names = {overview:"Overview", practice:"Practice quizzes", mock:"Mock paper", review:"Review mistakes", progress:"Progress", quiz:"Practice quiz"};
  const topic = route.startsWith("topic/") ? topicById(route.split("/")[1]) : null;
  $("crumb").textContent = topic ? topic.name : names[route] || "Overview";
  renderNav();
  $("main").innerHTML = route === "overview" ? overview() :
    route === "practice" || route.startsWith("topic/") ? setup() :
    route === "mock" ? mockView() : route === "quiz" ? quizView() : route === "review" ? reviewView() :
    route === "progress" ? progressView() : overview();
  updateLengthNote();
}
function readRoute() {
  const next = location.hash.slice(1) || "overview";
  route = ["overview","practice","mock","review","progress","quiz"].includes(next) ||
    (next.startsWith("topic/") && topicById(next.split("/")[1])) ? next : "overview";
  closeMenu();
  render();
  window.scrollTo(0, 0);
}
document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.go) {
    if (button.dataset.go === "practice") selectedTopic = "mixed";
    go(button.dataset.go); return;
  }
  if (button.dataset.answer !== undefined) { answerQuestion(Number(button.dataset.answer)); return; }
  switch (button.dataset.action) {
    case "mixed": startQuiz(QUESTIONS, 10, "Mixed practice"); break;
    case "mock-start": startQuiz(MOCK_QUESTIONS, MOCK_QUESTIONS.length, "Mock paper 01 · ERD & JSON", "mock"); break;
    case "start": startSelected(); break;
    case "next": nextQuestion(); break;
    case "retry": startQuiz(progress.mistakes.map(questionById).filter(Boolean), progress.mistakes.length, "Mistake review", "review"); break;
    case "reset":
      if (confirm("Clear all saved answers, mistakes and quiz history on this browser?")) {
        progress = {attempts:[], mistakes:[], sessions:[]}; save(); render();
      }
      break;
  }
});
document.addEventListener("change", event => {
  if (event.target.id === "select-topic") { selectedTopic = event.target.value; updateLengthNote(); }
  if (event.target.id === "select-length") { selectedLength = Number(event.target.value); updateLengthNote(); }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
  if (route !== "quiz" || !quiz || quiz.done || event.altKey || event.ctrlKey || event.metaKey) return;
  if (/^[1-4]$/.test(event.key) && !quiz.answers[quiz.index]) answerQuestion(Number(event.key)-1);
});
$("menu-toggle").innerHTML = icon("menu");
$("menu-toggle").addEventListener("click", () => {
  const open = document.body.classList.toggle("nav-open");
  $("menu-toggle").setAttribute("aria-expanded", String(open));
  $("menu-toggle").setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
$("scrim").addEventListener("click", closeMenu);
$("side-bottom-icon").innerHTML = icon("device");
if (!storageAvailable) $("save-label").textContent = "Session only";
window.addEventListener("hashchange", readRoute);
readRoute();
