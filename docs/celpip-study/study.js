(function () {
  var KEY = "celpip-study-v1";
  var boxes = Array.prototype.slice.call(document.querySelectorAll("input[data-step]"));
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { saved = {}; }

  /* Keep the progress strip right under the top bar */
  var top = document.querySelector(".top");
  var strip = document.querySelector(".sp-strip");
  function setTop() {
    var t = top ? top.offsetHeight : 0, s = strip ? strip.offsetHeight : 0;
    if (top) document.documentElement.style.setProperty("--top-h", t + "px");
    document.documentElement.style.setProperty("--stick-h", (t + s + 16) + "px");
  }
  setTop();
  window.addEventListener("resize", setTop);

  var countEl = document.getElementById("sp-count");
  var fill = document.getElementById("sp-fill");
  var bar = document.querySelector(".sp-bar");

  function sectionOf(el) { var s = el.closest("section.band"); return s ? s.id : null; }

  function update() {
    var done = 0, perDone = {}, perTotal = {};
    boxes.forEach(function (b) {
      var id = sectionOf(b);
      perTotal[id] = (perTotal[id] || 0) + 1;
      if (b.checked) { done++; perDone[id] = (perDone[id] || 0) + 1; }
      var li = b.closest("li");
      if (li && li.parentElement && li.parentElement.classList.contains("tasks")) li.classList.toggle("is-done", b.checked);
    });
    var total = boxes.length, pct = total ? Math.round(done / total * 100) : 0;
    countEl.textContent = done + " of " + total;
    fill.style.width = pct + "%";
    bar.setAttribute("aria-valuenow", pct);
    Array.prototype.forEach.call(document.querySelectorAll("[data-progress-for]"), function (el) {
      var id = el.getAttribute("data-progress-for");
      el.textContent = (perDone[id] || 0) + " of " + (perTotal[id] || 0) + " done";
    });
  }

  boxes.forEach(function (b) {
    b.checked = !!saved[b.getAttribute("data-step")];
    b.addEventListener("change", function () {
      saved[b.getAttribute("data-step")] = b.checked ? 1 : 0;
      if (!b.checked) delete saved[b.getAttribute("data-step")];
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
      update();
    });
  });
  update();

  var reset = document.getElementById("sp-reset");
  if (reset) reset.addEventListener("click", function () {
    if (!boxes.some(function (b) { return b.checked; })) return;
    if (!window.confirm("Clear every tick on this page?")) return;
    saved = {};
    boxes.forEach(function (b) { b.checked = false; });
    try { localStorage.removeItem(KEY); } catch (e) {}
    update();
  });

  /* Show a section at once when the menu jumps to it, then land again after late layout changes. */
  function showSection(id) {
    var sec = id && document.getElementById(id);
    if (!sec) return;
    Array.prototype.forEach.call(sec.querySelectorAll(".rv, .rvs"), function (el) { el.classList.add("in"); });
  }
  window.addEventListener("hashchange", function () { showSection(location.hash.slice(1)); });
  if (location.hash) {
    showSection(location.hash.slice(1));
    window.addEventListener("load", function () {
      setTop();
      var sec = document.getElementById(location.hash.slice(1));
      if (sec) sec.scrollIntoView({ behavior: "auto" });
    });
  }

  /* First video link on this page stays a watch link. Later copies point back to it. */
  var seenYt = {};
  Array.prototype.forEach.call(document.querySelectorAll("a[data-yt]"), function (a) {
    var id = a.getAttribute("data-yt");
    if (!seenYt[id]) { seenYt[id] = a; return; }
    var first = seenYt[id];
    var label = first.getAttribute("data-yt-label") || "the first link";
    var dup = document.createElement("a");
    dup.className = "yt-dup";
    dup.href = "#" + (first.closest("li") && first.closest("li").id ? first.closest("li").id : first.id);
    dup.textContent = "Duplicate: same video as " + label + ", watch once";
    a.replaceWith(dup);
  });

  /* Reveals for study-only blocks (home.js covers labels, stats, task rows and headings). */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;
  var sel = ".todo, .steps li, .plan li, .sets li, .clinic-card, .tpl, .mx-wrap, .link-row, .note";
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      io.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  Array.prototype.forEach.call(document.querySelectorAll(sel), function (el) {
    var i = 0, s = el.previousElementSibling;
    while (s && i < 5) { if (s.matches && s.matches(sel)) i++; s = s.previousElementSibling; }
    el.style.setProperty("--rv-delay", (i * 0.07).toFixed(2) + "s");
    el.classList.add("rvs");
    io.observe(el);
  });
})();
