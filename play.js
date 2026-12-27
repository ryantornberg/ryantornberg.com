// Turns the page's own drawings into ones you can play, step and tap. No library.
// It finds each box by the words inside it, so the wide and the phone drawing share one script.
// Nothing moves until a button is pressed. With no script the drawings show as they are.
{
const FIGS = {
  "fig-2": { runs: {
    "A clean commit": [
      ["Systems register", "", "The register lists every outside system we call."],
      ["Architecture model", "drawn", "The model is drawn from the register. It is plain text in the repository, and every call in it names the class of data it carries."],
      ["Commit gate, again in CI", "check", "On every commit the gate checks the model against the register, and CI checks it again."],
      ["Network map|Diagrams in the docs|Impact lookup", "trunk map docs impact", "All three views are generated from the model. Nobody edits them by hand."]],
    "An unregistered system": [
      ["Architecture model", "", "Someone adds a call to a system that is not in the register."],
      ["!Commit gate, again in CI", "check", "The gate finds it and stops the commit. An unclassified call or a stale diagram stops here too."]] } },
  "fig-3": { runs: {
    "A delivery": [
      ["Delivery app", "", "The app sends each completed delivery, with its version."],
      ["Mobile API", "app", "The API saves the delivery before anything else, then answers the app."],
      ["Delivery processor", "proc", "A background service validates it with the logic for that app version."],
      ["Pharmacy database", "post", "It is added or updated in one transaction, so there are no doubles."]],
    "A failed post": [
      ["Delivery app", "", "The app sends each completed delivery, with its version."],
      ["Mobile API", "app", "The API saves the delivery first. From here on, a failure cannot lose it."],
      ["Delivery processor", "proc", "The delivery is invalid, or the post to the pharmacy fails."],
      ["!Error on the delivery", "fail", "The delivery is kept with its error, to be pulled up and resolved."]],
    "From a partner": [
      ["Partner delivery company", "", "A partner delivery company sends its deliveries through the same API."],
      ["Mobile API", "partner", "They are saved first, like any other delivery."],
      ["Delivery processor", "proc", "The same background service validates them."],
      ["Pharmacy database", "post", "They reach the pharmacy the same way."]] } },
  "fig-4": { runs: {
    "One round of agent work": [
      ["Plan, decisions marked", "", "Each decision that waits for me is marked, with a recommendation."],
      ["Agents build", "e1", "Agents build slice by slice, and each slice is checked. Some of it runs overnight."],
      ["Bounded review loop", "e2", "Three fix rounds, then a freeze. Nothing is merged."],
      ["Draft and report", "e3", "I get a draft pull request and a report of what happened."],
      ["My decision", "e4", "I publish it, redirect it or stop it."],
      ["Agents build", "e5", "The agents carry on to the next decision."]] } } };
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const ICONS = { Back: "M18 5v14L8 12zM6 5h2v14H6z", Play: "M8 5v14l11-7z", Pause: "M7 5h4v14H7zM13 5h4v14h-4z", Next: "M6 5v14l10-7zM16 5h2v14h-2z" };
// Only the path's shape changes, so a press that lands during a step is never lost.
const face = (b, name, what) => {
  if (!b.firstChild) b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path/></svg>';
  b.querySelector("path").setAttribute("d", ICONS[name]); b.setAttribute("aria-label", what ? `${name}: ${what}` : name);
};
const inside = (r, t) => { const n = k => +r.getAttribute(k), x = +t.getAttribute("x"), y = +t.getAttribute("y"); return x > n("x") && x < n("x") + n("width") && y > n("y") && y < n("y") + n("height"); };

for (const [id, { runs }] of Object.entries(FIGS)) {
  const fig = document.getElementById(id), boxes = [], edges = [...fig.querySelectorAll("[data-e]")];
  for (const svg of fig.querySelectorAll("svg")) {
    svg.setAttribute("role", "group");
    for (const r of svg.querySelectorAll("rect")) {
      const words = [...svg.querySelectorAll("text")].filter(t => inside(r, t));
      const name = words.filter(t => t.getAttribute("font-weight")).map(t => t.textContent).join(" ");
      r.classList.add("box"); words.forEach(t => t.classList.add("in"));
      r.tabIndex = 0; r.setAttribute("role", "button"); r.setAttribute("aria-label", name);
      boxes.push({ name, parts: [r, ...words] });
      r.addEventListener("click", () => tap(name));
      r.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tap(name); } });
    }
  }
  let run = Object.keys(runs)[0], at = -1, timer = 0;
  const bar = el("div", "player"), seg = el("div", "seg tray"), row = el("div", "ctl"), say = el("p", "say");
  say.setAttribute("aria-live", "polite");
  const back = el("button", "step btn quiet icon"), play = el("button", "go btn icon"), next = el("button", "step btn quiet icon"), dots = el("span", "dots"), what = el("b"), about = el("span", "about");
  face(back, "Back"); face(next, "Next");
  const names = Object.keys(runs);
  if (names.length > 1) for (const n of names) { const b = el("button", "", n); b.onclick = () => { run = n; at = 0; start(); }; seg.append(b); }
  about.append(what, dots); row.append(back, play, next, about); bar.append(...(names.length > 1 ? [seg] : []), row, say); fig.querySelector(".plate").after(bar);

  function show(step, last) {
    const [who, lines, text] = step || ["", "", ""];
    const bad = who[0] === "!", on = who.replace("!", "").split("|"), lit = lines.split(" ");
    const seen = step && !last ? runs[run].slice(0, at).flatMap(s => s[0].replace("!", "").split("|")) : [];
    fig.classList.toggle("live", !!step); fig.classList.toggle("bad", bad); fig.classList.toggle("moving", !!timer);
    for (const b of boxes) for (const p of b.parts) { p.classList.toggle("on", !!step && on.includes(b.name)); p.classList.toggle("seen", seen.includes(b.name)); }
    for (const e of edges) e.classList.toggle("on", !!step && e.dataset.e.split(" ").some(k => k && lit.includes(k)));
    say.textContent = text;
    [...seg.children].forEach(b => b.setAttribute("aria-pressed", b.textContent === run));
    dots.textContent = at < 0 ? "" : `${at + 1} of ${runs[run].length}`;
    back.disabled = at < 1; next.disabled = at >= runs[run].length - 1;
    what.textContent = run; face(play, timer ? "Pause" : "Play", run);
    // On a phone a drawing is taller than the screen: bring the lit box into view, unless the reader has moved on.
    const box = step && boxes.find(b => on.includes(b.name) && b.parts[0].getClientRects().length), at_ = bar.getBoundingClientRect();
    if (box && at_.top < innerHeight && at_.bottom > 0) box.parts[0].scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
  }
  const stop = () => { clearInterval(timer); timer = 0; };
  const draw = () => show(at < 0 ? null : runs[run][at]);
  function start() {
    stop(); if (at < 0 || at >= runs[run].length - 1) at = 0;
    timer = setInterval(() => { at++; if (at >= runs[run].length - 1) stop(); draw(); }, 2600); draw();
  }
  function tap(name) {
    stop();
    const has = r => runs[r].findIndex(s => s[0].replace("!", "").split("|").includes(name));
    if (has(run) < 0) run = names.find(r => has(r) >= 0) || run;
    at = has(run); draw();
  }
  play.onclick = () => timer ? (stop(), draw()) : start();
  back.onclick = () => { stop(); at--; draw(); };
  next.onclick = () => { stop(); at++; draw(); };
  draw();
}

