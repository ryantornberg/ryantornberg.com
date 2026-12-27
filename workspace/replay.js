// Stepped figures: step through one a press at a time.
// Used by the recorded-run figure and by the overview sheet. Each is an element marked data-replay
// that holds its own controls (.replay-controls) and items marked data-n="3", or data-n="1 8" for
// an item that belongs to more than one step.
// A figure with a Play button (data-replay-play) also moves on by itself once Play is pressed, until its last step.
// Without this script each figure shows everything, which is also how it starts.
// Nothing moves until a button is pressed.
(function () {
  var ICONS = { Back: "M18 5v14L8 12zM6 5h2v14H6z", Play: "M8 5v14l11-7z", Pause: "M7 5h4v14H7zM13 5h4v14h-4z", Next: "M6 5v14l10-7zM16 5h2v14h-2z" };
  // Only the path's shape changes, so a press that lands during a step is never lost.
  function face(button, name, what) {
    if (!button.firstChild) button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path/></svg>';
    button.querySelector("path").setAttribute("d", ICONS[name]);
    button.setAttribute("aria-label", what ? name + ": " + what : name);
  }
  [].forEach.call(document.querySelectorAll("[data-replay]"), function (box) {
    var controls = box.querySelector(".replay-controls");
    var items = [].slice.call(box.querySelectorAll("[data-n]"));
    if (!controls || !items.length) return;
    function steps(el) { return el.getAttribute("data-n").split(" ").map(Number); }
    var last = Math.max.apply(null, items.map(function (el) { return Math.max.apply(null, steps(el)); }));
    var play = controls.querySelector("[data-replay-play]");
    var all = controls.querySelector("[data-replay-all]");
    var mode = controls.querySelector("[data-replay-mode]");
    var back = controls.querySelector("[data-replay-back]");
    var next = controls.querySelector("[data-replay-next]");
    var status = controls.querySelector("[data-replay-status]");
    var names = (box.getAttribute("data-step-names") || "").split("|");
    var step = null; // null shows everything
    var timer = 0;

    function paint() {
      items.forEach(function (el) {
        var ns = steps(el);
        el.classList.toggle("is-pending", step !== null && ns.every(function (n) { return n > step; }));
        el.classList.toggle("is-current", step !== null && ns.indexOf(step) >= 0);
      });
      box.classList.toggle("is-stepping", step !== null);
      if (mode) {
        mode.textContent = step === null ? "Step through the two runs" : "Show every step";
        back.hidden = next.hidden = step === null;
      }
      if (play) {
        face(play, timer ? "Pause" : "Play", controls.querySelector("[data-replay-what]").textContent);
        all.hidden = step === null;
      }
      back.disabled = step === null || step <= 1;
      next.disabled = step !== null && step >= last;
      var name = step !== null && names[step - 1] ? ": " + names[step - 1] : "";
      status.textContent = step === null ? "" : "Step " + step + " of " + last + name;
    }
    function stop() { clearInterval(timer); timer = 0; }
    if (mode) mode.addEventListener("click", function () { step = step === null ? 1 : null; paint(); });
    if (play) {
      play.addEventListener("click", function () {
        if (timer) { stop(); paint(); return; }
        if (step === null || step >= last) step = 1;
        timer = setInterval(function () { step += 1; if (step >= last) stop(); paint(); }, 2600);
        paint();
      });
      // The button hides itself, so the focus goes back to Play.
      all.addEventListener("click", function () { stop(); step = null; paint(); play.focus(); });
    }
    back.addEventListener("click", function () { stop(); if (step > 1) step -= 1; paint(); });
    next.addEventListener("click", function () { stop(); if (step < last) step += 1; paint(); });
    face(back, "Back");
    face(next, "Next");
    controls.hidden = false;
    paint();
  });
})();
