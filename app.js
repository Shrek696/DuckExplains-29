"use strict";
const $ = (s) => document.querySelector(s),
  app = $("#app"),
  dialog = $("dialog");
const key = "duckexplains-29-v1",
  limit = 20;
const topics = [
  "All topics",
  "Git, GitHub and Development Workflows",
  "Web Development and Internet Fundamentals",
  "Programming and Computational Thinking",
  "Databases and SQL",
  "Computer Architecture and Operating Systems",
  "Networking and Distributed Systems",
  "Cybersecurity and Information Security",
  "Artificial Intelligence and Machine Learning",
  "Data Science and Business Intelligence",
  "Advanced IT Analysis and System Design",
];
const colors = [
  "",
  "#ffac72",
  "#67dcff",
  "#bca7ff",
  "#4cf0b0",
  "#ffa2ce",
  "#7dbaff",
  "#ff8787",
  "#c4a0ff",
  "#3ae3dc",
  "#ffd43b",
];
const modes = (a) => (a.practice ? "Practice" : a.deadline ? "Timed exam" : "Untimed exam");
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const button = (action, label, cls = "", attrs = "") =>
  `<button type="button" class="${cls}" data-do="${action}" ${attrs}>${label}</button>`;
const stat = (v, k) => `<div><strong>${v}</strong><span>${k}</span></div>`;
const date = (t) =>
  new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const time = (ms) =>
  [3600, 60, 1]
    .map((s, i) =>
      String(Math.floor(Math.max(0, Math.ceil(ms / 1000)) / s) % (i ? 60 : Infinity)).padStart(2, "0"),
    )
    .join(":");
const part = (n) =>
  `<a href="https://shrek696.github.io/DuckExplains${n > 1 ? "-" + n : ""}/" target="_blank" rel="noopener noreferrer" class="part-button">Part ${n}</a>`;
const brand = `<img src="${duckArt[0]}" width="46" height="46" alt="">DuckExplains`;
const topBar = (right = "") =>
  `<nav class="line top" aria-label="Exam">${button("home", brand, "brand quiet", 'aria-label="DuckExplains home"')}${right || button("history", "Exam History", "small")}</nav>`;
const heading = (t) => `<h1 id="content" tabindex="-1">${t}</h1>`;
const chip = (n) => `<span class="eyebrow" style="color:${colors[n]}">${topics[n]}</span>`;
const actions = (...buttons) => `<div class="actions">${buttons.join("")}</div>`;
const options = (labels, value) =>
  labels.map((l, i) => `<option value="${i}" ${i === value ? "selected" : ""}>${l}</option>`).join("");
const current = () => state.active;
let view,
  result,
  reviewIndex,
  reviewFilter,
  reviewTopic,
  persistent = true,
  raw,
  warningId = "";
