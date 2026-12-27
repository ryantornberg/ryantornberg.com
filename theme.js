// The bulb in the menu: light or dark. Until it is pressed, the page follows the device.
// A press that brings the page back to the device's own theme forgets the choice, so the page follows the device again.
// Any other choice is stored, and an inline line in each page's <head> applies it before first paint, so it never flashes.
// Without this script the bulb stays hidden.
(function () {
  var root = document.documentElement;
  var bulb = document.querySelector("[data-theme-toggle]");
  var device = matchMedia("(prefers-color-scheme:dark)");
  if (!bulb) return;
  bulb.addEventListener("click", function () {
    var dark = root.dataset.theme ? root.dataset.theme !== "dark" : !device.matches;
    var same = dark === device.matches;
    if (same) delete root.dataset.theme; else root.dataset.theme = dark ? "dark" : "light";
    try { if (same) localStorage.removeItem("theme"); else localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });
  bulb.hidden = false;
})();
