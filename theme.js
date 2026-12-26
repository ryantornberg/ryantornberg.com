// The Settings panel: which theme to show. System follows the device and is the default.
// A choice is stored, and an inline line in each page's <head> applies it before first paint, so it never flashes.
// Without this script the Settings button stays hidden and the page follows the device.
(function () {
  var root = document.documentElement;
  var open = document.querySelector("[data-settings]");
  var panel = document.getElementById("settings");
  if (!open || !panel || !("popover" in HTMLElement.prototype)) return;
  var choices = [].slice.call(panel.querySelectorAll("[data-theme-choice]"));

  function paint() {
    var now = root.dataset.theme || "system";
    choices.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.themeChoice === now)); });
  }
  choices.forEach(function (b) {
    b.addEventListener("click", function () {
      var theme = b.dataset.themeChoice;
      if (theme === "system") delete root.dataset.theme; else root.dataset.theme = theme;
      try { if (theme === "system") localStorage.removeItem("theme"); else localStorage.setItem("theme", theme); } catch (e) {}
      paint();
    });
  });
  // The panel opens under its button, with their right edges in line.
  panel.addEventListener("beforetoggle", function (e) {
    if (e.newState !== "open") return;
    var at = open.getBoundingClientRect();
    panel.style.top = at.bottom + scrollY + 8 + "px";
    panel.style.right = root.clientWidth - at.right + "px";
  });
  addEventListener("resize", function () { if (panel.matches(":popover-open")) panel.hidePopover(); });
  open.hidden = false;
  paint();
})();