const fresh = () => ({
  version: 1,
  active: null,
  history: [],
  prefs: { timed: false, name: "", size: 10, topic: 0 },
});
function notice(message) {
  $("#notice").hidden = false;
  $("#notice").textContent = message;
}
function fallback() {
  persistent = false;
  notice(
    "Storage is unavailable or full. Changes are in memory only. Progress may be lost on refresh or when you close this tab.",
  );
}
function read() {
  try {
    return localStorage.getItem(key);
  } catch {
    fallback();
    return null;
  }
}
function restore(source) {
  const clean = fresh();
  if (source === null) return clean;
  try {
    const s = JSON.parse(source);
    if (s.version !== 1 || !Array.isArray(s.history)) throw Error();
    const ids = new Set();
    for (const a of s.history.slice(0, limit)) {
      if (!valid(a, true) || ids.has(a.id)) continue;
      ids.add(a.id);
      clean.history.push(a);
    }
    if (valid(s.active, false) && !ids.has(s.active.id)) clean.active = s.active;
    const p = s.prefs;
    if (
      p &&
      typeof p.timed === "boolean" &&
      typeof p.name === "string" &&
      p.name.length <= 100 &&
      [10, 25, 50].includes(p.size) &&
      Number.isInteger(p.topic) &&
      topics[p.topic]
    )
      clean.prefs = p;
    if ((s.active !== null && !clean.active) || clean.history.length !== s.history.length) throw Error();
  } catch {
    notice("Some saved data was damaged or incompatible. Only valid attempts were restored.");
  }
  return clean;
}
let state = restore((raw = read()));
function save() {
  if (!persistent) return;
  try {
    const next = JSON.stringify(state);
    localStorage.setItem(key, next);
    raw = next;
  } catch {
    fallback();
  }
}
// Reload a newer revision before applying any action from a stale tab.
function sync() {
  if (!persistent) return false;
  const latest = read();
  if (!persistent || latest === raw) return false;
  state = restore((raw = latest));
  notice("Progress changed in another tab. The latest saved version is shown.");
  if (view === "exam" && current()) exam();
  else home();
  return true;
}
function guard(fn) {
  const run = () => {
    if (!sync() && !expire()) fn();
  };
  if (navigator.locks && persistent) return navigator.locks.request(key, run);
  run();
}
function render(screen, html, focus = "#content") {
  if (dialog.open) dialog.close();
  view = screen;
  app.innerHTML = html;
  window.scrollTo(0, 0);
  $(focus)?.focus({ preventScroll: true });
  tick();
}
function modal(title, body, wide = false) {
  dialog.className = wide ? "wide" : "";
  dialog.innerHTML = `<div class="line"><h2 id="modal-title">${title}</h2>${button("close", "Close", "small", "autofocus")}</div>${body}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
function home() {
  render(
    "home",
    `<header class="hero">
    <img class="hero-art" src="${duckArt[1]}" alt="The yellow DuckExplains duck in a graduation cap">
    <div class="hero-copy"><div class="eyebrow">PART 29 OF THE DUCKEXPLAINS SERIES</div>
    ${heading("Ultimate IT <span>Final Exam</span>")}
    <p><strong>28 lessons. 100 questions. One final challenge.</strong></p>
    <p>Test your understanding of programming, databases, networking, cybersecurity, artificial intelligence and modern computing.</p>
    ${current() ? button("resume", current().practice ? "Resume Practice" : "Resume Exam", "primary resume") : ""}
    ${actions(button("setup", "Start Final Exam", current() ? "button" : "primary"), button("practice", "Practice Mode", "button"), button("history", "View Exam History", "button"))}
    </div></header>
    <section class="progress" aria-label="Exam facts"><div class="stats facts">${stat(100, "Questions")}${stat(150, "Question bank")}${stat("120 min", "Optional time limit")}${stat("50%", "Passing score")}</div></section>
    <section class="intro stack"><h2>You have explored how modern technology works.<br>Now it is time to put your knowledge to the test.</h2>
    <p>This examination combines technical knowledge, practical reasoning, code analysis and real-world IT scenarios.</p></section>
    <details class="other-parts"><summary>Explore Previous Lessons</summary><nav aria-label="Lessons">${Array.from({ length: 28 }, (_, i) => part(i + 1)).join("")}</nav></details>
    <a href="https://shrek696.github.io/DuckExplains-30/" target="_blank" rel="noopener noreferrer" class="part-button" style="margin-top:16px;padding:8px 20px;text-wrap:balance">Part 30 — Final Explainer Lesson: Cybersecurity</a>
    <footer>DuckExplains · Part 29 · Independent educational project</footer>`,
  );
}
function setup(practice) {
  const p = state.prefs;
  render(
    practice ? "practice" : "setup",
    topBar() +
      `<section class="stack narrow">
    <span class="eyebrow">PART 29 · EXAM SETTINGS</span>${heading(practice ? "Practice Mode" : "Final Exam")}
    <form class="stack" id="settings">
    ${
      practice
        ? `<label>Subject<select id="topic">${options(topics, p.topic)}</select></label>
    <label>Questions<select id="size"></select></label>`
        : `<fieldset class="stack"><legend>Time limit</legend>
    <label class="choice"><input type="radio" name="timer" value="off" ${p.timed ? "" : "checked"}>Untimed examination</label>
    <label class="choice"><input type="radio" name="timer" value="on" ${p.timed ? "checked" : ""}>Timed examination · 120 minutes</label></fieldset>
    <label>Certificate display name (optional)<input type="text" id="name" autocomplete="off" maxlength="100" value="${esc(p.name)}"></label>`
    }
    <p class="muted">Your answers and settings stay in this browser on this device.</p>
    <aside class="card stack"><h2>${practice ? "Practice" : "Exam"} rules</h2>
    ${
      practice
        ? "<p>Work at your own pace. Each selection reveals an explanation. Questions are unique within the session. Practice has no time limit or certificate.</p>"
        : "<p>Answer 100 questions drawn from 150 across ten subjects. Choose one answer per question. You can skip, flag or change answers until you submit.</p><p>Each correct answer earns one point. Wrong and unanswered questions earn zero. Feedback appears after submission. Score 50 or more for a certificate.</p><p>The timer starts when you begin. It keeps running while you are away and submits your answers at zero.</p>"
    }</aside>
    ${button("begin", practice ? "Begin Practice" : "Begin Exam", "primary")}
    </form>${button(practice ? "setup" : "practice", practice ? "Switch to Final Exam" : "Switch to Practice Mode", "quiet")}</section>`,
  );
  if (practice) sizes();
}
function sizes() {
  const topic = +$("#topic").value,
    max = topic ? bank.filter((q) => q.category === topic).length : 150;
  const count = +$("#size").value || state.prefs.size;
  $("#size").innerHTML = [...new Set([10, 25, 50].map((n) => Math.min(n, max)))]
    .map(
      (n) =>
        `<option value="${n}" ${n === Math.min(count, max) ? "selected" : ""}>${n} questions${n === max ? " (all available)" : ""}</option>`,
    )
    .join("");
}
function begin() {
  const practice = view === "practice",
    p = state.prefs;
  if (practice) {
    p.topic = +$("#topic").value;
    p.size = [10, 25, 50].find((n) => n >= +$("#size").value);
  } else {
    p.timed = $("input[name=timer]:checked").value === "on";
    p.name = $("#name").value.trim();
  }
  state.active = start(
    { ...p, practice, size: practice ? +$("#size").value : 100 },
    state.history.find((a) => !a.practice),
  );
  save();
  exam();
}
function codeHTML(text) {
  return text
    .split(/("(?:[^"\\]|\\.)*"|'[^'\n]*'|\/\/[^\n]*|--[^\n]*|#[^\n]*)/g)
    .map((token, i) =>
      i % 2
        ? esc(token)
        : esc(token).replace(
            /\b(SELECT|FROM|JOIN|LEFT|INNER|ON|ORDER|BY|WHERE|GROUP|HAVING|AS|NULL|AND|OR|LIMIT|const|let|def|if|else|for|in|of|return|int|void|var|while|function|try|catch|except|class|static|new|true|false)\b/g,
            "<b>$1</b>",
          ),
    )
    .join("");
}
function exhibit(q) {
  if (!q.data) return "";
  if (q.id === "git-010")
    return `<figure class="graph"><svg viewBox="0 0 510 148" role="img" aria-label="${esc(q.data)}">
    <g fill="none" stroke-width="5"><path d="M135 37H458" stroke="#ffd43b"/><path d="M242 37C295 37 292 111 350 111H458" stroke="#67dcff"/></g>
    <g fill="#ffd43b"><text x="15" y="46">main</text><circle cx="135" cy="37" r="24"/><circle cx="242" cy="37" r="24"/><circle cx="458" cy="37" r="24"/></g>
    <g fill="#67dcff"><text x="15" y="120">feature</text><circle cx="350" cy="111" r="24"/><circle cx="458" cy="111" r="24"/></g>
    <g text-anchor="middle" fill="#080808"><text x="135" y="46">A</text><text x="242" y="46">B</text><text x="458" y="46">C</text><text x="350" y="120">D</text><text x="458" y="120">E</text></g>
  </svg></figure>`;
  const header = q.id !== "net-012";
  return `<div class="table" tabindex="0" role="region" aria-label="Question data"><table>${q.data
    .split("\n")
    .map(
      (row, i) =>
        "<tr>" +
        row
          .split("|")
          .map((cell, j) =>
            i === 0 && header
              ? `<th scope="col">${esc(cell.trim())}</th>`
              : j === 0
                ? `<th scope="row">${esc(cell.trim())}</th>`
                : `<td>${esc(cell.trim())}</td>`,
          )
          .join("") +
        "</tr>",
    )
    .join("")}</table></div>`;
}
function promptHTML(q) {
  const p = passages[q.passageId];
  return `${p ? `<article class="card passage stack" tabindex="-1" id="passage"><h2>${esc(p.title)}</h2><p>${esc(p.text)}</p></article><a class="passage-link" href="#passage">Back to passage</a>` : ""}
  ${q.scenario ? `<p class="scenario">${esc(q.scenario)}</p>` : ""}
  ${q.code ? `<figure><figcaption>${{ python: "Python 3", javascript: "JavaScript", csharp: "C#", html: "HTML", c: "C17", sql: "SQL", bash: "Bash", pseudocode: "Pseudocode" }[q.language] || esc(q.language)}</figcaption><pre tabindex="0"><code>${codeHTML(q.code)}</code></pre></figure>` : ""}
  ${exhibit(q)}
  <h2 class="question" id="stem">${esc(q.question)}</h2>`;
}
const letter = (i) => "ABCD"[i];
const lookup = (q, id) => q.options.find((o) => o.id === id);
function solution(r) {
  const q = byId.get(r.id);
  return `<section class="stack solution"><h2 class="${status(r) === "Correct" ? "good" : "bad"}">${status(r)} · Answer ${letter(r.order.indexOf(q.correctOptionId))}</h2>
  <p>${esc(q.explanation)}</p>
  ${r.order
    .map((id, i) => {
      const o = lookup(q, id),
        right = id === q.correctOptionId;
      return `<div class="explain ${right ? "right" : id === r.pick ? "wrong" : ""}"><strong>${letter(i)}. ${esc(o.text)}</strong>
    ${right ? "<b class='good'> · Correct answer</b>" : ""}${id === r.pick ? "<b> · Your choice</b>" : ""}
    ${o.explanation !== q.explanation ? `<p>${esc(o.explanation)}</p>` : ""}</div>`;
    })
    .join("")}
  <p><strong>Remember</strong> · ${esc(q.takeaway)}</p>
  <div class="actions" aria-label="Related lessons">${q.relatedLessons.map(part).join("")}</div></section>`;
}
const clock = (a) => (a.deadline ? time(a.deadline - Date.now()) : "Untimed");
function exam() {
  const a = current(),
    i = a.index,
    r = a.items[i],
    q = byId.get(r.id),
    n = a.items.length;
  render(
    "exam",
    topBar(
      `<div class="clock">${modes(a)}${a.deadline ? ` <span role="timer" aria-label="Remaining time" id="timer">${clock(a)}</span>` : ""}</div>`,
    ) +
      `<section class="stack work"><div class="line">${heading("Question " + (i + 1) + " of " + n)}${button("overview", "Question Overview", "small")}</div>
    <progress id="progress" aria-label="Questions answered" max="${n}"></progress>
    <div id="counts" class="muted"></div>
    <div class="stack paper">${chip(q.category)}${promptHTML(q)}
    <fieldset class="stack" aria-labelledby="stem">${r.order
      .map(
        (id, j) =>
          `<label class="choice"><input type="radio" name="answer" value="${j}" ${id === r.pick ? "checked" : ""}>
      <span class="letter">${letter(j)}</span><span>${esc(lookup(q, id).text)}</span></label>`,
      )
      .join("")}</fieldset>
    <div class="line tools">${button("flag", "Flag for Review", "small")}${button("clear", "Clear Answer", "quiet small")}</div>
    <div id="feedback" aria-live="polite"></div></div>
    <div class="line moves">${button("prev", "Previous", "", i ? "" : "disabled")}${button("finish", a.practice ? "Finish Practice" : "Finish Exam", "quiet")}${button("next", "Next", "primary", i === n - 1 ? "disabled" : "")}</div>
    <details class="guide"><summary>Keyboard shortcuts</summary>1–4 select an answer · ← / → change question · F toggles a flag · Esc closes a dialog. Inside a radio group, arrows change the selection. Tab out to navigate questions.</details>
    </section>`,
  );
  refresh();
}
function refresh() {
  const a = current(),
    r = a.items[a.index],
    { total, blank, flagged } = analyze(a);
  $("#progress").value = total - blank;
  $("#counts").textContent = `${total - blank} answered · ${blank} remaining · ${flagged} flagged`;
  const flag = $('[data-do="flag"]');
  flag.setAttribute("aria-pressed", r.flag);
  flag.textContent = r.flag ? "⚑ Remove Flag" : "⚐ Flag for Review";
  $('[data-do="clear"]').disabled = r.pick === null;
  if (a.practice) $("#feedback").innerHTML = r.pick === null ? "" : solution(r);
}
function move(i) {
  if (!current()?.items[i]) return;
  current().index = i;
  save();
  exam();
}
function overview(filter = 0) {
  const a = current();
  modal(
    "Question Overview",
    `<label>Show<select id="filter">${options(["All Questions", "Unanswered", "Answered", "Flagged"], filter)}</select></label>
    <p class="muted">Plain · Unanswered &nbsp; ✓ Answered &nbsp; ⚑ Flagged &nbsp; Ring · Current</p>
    <div id="numbers"></div>`,
    true,
  );
  numbers();
}
function numbers() {
  const a = current(),
    f = +$("#filter").value;
  $("#numbers").innerHTML =
    a.items
      .map((r, i) => {
        const answered = r.pick !== null;
        if (![true, !answered, answered, r.flag][f]) return "";
        const label = `Question ${i + 1}, ${answered ? "answered" : "unanswered"}${r.flag ? ", flagged" : ""}`;
        return button(
          "jump",
          `${i + 1}<span>${answered ? "✓" : ""}${r.flag ? "⚑" : ""}</span>`,
          answered ? "answered" : "",
          `data-index="${i}" aria-label="${label}" ${a.index === i ? 'aria-current="step"' : ""}`,
        );
      })
      .join("") || "<p>No matches.</p>";
}
function confirmFinish() {
  const a = current(),
    { total, blank, flagged } = analyze(a);
  modal(
    "Ready to submit?",
    `<p>${total - blank} / ${total} answered · ${blank} unanswered · ${flagged} flagged</p>
  <p>Unanswered questions earn zero points. Once submitted, your answers cannot be changed.</p>
  ${actions(button("close", a.practice ? "Return to Practice" : "Return to Exam"), blank ? button("unanswered", "Review Unanswered Questions") : "", button("submit", a.practice ? "Submit Practice" : "Submit Final Exam", "primary"))}`,
  );
}
function submit() {
  const a = current();
  if (!a) return;
  const snapshot = complete(a);
  state.active = null;
  state.history = [snapshot, ...state.history].slice(0, limit);
  save();
  results(snapshot);
}
function expire() {
  const deadline = current()?.deadline;
  if (!deadline || deadline > Date.now()) return false;
  submit();
  return true;
}
function tick() {
  const a = current(),
    warning = $("#warning");
  if (!a?.deadline) {
    warning.textContent = "";
    return;
  }
  const ms = a.deadline - Date.now();
  if (ms <= 0) {
    guard(() => {});
    return;
  }
  if ($("#timer")) $("#timer").textContent = clock(a);
  const t = [5, 10, 30].find((m) => ms <= 60000 * m);
  if (warningId !== a.id + t) {
    warningId = a.id + t;
    warning.textContent = t
      ? `Time warning · ${t} minutes or less remaining. Your exam submits automatically.`
      : "";
    if (t && dialog.open) {
      const alert = document.createElement("p");
      alert.setAttribute("role", "alert");
      alert.textContent = warning.textContent;
      dialog.append(alert);
    }
  }
}
function resultButtons(a) {
  return actions(
    button("review", "Review Answers", "primary"),
    eligible(a) ? button("certificate", "View Certificate") : "",
    button("history", "Exam History", "quiet"),
  );
}
function results(a) {
  result = a;
  const { correct, wrong, blank, total, percent, ranked } = analyze(a),
    [g, description] = grade(percent);
  const previous = state.history.slice(state.history.indexOf(a) + 1).filter((x) => !x.practice);
  const diff = previous.length ? correct - previous[0].score : 0;
  const durationMs = a.ended - a.started,
    passed = eligible(a);
  const weak = ranked.filter((s) => s.correct < s.total).slice(0, 3);
  const best = ranked.find((s) => s.correct * ranked.at(-1).total === s.total * ranked.at(-1).correct);
  render(
    "results",
    topBar() +
      `<section class="stack">
  ${a.ended === a.deadline ? "<p class='eyebrow'>Time expired. Your saved answers were submitted automatically.</p>" : ""}
  <div class="result card"><div class="ring ${passed ? "win" : ""}">
  <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle pathLength="100" stroke-dasharray="${percent} 100" cx="60" cy="60" r="52"/></svg>
  <strong>${percent}%</strong><span>${correct} / ${total} points</span></div>
  <div class="stack"><div class="eyebrow">${modes(a)} · ${date(a.ended)}</div>
  ${heading(a.practice ? "Practice complete" : (passed ? "Passed" : "Failed") + " · Grade " + g)}
  <p>${a.practice ? "Use the explanations to guide your next session." : passed ? description + "! You earned a personal certificate of completion." : "You are building your understanding of modern IT. Review the topics below and try again when you feel ready."}</p>
  ${resultButtons(a)}</div></div>
  <div class="stats facts">${stat(correct, "Correct")}${stat(wrong, "Incorrect")}${stat(blank, "Unanswered")}${stat(time(durationMs), "Duration · " + (durationMs / total / 1000).toFixed(1) + " s per question")}</div>
  ${!a.practice && previous.length ? `<p>Previous best · ${Math.max(...previous.map((x) => x.score))}/100 &nbsp; Previous exam · ${previous[0].score}/100 &nbsp; Change · ${diff > 0 ? "+" : ""}${diff} points</p>` : ""}
  <h2>Subject performance</h2>
  ${best === ranked[0] ? "<p>All subjects have the same accuracy.</p>" : `<p>Strongest · ${topics[best.category]}<br>Weakest · ${topics[ranked[0].category]}</p>`}
  ${weak.length ? `<div class="card"><h3>Recommended revision</h3><ol>${weak.map((s) => "<li>" + topics[s.category] + "</li>").join("")}</ol></div>` : ""}
  ${ranked
    .map((s) => {
      const n = s.category,
        pct = Math.round((100 * s.correct) / s.total);
      return `<article class="subject stack" style="--accent:${colors[n]}"><div class="line"><h3>${topics[n]}</h3><strong>${s.correct} / ${s.total} · ${pct}%</strong></div>
    <progress aria-label="${topics[n]} correct" max="${s.total}" value="${s.correct}"></progress>
    <div class="line"><div class="actions">${[...s.lessons]
      .sort((a, b) => a - b)
      .map(part)
      .join(
        "",
      )}</div>${button("subject", "Review", "small", `data-index="${n}" aria-label="Review ${topics[n]}"`)}</div></article>`;
    })
    .join("")}
  ${actions(button("setup", "Start New Exam", "primary"), button("practice", "Practice Mode"))}</section>`,
  );
}
function review(topic = 0, filter = 0, index = 0, focus = "#content") {
  reviewTopic = topic;
  reviewFilter = filter;
  reviewIndex = index;
  const labels = ["All questions", "Correct", "Incorrect", "Unanswered", "Flagged"];
  const list = result.items.filter(
    (r) =>
      (!topic || byId.get(r.id).category === topic) &&
      (!filter || (filter === 4 ? r.flag : status(r) === labels[filter])),
  );
  const r = list[index],
    q = byId.get(r?.id);
  render(
    "review",
    topBar(button("back", "Back to Results", "small")) +
      `<section class="work stack">${heading("Answer Review")}
    <div class="filters"><label>Answers<select id="answers">${options(labels, filter)}</select></label>
    <label>Subject<select id="subject">${options(topics, topic)}</select></label></div>
    ${
      r
        ? `<label>Jump to question<select id="review-number">${options(
            list.map(
              (item) =>
                "Question " +
                (result.items.indexOf(item) + 1) +
                " · " +
                status(item) +
                (item.flag ? " · Flagged" : ""),
            ),
            index,
          )}</select></label>
    <p class="muted">${index + 1} of ${list.length} matches · ${q.difficulty}${r.flag ? " · ⚑ Flagged" : ""}</p>
    ${chip(q.category)}${promptHTML(q)}${solution(r)}
    ${actions(button("earlier", "Previous", "", index ? "" : "disabled"), button("later", "Next", "primary", index === list.length - 1 ? "disabled" : ""))}`
        : "<p>No questions match these filters.</p>"
    }</section>`,
    focus,
  );
}
function historyView() {
  const exams = state.history.filter((a) => !a.practice).reverse();
  render(
    "history",
    topBar(button("home", "Home", "small")) +
      `<section class="stack">${heading("Exam History")}
    <p class="muted">The last ${limit} completed attempts are kept in this browser, including practice.</p>
    ${exams.length > 1 ? `<figure class="card"><figcaption>Exam scores · oldest to newest</figcaption><svg class="trend" role="img" aria-label="Scores out of 100: ${exams.map((a) => a.score).join(", ")}" viewBox="0 0 600 120"><polyline fill="none" stroke="#ffd43b" stroke-width="4" points="${exams.map((a, i) => [10 + (i * 580) / (exams.length - 1), 110 - a.score].join(",")).join(" ")}"/></svg></figure>` : ""}
    ${
      state.history
        .map(
          (
            a,
            i,
          ) => `<article class="card stack"><p class="eyebrow">Attempt ${state.history.length - i} · ${date(a.ended)} · ${time(a.ended - a.started)}</p>
    <h2>${modes(a)} · ${a.score}/${a.items.length}${a.practice ? "" : " · " + grade(a.score)[0] + " · " + (eligible(a) ? "Passed" : "Failed")}</h2>
    ${actions(...[["result", "Results"], ["inspect", "Review"], ...(eligible(a) ? [["cert", "Certificate"]] : []), ["delete", "Delete"]].map(([act, label]) => button(act, label, "small " + (act === "delete" ? "danger" : ""), 'data-index="' + i + '"')))}</article>`,
        )
        .join("") || "<p>No completed attempts yet.</p>"
    }
    ${actions(button("setup", "Start New Exam", "primary"), state.history.length ? button("clear-history", "Clear History", "danger") : "")}</section>`,
  );
}
async function certificate(a) {
  if (!eligible(a) || !state.history.includes(a)) return;
  result = a;
  render(
    "certificate",
    topBar(button("back", "Back to Results", "small")) +
      `<section class="stack">${heading("Certificate of Completion")}
    <canvas id="certificate" role="img" aria-label="Ultimate IT Final Exam · ${esc(a.name || "Independent learner")} · ${a.score} out of 100 · Grade ${grade(a.score)[0]} · ${date(a.ended)} · ${a.id}"></canvas>
    <p>Independent educational achievement. This certificate is not an accredited academic qualification.</p>
    ${actions(button("download", "Download PDF", "primary", "disabled"), button("print", "Print Certificate", "", "disabled"))}</section>`,
  );
  const canvas = $("#certificate");
  try {
    await paint(canvas, a);
    if (!canvas.isConnected) return;
    $('[data-do="download"]').disabled = $('[data-do="print"]').disabled = false;
  } catch {
    notice("Certificate artwork could not load. Check your downloaded files and try again.");
  }
}
function action(act, i) {
  const a = current(),
    r = a?.items[a.index],
    item = state.history[i];
  switch (act) {
    case "home":
      return home();
    case "setup":
    case "practice":
      return setup(act === "practice");
    case "begin":
      return a
        ? modal(
            "Replace saved attempt?",
            `<p>Starting again discards the unfinished attempt, including its answers.</p>${actions(button("close", "Cancel"), button("replace", "Replace and Begin", "danger"))}`,
          )
        : begin();
    case "replace":
      return begin();
    case "resume":
      return exam();
    case "prev":
    case "next":
      return move(a.index + (act === "next" ? 1 : -1));
    case "flag":
      r.flag = !r.flag;
      save();
      return refresh();
    case "clear":
      r.pick = null;
      document.querySelectorAll("input[name=answer]").forEach((input) => (input.checked = false));
      save();
      refresh();
      return $("input[name=answer]").focus();
    case "overview":
    case "unanswered":
      return overview(act === "unanswered" ? 1 : 0);
    case "jump":
      return move(i);
    case "close":
      return dialog.close();
    case "finish":
      return confirmFinish();
    case "submit":
      return submit();
    case "back":
      return results(result);
    case "result":
      return results(item);
    case "history":
      return historyView();
    case "subject":
      return review(i);
    case "inspect":
      result = item;
      return review();
    case "review":
      return review();
    case "earlier":
    case "later":
      return review(reviewTopic, reviewFilter, reviewIndex + (act === "later" ? 1 : -1));
    case "delete":
    case "clear-history":
      return modal(
        act === "delete" ? "Delete this attempt?" : "Clear all history?",
        "<p>This cannot be undone. Your active attempt is unaffected.</p>" +
          actions(
            button("close", "Cancel"),
            button("remove", "Confirm deletion", "danger", 'data-index="' + i + '"'),
          ),
      );
    case "remove":
      if (item) state.history.splice(i, 1);
      else state.history = [];
      if (!state.history.some((a) => a.name === state.prefs.name)) state.prefs.name = "";
      result = null;
      save();
      return historyView();
    case "cert":
    case "certificate":
      return certificate(item || result);
    case "download":
      if (eligible(result) && state.history.includes(result)) downloadPDF($("#certificate"), result);
      return;
    case "print":
      return window.print();
  }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-do]");
  if (b)
    guard(() => {
      if (b.isConnected && (!dialog.open || dialog.contains(b)))
        action(b.dataset.do, Number(b.dataset.index));
    });
});
document.addEventListener("submit", (e) => e.preventDefault());
document.addEventListener("change", (e) => {
  const input = e.target;
  const value = +input.value;
  guard(() => {
    if (!input.isConnected) return;
    if (input.name === "answer") {
      const a = current(),
        r = a.items[a.index];
      r.pick = r.order[value];
      save();
      refresh();
    }
    if (input.id === "topic") sizes();
    if (input.id === "filter") numbers();
    if (["subject", "answers", "review-number"].includes(input.id))
      review(
        +$("#subject").value,
        +$("#answers").value,
        input.id === "review-number" ? value : 0,
        "#" + input.id,
      );
  });
});
document.addEventListener("keydown", (e) => {
  if (
    view !== "exam" ||
    dialog.open ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    e.shiftKey ||
    e.repeat ||
    e.target.closest("input,textarea,select,[contenteditable]")
  )
    return;
  if (/^[1-4]$/.test(e.key)) document.querySelectorAll("input[name=answer]")[+e.key - 1].click();
  else {
    const act = { ArrowRight: "next", ArrowLeft: "prev", f: "flag", F: "flag" }[e.key];
    if (!act) return;
    $('[data-do="' + act + '"]').click();
  }
  e.preventDefault();
});
window.addEventListener("storage", (e) => {
  if (e.key === key || e.key === null) sync();
});
window.addEventListener("pageshow", () => {
  sync();
  tick();
});
document.addEventListener("visibilitychange", () => {
  sync();
  tick();
});
if (current() && !expire()) exam();
else if (!view) home();
setInterval(tick, 500);
