// The Sections button on a long page. It opens the page's list of sections, and marks the current one.
// The workspace guide's pages carry the list in their own HTML, because it covers every page of the guide.
// On other pages it is built here from the numbered sections. The list starts with "Top".
// Without this script the button is a link: to the guide's contents, or to the top.
(function () {
  var menu = document.getElementById("jump");
  var link = document.querySelector(".to-contents");
  if (!menu || !link || !("popover" in HTMLElement.prototype)) return;

  if (!menu.querySelector("ol")) {
    var list = document.createElement("ol");
    list.innerHTML = '<li><a class="part-name" href="#top">Top</a></li><li><ol></ol></li>';
    [].forEach.call(document.querySelectorAll("section.sec[id]"), function (sec) {
      var num = sec.querySelector(".n") ? sec.querySelector(".n").textContent : "";
      var item = document.createElement("li");
      item.innerHTML = '<span class="n"></span><a></a>';
      item.firstChild.textContent = num;
      item.lastChild.textContent = sec.querySelector("h2, h3").textContent.replace(num, "").trim();
      item.lastChild.href = "#" + sec.id;
      list.querySelector("ol").appendChild(item);
    });
    menu.appendChild(list);
  }
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) menu.hidePopover(); });

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = link.className;
  btn.textContent = "Sections";
  btn.setAttribute("popovertarget", "jump");
  // A click only opens the menu. It closes on a choice, on Escape or on a click elsewhere.
  btn.setAttribute("popovertargetaction", "show");
  link.replaceWith(btn);
  btn.after(menu);
  // With a mouse, resting on the button opens the menu, and leaving both closes it.
  // Touch and keyboard still open it with a tap or Enter.
  var leaving = null;
  function over(e) {
    if (e.pointerType !== "mouse") return;
    clearTimeout(leaving);
    if (!menu.matches(":popover-open")) menu.showPopover();
  }
  function out(e) {
    if (e.pointerType !== "mouse") return;
    clearTimeout(leaving);
    leaving = setTimeout(function () { if (menu.matches(":popover-open")) menu.hidePopover(); }, 300);
  }
  [btn, menu].forEach(function (el) {
    el.addEventListener("pointerenter", over);
    el.addEventListener("pointerleave", out);
  });

  // The rows that stand for a section of this page, to mark the current one.
  var rows = [].map.call(menu.querySelectorAll('ol ol a[href^="#"]'), function (a) {
    return { section: document.querySelector(a.getAttribute("href")), item: a.parentNode };
  });
  var queued = false;
  function paint() {
    queued = false;
    var now = null;
    rows.forEach(function (r) { if (r.section.getBoundingClientRect().top < 160) now = r; });
    rows.forEach(function (r) { r.item.classList.toggle("cur", r === now); });
  }
  addEventListener("scroll", function () { if (!queued) { queued = true; requestAnimationFrame(paint); } }, { passive: true });
  addEventListener("resize", paint);
  paint();
})();
