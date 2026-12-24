// The layered figure: four checkboxes choose which connections it draws.
// Without this script the figure shows every connection, which is also how it starts.
// A box with no connection left on recedes to the muted color and is never hidden.
// When one layer is left on, its lines take the accent.
(function () {
  var figure = document.querySelector("[data-layers]");
  if (!figure) return;
  var controls = figure.querySelector(".layer-controls");
  var boxes = [].slice.call(controls.querySelectorAll("input"));
  var marks = [].slice.call(figure.querySelectorAll("svg [data-layer]"));
  function paint() {
    var on = boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.value; });
    marks.forEach(function (m) {
      var shown = m.getAttribute("data-layer").split(" ").some(function (l) { return on.indexOf(l) >= 0; });
      m.classList.toggle("is-off", !shown);
    });
    figure.classList.toggle("is-one", on.length === 1);
  }
  controls.addEventListener("change", paint);
  controls.hidden = false;
  paint(); // a browser may restore the boxes after a reload
})();
