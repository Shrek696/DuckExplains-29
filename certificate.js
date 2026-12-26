"use strict";
// Inline copies of the local SVG artwork keep the canvas origin-clean on file URLs.
const duckArt = [
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOTkyIiBoZWlnaHQ9Ijk5MiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2aWV3Qm94PSItNCAtNCAyNDggMjQ4Ij48cmVjdCB4PSItNCIgeT0iLTQiIHdpZHRoPSIyNDgiIGhlaWdodD0iMjQ4IiByeD0iNTQiLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwIDgpIj48cGF0aCBkPSJNMjIgOTZDMjIgODQgMzQgODIgNDIgOTJDNTggMTEwIDg0IDExMiAxMDQgMTAwQzg4IDc2IDk2IDMwIDE0MCAyOEMxODQgMjggMTk4IDY4IDE4MiA5OEMyMTAgMTIyIDIwNiAxNzQgMTYwIDE5MkMxMDQgMjEwIDI4IDE4OCAyMiA5NloiIGZpbGw9IiNmZmQ5MWEiLz48cGF0aCBkPSJNMjQgMTIwQzYwIDE3NiAxNTAgMTg0IDE5OCAxMzhDMTk2IDE2NCAxODQgMTgzIDE2MCAxOTJDMTA4IDIxMCAzOCAxOTIgMjQgMTIwWiIgb3BhY2l0eT0iLjE3Ii8+PHBhdGggZD0iTTE4MCA3MkMyMDAgNjYgMjIwIDcyIDIyNCA4MkMyMTIgOTQgMTkyIDk2IDE3OCA5MloiIGZpbGw9IiNmZjhhMWYiLz48cGF0aCBkPSJNMTEyIDU0TDE5NiA1NEwxOTIgNzRDMTg4IDg0IDE3MiA4NCAxNjYgNzBMMTYwIDY2TDE1NCA3MEMxNTAgODggMTI4IDg4IDEyNCA3MkwxMjIgNjJMMTEyIDYwWiIgZmlsbD0iIzBiMGQxNCIgc3Ryb2tlPSIjMGIwZDE0IiBzdHJva2Utd2lkdGg9IjQiLz48cGF0aCBkPSJNMTMyIDc2TDE0MCA2ME0xNzQgNzRMMTgxIDYwIiBzdHJva2U9IiMzZmQ4ZmYiIHN0cm9rZS13aWR0aD0iNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9nPjwvc3ZnPg0K",
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxNDI0IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0ODAgMzU2IiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IlRoZSB5ZWxsb3cgZHVjayBpbiBzdW5nbGFzc2VzIHdlYXJzIGEgZ3JhZHVhdGlvbiBjYXAgYW5kIGEgZ29sZCBtZWRhbCBiZXNpZGUgYSBzdGFjayBvZiBib29rcyB3aXRoIGEgZGlwbG9tYSBvbiB0b3AiPgo8ZWxsaXBzZSBjeD0iMTY4IiBjeT0iMzQ0IiByeD0iMTI2IiByeT0iMTAiIGZpbGw9IiMxODE4MTgiLz48ZWxsaXBzZSBjeD0iMzg2IiBjeT0iMzQ0IiByeD0iODgiIHJ5PSIxMCIgZmlsbD0iIzE4MTgxOCIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKC04IDU0KSBzY2FsZSgxLjQ2KSI+PHBhdGggZD0iTTIyIDk2QzIyIDg0IDM0IDgyIDQyIDkyQzU4IDExMCA4NCAxMTIgMTA0IDEwMEM4OCA3NiA5NiAzMCAxNDAgMjhDMTg0IDI4IDE5OCA2OCAxODIgOThDMjEwIDEyMiAyMDYgMTc0IDE2MCAxOTJDMTA0IDIxMCAyOCAxODggMjIgOTZaIiBmaWxsPSIjZmZkNDNiIi8+PHBhdGggZD0iTTI0IDEyMEM2MCAxNzYgMTUwIDE4NCAxOTggMTM4QzE5NiAxNjQgMTg0IDE4MyAxNjAgMTkyQzEwOCAyMTAgMzggMTkyIDI0IDEyMFoiIGZpbGw9IiMwMDAiIG9wYWNpdHk9Ii4xNyIvPjxwYXRoIGQ9Ik02NiAxMzRDODQgMTE2IDEyNiAxMTYgMTQyIDEzOEMxMzAgMTY4IDg2IDE3MiA2NiAxMzRaIiBmaWxsPSIjMDAwIiBvcGFjaXR5PSIuMTMiLz48cGF0aCBkPSJNMTgwIDcyQzIwMCA2NiAyMjAgNzIgMjI0IDgyQzIxMiA5NCAxOTIgOTYgMTc4IDkyWiIgZmlsbD0iI2ZmOGExZiIvPjxwYXRoIGQ9Ik0xODIgODRDMTk4IDg2IDIxMiA4NSAyMjQgODJDMjEyIDk0IDE5MiA5NiAxNzggOTJaIiBmaWxsPSIjYzk1YTAwIi8+CjxwYXRoIGQ9Ik0xMTIgNTRMMTk2IDU0TDE5MiA3NEMxODggODQgMTcyIDg0IDE2NiA3MEwxNjAgNjZMMTU0IDcwQzE1MCA4OCAxMjggODggMTI0IDcyTDEyMiA2MkwxMTIgNjBaIiBmaWxsPSIjMGIwZDE0IiBzdHJva2U9IiMwYjBkMTQiIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjxwYXRoIGQ9Ik0xMzIgNzZMMTQwIDYwTTE3NCA3NEwxODEgNjAiIHN0cm9rZT0iIzNmZDhmZiIgc3Ryb2tlLXdpZHRoPSI1IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMTE2IDEwNEwxNTYgMTQ2TDE2NiAxMzhMMTI4IDk4WiIgZmlsbD0iIzU0YmFmZiIvPjxwYXRoIGQ9Ik0xODYgMTA0TDE2MCAxNDZMMTUwIDEzOEwxNzYgOThaIiBmaWxsPSIjMmY4ZmQwIi8+PGNpcmNsZSBjeD0iMTU4IiBjeT0iMTU0IiByPSIxOCIgZmlsbD0iI2ZmZDQzYiIgc3Ryb2tlPSIjMGIwZDE0IiBzdHJva2Utd2lkdGg9IjQiLz48cGF0aCBkPSJNMTQ2IDE2MEExMyAxMyAwIDAgMCAxNzAgMTYwIiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iNCIgb3BhY2l0eT0iLjIiLz48cGF0aCBkPSJNMTU4IDE0M0wxNjEuMzAwIDE1MC4yMDBMMTY5IDE1MUwxNjMuMjAwIDE1Ni4yMDBMMTY1IDE2NEwxNTggMTYwTDE1MSAxNjRMMTUyLjgwMCAxNTYuMjAwTDE0NyAxNTFMMTU0LjcwMCAxNTAuMjAwWiIgZmlsbD0iIzBiMGQxNCIvPjxnIHRyYW5zZm9ybT0icm90YXRlKC02IDE0MiAzMCkiPjxwYXRoIGQ9Ik0xMDAgMjJWNDRRMTQyIDU4IDE4NCA0NFYyMloiIGZpbGw9IiMyNDI2MmQiIHN0cm9rZT0iIzY2NmI3OCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PHBhdGggZD0iTTE0MiAtMTRMMjE2IDE0TDE0MiA0MEw2OCAxNFoiIGZpbGw9IiMyNDI2MmQiIHN0cm9rZT0iIzY2NmI3OCIgc3Ryb2tlLXdpZHRoPSI1IiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PHBhdGggZD0iTTg2IDEzTDE0MiAtOCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgb3BhY2l0eT0iLjM1Ii8+PHBhdGggZD0iTTE0MiAxM1ExMDQgMTQgODYgMjVWNDgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZDQzYiIgc3Ryb2tlLXdpZHRoPSI1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48ZWxsaXBzZSBjeD0iMTQyIiBjeT0iMTMiIHJ4PSI4IiByeT0iNC41MDAiIGZpbGw9IiNmZmQ0M2IiLz48cGF0aCBkPSJNNzkgNDhIOTNMOTYgNzJINzZaIiBmaWxsPSIjZmZkNDNiIi8+PHBhdGggZD0iTTgzIDU2VjcwTTg5IDU2VjcwIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMi41MDAiIG9wYWNpdHk9Ii4zIi8+PC9nPjwvZz48cGF0aCBkPSJNNDYwIDMxMEgzMjZRMzEyIDMxMCAzMTIgMzI1UTMxMiAzNDAgMzI2IDM0MEg0NjAiIGZpbGw9IiNiNzk0ZmYiLz48cGF0aCBkPSJNNDU2IDMxNkgzMjlRMzIwIDMxNiAzMjAgMzI1UTMyMCAzMzQgMzI5IDMzNEg0NTZaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTM0MiAzMjJINDQ4TTM0MiAzMjhINDQ4IiBzdHJva2U9IiNiOWJjYzQiIHN0cm9rZS13aWR0aD0iMiIvPjxwYXRoIGQ9Ik0zMTUgMzMyUTMxOCAzNDAgMzI2IDM0MEg0NjBWMzM1SDMyNlEzMTkgMzM1IDMxNSAzMzJaIiBmaWxsPSIjMDAwIiBvcGFjaXR5PSIuMiIvPjxwYXRoIGQ9Ik00NTQgMjgwSDMzOFEzMjQgMjgwIDMyNCAyOTVRMzI0IDMxMCAzMzggMzEwSDQ1NCIgZmlsbD0iIzQ1ZWRhYSIvPjxwYXRoIGQ9Ik00NTAgMjg2SDM0MVEzMzIgMjg2IDMzMiAyOTVRMzMyIDMwNCAzNDEgMzA0SDQ1MFoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMzU0IDI5Mkg0NDJNMzU0IDI5OEg0NDIiIHN0cm9rZT0iI2I5YmNjNCIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTMyNyAzMDJRMzMwIDMxMCAzMzggMzEwSDQ1NFYzMDVIMzM4UTMzMSAzMDUgMzI3IDMwMloiIGZpbGw9IiMwMDAiIG9wYWNpdHk9Ii4yIi8+PHBhdGggZD0iTTQ1NCAyNTBIMzMwUTMxNiAyNTAgMzE2IDI2NVEzMTYgMjgwIDMzMCAyODBINDU0IiBmaWxsPSIjNTRiYWZmIi8+PHBhdGggZD0iTTQ1MCAyNTZIMzMzUTMyNCAyNTYgMzI0IDI2NVEzMjQgMjc0IDMzMyAyNzRINDUwWiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0zNDYgMjYySDQ0Mk0zNDYgMjY4SDQ0MiIgc3Ryb2tlPSIjYjliY2M0IiBzdHJva2Utd2lkdGg9IjIiLz48cGF0aCBkPSJNMzE5IDI3MlEzMjIgMjgwIDMzMCAyODBINDU0VjI3NUgzMzBRMzIzIDI3NSAzMTkgMjcyWiIgZmlsbD0iIzAwMCIgb3BhY2l0eT0iLjIiLz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgtOCAzODggMjIyKSI+PHJlY3QgeD0iMzIyIiB5PSIyMDQiIHdpZHRoPSIxMzIiIGhlaWdodD0iMzciIHJ4PSIxMCIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0zMjIgMjI5UTM4OCAyMzkgNDU0IDIyOVYyMzFRNDU0IDI0MSA0NDQgMjQxSDMzMlEzMjIgMjQxIDMyMiAyMzFaIiBmaWxsPSIjMDAwIiBvcGFjaXR5PSIuMTUiLz48ZWxsaXBzZSBjeD0iNDUxIiBjeT0iMjIyLjUwMCIgcng9IjkiIHJ5PSIxOC41MDAiIGZpbGw9IiNiOWJjYzQiLz48cGF0aCBkPSJNNDUxIDIxMlE0NTcgMjIyIDQ1MSAyMzEiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzdkODc5OCIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cmVjdCB4PSIzNzYiIHk9IjIwMiIgd2lkdGg9IjE3IiBoZWlnaHQ9IjQxIiBmaWxsPSIjZmY3MTcxIi8+PHBhdGggZD0iTTM4MiAyMzhMMzcyIDI2MkwzODMgMjU4TDM4OCAyNjdMMzkxIDIzOFoiIGZpbGw9IiNmZjcxNzEiLz48Y2lyY2xlIGN4PSIzODUiIGN5PSIyMjMiIHI9IjEzIiBmaWxsPSIjZmZkNDNiIiBzdHJva2U9IiMwYjBkMTQiIHN0cm9rZS13aWR0aD0iMyIvPjwvZz4KPC9zdmc+Cg==",
];
async function paint(canvas, a) {
  const images = await Promise.all(
    duckArt.map(
      (src) =>
        new Promise((resolve, reject) => {
          const image = new Image();
          image.onload = () => resolve(image);
          image.onerror = reject;
          image.src = src;
        }),
    ),
  );
  await Promise.all([document.fonts.load('400 64px "Lilita One"'), document.fonts.load("600 64px Outfit")]);
  canvas.width = 3508;
  canvas.height = 2480;
  const c = canvas.getContext("2d");
  c.scale(2, 2);
  const gold = "#916319",
    ink = "#16223a",
    muted = "#47536b";
  function label(
    text,
    y,
    size,
    color = ink,
    font = "600 SIZEpx Outfit, Arial, sans-serif",
    x = 877,
    width = 1440,
  ) {
    c.fillStyle = color;
    c.font = font.replace("SIZE", size);
    c.textAlign = "center";
    c.fillText(text, x, y, width);
  }
  c.fillStyle = "#fffdf6";
  c.fillRect(0, 0, 1754, 1240);
  for (const [gap, width, color] of [
    [22, 15, ink],
    [45, 3, gold],
    [58, 1, gold],
  ]) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.strokeRect(gap, gap, 1754 - gap * 2, 1240 - gap * 2);
  }
  for (const x of [58, 1696])
    for (const y of [58, 1182]) {
      c.save();
      c.translate(x, y);
      c.rotate(Math.PI / 4);
      c.fillStyle = gold;
      c.fillRect(-13, -13, 26, 26);
      c.restore();
    }
  c.drawImage(images[0], 654, 93, 76, 76);
  label("DUCKEXPLAINS", 149, 48, ink, '400 SIZEpx "Lilita One",sans-serif', 932);
  label("Certificate of Completion", 291, 110, ink, "bold SIZEpx Georgia, serif");
  label("ULTIMATE IT FINAL EXAM", 368, 42, gold);
  label("Presented to", 457, 32, muted);
  const name = a.name || "Independent learner";
  c.font = "italic 76px Georgia, serif";
  const size = Math.min(76, (76 * 1390) / Math.max(1, c.measureText(name).width));
  if (size < 40) {
    const chars = Array.from(name);
    let at = Math.floor(chars.length / 2);
    const space = chars.slice(at - 8, at + 8).indexOf(" ");
    if (space >= 0) at += space - 8;
    [chars.slice(0, at), chars.slice(at)].forEach((line, i) =>
      label(line.join("").trim(), 518 + i * 53, 48, ink, "italic SIZEpx Georgia, serif"),
    );
  } else label(name, 555, size, ink, "italic SIZEpx Georgia, serif");
  c.fillStyle = "#bd9749";
  c.fillRect(316, 595, 1122, 2);
  label("This certificate recognizes the successful completion of the DuckExplains", 665, 34, muted);
  label("Ultimate IT Final Exam, covering fundamental and advanced concepts", 713, 34, muted);
  label("in modern information technology.", 761, 34, muted);
  label(a.score + " / 100     ·     " + a.score + "%     ·     Grade " + grade(a.score)[0], 864, 56);
  label(date(a.ended), 942, 38, gold);
  label("Attempt " + a.id, 1002, 27, muted);
  const w = Math.min(277, (211 * images[1].width) / images[1].height);
  c.drawImage(images[1], 1435 - w / 2, 814, w, (w * images[1].height) / images[1].width);
  label("Independent educational achievement.", 1090, 26, muted);
  label("This certificate is not an accredited academic qualification.", 1128, 26, muted);
}
// A single JPEG XObject preserves the browser's shaping and font fallback.
// Offsets in the cross-reference table count bytes, including the binary stream.
function downloadPDF(canvas, a) {
  const bytes = Uint8Array.from(atob(canvas.toDataURL("image/jpeg", 0.97).split(",")[1]), (c) =>
    c.charCodeAt(0),
  );
  const parts = [],
    offsets = [0];
  let length = 0;
  function put(data) {
    const chunk = typeof data === "string" ? new TextEncoder().encode(data) : data;
    parts.push(chunk);
    length += chunk.length;
  }
  function object(content, stream) {
    const id = offsets.length;
    offsets.push(length);
    put(id + " 0 obj\n<< " + content + (stream ? " /Length " + stream.length : "") + " >>\n");
    if (stream) {
      put("stream\n");
      put(stream);
      put("\nendstream\n");
    }
    put("endobj\n");
  }
  put("%PDF-1.4\n%\u00ff\u00ff\u00ff\u00ff\n");
  object("/Type /Catalog /Pages 2 0 R");
  object("/Type /Pages /Kids [3 0 R] /Count 1");
  object(
    "/Type /Page /Parent 2 0 R /MediaBox [0 0 841.89 595.28] /Resources << /XObject << /Cert 4 0 R >> >> /Contents 5 0 R",
  );
  object(
    "/Type /XObject /Subtype /Image /ColorSpace /DeviceRGB /BitsPerComponent 8 /Width " +
      canvas.width +
      " /Height " +
      canvas.height +
      " /Filter /DCTDecode",
    bytes,
  );
  object("", "q 841.89 0 0 595.28 0 0 cm /Cert Do Q");
  object(
    "/Title (DuckExplains - Ultimate IT Final Exam) /Subject (" +
      a.id +
      " - " +
      a.score +
      "/100 - Grade " +
      grade(a.score)[0] +
      " - " +
      date(a.ended) +
      ")",
  );
  const xref = length;
  put("xref\n0 7\n0000000000 65535 f \n");
  for (const offset of offsets.slice(1)) put(String(offset).padStart(10, "0") + " 00000 n \n");
  put("trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n" + xref + "\n%%EOF\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob(parts, { type: "application/pdf" }));
  link.download = "DuckExplains-Final-Exam-Certificate.pdf";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}
