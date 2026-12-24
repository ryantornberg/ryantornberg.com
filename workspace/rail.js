// Section navigation for a long page. One list of sections, shown two ways:
// a rail beside the text on wide screens, and a "Sections" button that opens
// the same list as a menu on narrower ones. Both start with "Top".
// The workspace guide's pages carry the list in their own HTML, because it covers every page of the guide.
// On other pages it is built here from the numbered sections.
// Without this script the fixed link still works: it goes to the contents or the top.
(function () {
  var rail = document.querySelector(".rail");
  if (!rail) return;
  var written = rail.querySelector("ol");
  var items = [].map.call(document.querySelectorAll("section.sec[id]"), function (sec) {
    var n = sec.querySelector(".n");
    var num = n ? n.textContent : "";
    return { n: num, text: sec.querySelector("h2, h3").textContent.replace(num, "").trim(), href: "#" + sec.id };
  });

  var secs = [];
  function entry(href, label) {
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.className = "part-name";
    a.href = href;
    a.textContent = label;
    li.appendChild(a);
    return li;
  }
  // Called once for the rail and once for the menu.
  function build() {
    if (written) return written.cloneNode(true);
    var top = document.createElement("ol");
    top.appendChild(entry("#top", "Top"));
    var li = document.createElement("li");
    li.className = "flat";
    var inner = document.createElement("ol");
    items.forEach(function (it) {
      var item = document.createElement("li");
      item.innerHTML = '<span class="n"></span><a></a>';
      item.firstChild.textContent = it.n;
      item.lastChild.textContent = it.text;
      item.lastChild.href = it.href;
      inner.appendChild(item);
    });
    li.appendChild(inner);
    top.appendChild(li);
    return top;
  }
  // Remembers which rows stand for a section of this page, to mark the current one.
  function track(list) {
    [].forEach.call(list.querySelectorAll('ol ol a[href^="#"]'), function (a) {
      secs.push({ el: document.querySelector(a.getAttribute("href")), item: a.parentNode, part: a.closest("ol").parentNode });
    });
  }
  if (!written) rail.appendChild(build());
  track(rail);

  // The fixed link becomes a button that opens the same list, where the browser supports it.
  var back = document.querySelector(".to-contents");
  if (back && "popover" in HTMLElement.prototype) {
    var menu = document.createElement("nav");
    menu.id = "jump";
    menu.className = "jump";
    menu.setAttribute("popover", "");
    menu.setAttribute("aria-label", "Jump to a section");
    menu.appendChild(build());
    track(menu);
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) menu.hidePopover(); });
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = back.className;
    btn.textContent = "Sections";
    btn.setAttribute("popovertarget", "jump");
    // A click only opens the menu. It closes on a choice, on Escape or on a click elsewhere.
    btn.setAttribute("popovertargetaction", "show");
    back.replaceWith(btn);
    btn.after(menu);
    back = btn;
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
  }

  var edge = document.querySelector(".cover");
  var queued = false;
  function paint() {
    queued = false;
    var past = edge ? edge.getBoundingClientRect().bottom < 60 : true;
    rail.classList.toggle("on", past);
    if (back) back.classList.toggle("on", past);
    var cur = null;
    secs.forEach(function (s) { if (s.el.getBoundingClientRect().top < 160) cur = s.el; });
    secs.forEach(function (s) { s.item.classList.remove("cur"); s.part.classList.remove("cur"); });
    secs.forEach(function (s) { if (s.el === cur) { s.item.classList.add("cur"); s.part.classList.add("cur"); } });
  }
  addEventListener("scroll", function () { if (!queued) { queued = true; requestAnimationFrame(paint); } }, { passive: true });
  addEventListener("resize", paint);
  paint();
})();