// The timeline: drag through the years.
const JOBS = [[1999, "City of Tucson"], [2012, "Ephibian"], [2020, "iFIT"], [2022, "RedSail Technologies"]];
const fig = document.getElementById("fig-1"), NS = "http://www.w3.org/2000/svg";
const pins = [...fig.querySelectorAll("svg.fig-wide,svg.fig-tall")].map(s => { const l = document.createElementNS(NS, "line"); l.setAttribute("class", "pin"); s.append(l); return [l, s.classList.contains("fig-tall")]; });
const bar = el("div", "player years"), year = el("b"), slide = el("input"), say = el("p", "say");
Object.assign(slide, { type: "range", min: 1999, max: 2026, step: 1, id: "year" }); slide.setAttribute("aria-label", "Year"); slide.value = 2026;
const top_ = el("div", "ctl"); top_.append(year, slide); bar.append(top_, say); fig.querySelector(".plate").after(bar);
const paint = () => {
  const y = +slide.value, i = JOBS.findLastIndex(j => y >= j[0]);
  const did = ["writing code", y >= 2012 && "leading architecture", y >= 2020 && "managing people"].filter(Boolean);
  const list = did.length > 1 ? did.slice(0, -1).join(", ") + " and " + did.at(-1) : did[0];
  year.textContent = y; say.textContent = `${JOBS[i][1]}: ${list}.`; slide.setAttribute("aria-valuetext", `${y}, ${say.textContent}`);
  for (const [l, tall] of pins) { const p = 8 + (y - 1999 + .5) * (tall ? 12.4 : 36); for (const [k, v] of Object.entries({ x1: p, x2: p, y1: 4, y2: tall ? 132 : 124 })) l.setAttribute(k, v); }
};
slide.addEventListener("input", paint); paint();
}
