"use strict";
// Rows are subjects, columns are Intermediate, Advanced and Expert.
// Each cell supplies exactly two thirds of its questions to a full exam.
const allocation = [
  [3, 6, 3],
  [3, 6, 6],
  [3, 12, 6],
  [3, 9, 3],
  [3, 9, 3],
  [3, 6, 6],
  [6, 12, 6],
  [3, 6, 3],
  [3, 6, 3],
  [0, 3, 6],
];
const levels = ["intermediate", "advanced", "expert"];
const formats = ["concept", "scenario", "code", "troubleshooting", "data", "reading"];
const byId = new Map(bank.map((q) => [q.id, q]));
const cells = allocation.flatMap((row, i) =>
  row.map((size, j) => ({
    size,
    quota: (size * 2) / 3,
    pool: bank.filter((q) => q.category === i + 1 && q.difficulty === levels[j]),
  })),
);
const duration = 7200000;
function shuffle(list) {
  const result = list.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function draw(previous) {
  const used = new Set(previous?.items.map((r) => r.id));
  const groups = cells.map(({ pool, quota }) => {
    const order = shuffle(pool);
    return { quota, pool: [...order.filter((q) => !used.has(q.id)), ...order.filter((q) => used.has(q.id))] };
  });
  // Reserve one slot per format, using augmenting paths if two formats
  // compete for the last slot of a cell. No random retry loop.
  const slots = shuffle(groups.flatMap((g) => Array(g.quota).fill(g))).map((group) => ({ group }));
  function reserve(format, seen) {
    for (const slot of slots) {
      if (seen.has(slot) || !slot.group.pool.some((q) => q.format === format)) continue;
      seen.add(slot);
      if (!slot.format || reserve(slot.format, seen)) {
        slot.format = format;
        return true;
      }
    }
    return false;
  }
  for (const f of shuffle(formats)) if (!reserve(f, new Set())) throw Error("Infeasible format quotas");
  const selected = slots
    .filter((s) => s.format)
    .map(({ format, group }) => {
      group.quota--;
      return group.pool.splice(
        group.pool.findIndex((q) => q.format === format),
        1,
      )[0];
    });
  return shuffle(selected.concat(groups.flatMap((g) => g.pool.slice(0, g.quota))));
}
function start({ practice, topic, size, timed, name }, previous) {
  const list = practice
    ? shuffle(bank.filter((q) => !topic || q.category === topic)).slice(0, size)
    : draw(previous);
  const started = Date.now();
  return {
    id:
      "DE29-" +
      Array.from(crypto.getRandomValues(new Uint8Array(8)), (n) => n.toString(16).padStart(2, "0"))
        .join("")
        .toUpperCase(),
    practice,
    name: practice ? "" : name,
    started,
    deadline: !practice && timed ? started + duration : null,
    ended: null,
    index: 0,
    items: list.map((q) => ({
      id: q.id,
      order: shuffle(q.options.map((o) => o.id)),
      pick: null,
      flag: false,
    })),
  };
}
function status(item) {
  return item.pick === null
    ? "Unanswered"
    : item.pick === byId.get(item.id).correctOptionId
      ? "Correct"
      : "Incorrect";
}
function grade(n) {
  return [
    [95, "S", "Outstanding"],
    [90, "A", "Excellent"],
    [80, "B", "Very Good"],
    [70, "C", "Good"],
    [60, "D", "Satisfactory"],
    [50, "E", "Pass"],
    [0, "F", "Failed"],
  ]
    .find((g) => n >= g[0])
    .slice(1);
}
function analyze(a) {
  const subjects = allocation.map((_, i) => ({ category: i + 1, correct: 0, total: 0, lessons: new Set() }));
  let correct = 0,
    blank = 0,
    flagged = 0;
  for (const r of a.items) {
    const q = byId.get(r.id),
      subject = subjects[q.category - 1];
    subject.total++;
    q.relatedLessons.forEach((n) => subject.lessons.add(n));
    if (status(r) === "Correct") {
      correct++;
      subject.correct++;
    }
    if (r.pick === null) blank++;
    if (r.flag) flagged++;
  }
  const total = a.items.length;
  const ranked = subjects
    .filter((s) => s.total)
    .sort((a, b) => a.correct * b.total - b.correct * a.total || a.category - b.category);
  return {
    correct,
    blank,
    flagged,
    total,
    wrong: total - correct - blank,
    percent: Math.round((100 * correct) / total),
    ranked,
  };
}
function complete(a, now = Date.now()) {
  const ended = Math.max(a.started, Math.min(now, a.deadline ?? Infinity));
  return {
    ...a,
    ended,
    score: analyze(a).correct,
    items: a.items.map((r) => ({ ...r, order: r.order.slice() })),
  };
}
function eligible(a) {
  return (
    !!a?.ended && !a.practice && a.items.length === 100 && a.score >= 50 && a.score === analyze(a).correct
  );
}
function valid(a, done) {
  if (
    !a ||
    typeof a.id !== "string" ||
    !/^DE29-[0-9A-F]{16}$/.test(a.id) ||
    typeof a.practice !== "boolean" ||
    typeof a.name !== "string" ||
    a.name.length > 100 ||
    !Number.isSafeInteger(a.started) ||
    a.started <= 0 ||
    a.started > 8640000000000000 - duration ||
    !(a.deadline === null || (!a.practice && a.deadline === a.started + duration)) ||
    !Array.isArray(a.items) ||
    !Number.isInteger(a.index) ||
    a.index < 0 ||
    a.index >= a.items.length ||
    (a.practice ? a.items.length > 50 : a.items.length !== 100)
  )
    return false;
  const seen = new Set();
  for (const r of a.items) {
    const q = byId.get(r?.id);
    if (
      !q ||
      seen.has(r.id) ||
      typeof r.flag !== "boolean" ||
      !Array.isArray(r.order) ||
      r.order.length !== 4 ||
      !q.options.every((o) => r.order.includes(o.id)) ||
      !(r.pick === null || r.order.includes(r.pick))
    )
      return false;
    seen.add(r.id);
  }
  if (!a.practice && cells.some((g) => g.pool.filter((q) => seen.has(q.id)).length !== g.quota)) return false;
  return done
    ? Number.isSafeInteger(a.ended) &&
        a.ended >= a.started &&
        a.ended <= (a.deadline ?? 8640000000000000) &&
        a.score === analyze(a).correct
    : a.ended === null;
}
