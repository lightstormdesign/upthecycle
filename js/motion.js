/* Drifting cut-outs, and the scroll journey on Home. One loop for the page: it reads scroll once a frame, writes only what changed, and stops when everything has settled.
   <span class="float" data-depth="30">: a bigger depth moves further. */
(function () {
  "use strict";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var floats = Array.from(document.querySelectorAll(".float")).map(function (n) { return { n: n, depth: +n.dataset.depth || 20, mid: 0, on: false, last: "" }; });
  var trip = document.querySelector("[data-journey]");
  if (!floats.length && !trip) return;
  var mouse = 0, mx = 0, y = scrollY, frame = 0, before = 0, high = innerHeight;

  /* ---------- the journey: t counts "units" of scroll, and at() reads a value off a list of [t, value] stops ---------- */
  var top0 = 0, unit = 1, last = new Map(), scenes = {};
  if (trip) {
    trip.classList.add("live");
    ["sky", "heart", "cloth", "sewing", "wall"].forEach(function (k) { var n = trip.querySelector(".s-" + k); scenes[k] = { n: n, plate: n.querySelector(".plate"), words: n.querySelector(".words") }; });
    scenes.person = trip.querySelector(".person");
    scenes.strips = Array.from(trip.querySelectorAll(".strips div"));
    scenes.jacket = trip.querySelector(".turn .coat");
    scenes.napkin = trip.querySelector(".turn .napkin");
  }
  function at(t, stops) {
    if (t <= stops[0][0]) return stops[0][1];
    for (var i = 1; i < stops.length; i++) if (t < stops[i][0]) {
      var a = stops[i - 1], b = stops[i], k = (t - a[0]) / (b[0] - a[0]);
      return a[1] + (b[1] - a[1]) * k * k * (3 - 2 * k);
    }
    return stops[stops.length - 1][1];
  }
  function put(n, key, value) {
    var was = last.get(n); if (!was) last.set(n, was = {});
    if (was[key] !== value) n.style[key] = was[key] = value;
  }
  function seen(s, on) { put(s.n, "visibility", on ? "visible" : "hidden"); return on; }
  function words(s, t, a, b, c, d) {
    var o = at(t, [[a, 0], [b, 1], [c, 1], [d, 0]]);
    put(s.words, "opacity", o.toFixed(3));
    put(s.words, "visibility", o > .02 ? "inherit" : "hidden");
    put(s.words, "transform", "translate3d(0," + at(t, [[a, 46], [b, 0], [c, 0], [d, -60]]).toFixed(1) + "px,0)");
  }
  function travel(t) {
    var S = scenes;
    if (seen(S.sky, t < 1.25)) {
      put(S.sky.plate, "transform", "scale(" + at(t, [[0, 1], [1.25, 1.22]]).toFixed(4) + ")");
      put(S.person, "transform", "scale(" + at(t, [[0, 1], [1.25, 3.4]]).toFixed(4) + ")");
      words(S.sky, t, -2, -1, .12, .6);
    }
    if (seen(S.heart, t > .7 && t < 3)) {
      put(S.heart.n, "opacity", at(t, [[.7, 0], [1.2, 1]]).toFixed(3));
      put(S.heart.plate, "transform", "scale(" + at(t, [[.7, 1.45], [1.45, 1], [1.95, 1.04], [2.9, 4.6]]).toFixed(4) + ")");
      words(S.heart, t, 1.15, 1.45, 1.9, 2.15);
    }
    if (seen(S.cloth, t > 2.2 && t < 4.35)) {
      S.strips.forEach(function (n, i) {
        var y = at(t, [[2.2 + i * .09, i % 2 ? -104 : 104], [2.65 + i * .09, 0]]);
        var x = at(t, [[3.55, 0], [4.35, i < 2 ? -205 : 205]]);
        put(n, "transform", "translate3d(" + x.toFixed(2) + "%," + y.toFixed(2) + "%,0)");
      });
      words(S.cloth, t, 2.8, 3.05, 3.4, 3.65);
    }
    if (seen(S.sewing, t > 3.5 && t < 5.2)) {
      put(S.sewing.plate, "transform", "scale(" + at(t, [[3.5, 1.28], [5.2, 1]]).toFixed(4) + ")");
      words(S.sewing, t, 3.95, 4.25, 4.6, 4.9);
    }
    if (seen(S.wall, t > 4.6)) {
      put(S.wall.n, "transform", "translate3d(0," + at(t, [[4.6, 100], [5.15, 0]]).toFixed(2) + "%,0)");
      var k = at(t, [[5.1, 0], [5.75, 1]]);
      put(S.napkin, "transform", "translate3d(" + (-34 * (1 - k)).toFixed(1) + "%," + (-6 * (1 - k)).toFixed(1) + "%,0) rotate(" + (-11 * (1 - k)).toFixed(2) + "deg) scale(" + (1 + 1.05 * (1 - k)).toFixed(3) + ")");
      put(S.napkin, "opacity", at(t, [[5.72, 1], [5.95, 0]]).toFixed(3));
      put(S.jacket, "opacity", at(t, [[5.2, 0], [5.6, 1]]).toFixed(3));
    }
  }

  function measure() {
    high = innerHeight;
    if (trip) { top0 = trip.getBoundingClientRect().top + scrollY; unit = (trip.offsetHeight - trip.firstElementChild.offsetHeight) / 6.1; }
    floats.forEach(function (f) { var b = f.n.parentNode.getBoundingClientRect(); f.mid = b.top + scrollY + b.height / 2; });
    wake();
  }
  function tick(now) {
    var gap = Math.min(400, now - (before || now - 16)); before = now;
    frame = 0;
    var goal = scrollY;
    y += (goal - y) * (1 - Math.exp(-gap / 85)); mx += (mouse - mx) * (1 - Math.exp(-gap / 190));
    if (Math.abs(goal - y) < .3) y = goal;
    if (Math.abs(mouse - mx) < .002) mx = mouse;
    if (trip) travel(Math.max(0, Math.min(6.1, (y - top0) / unit)));
    floats.forEach(function (f) {
      if (!f.on) return;
      var t = "translate3d(" + (-mx * f.depth).toFixed(1) + "px," + ((f.mid - y - high / 2) / high * f.depth * 1.6).toFixed(1) + "px,0)";
      if (t !== f.last) f.n.style.transform = f.last = t;
    });
    if (y !== goal || mx !== mouse) wake(); else before = 0;
  }
  function wake() { if (!frame) frame = requestAnimationFrame(tick); }
  var watcher = new IntersectionObserver(function (seen) {
    seen.forEach(function (s) {
      var f = floats.find(function (x) { return x.n.parentNode === s.target; });
      floats.forEach(function (x) { if (x.n.parentNode === f.n.parentNode) { x.on = s.isIntersecting; x.n.classList.toggle("on", x.on); } });
    });
    wake();
  }, { rootMargin: "120px" });
  new Set(floats.map(function (f) { return f.n.parentNode; })).forEach(function (p) { watcher.observe(p); });
  addEventListener("scroll", wake, { passive: true });
  addEventListener("resize", measure);
  addEventListener("load", measure);
  if (matchMedia("(hover: hover)").matches) addEventListener("pointermove", function (e) { mouse = e.clientX / innerWidth - .5; wake(); }, { passive: true });
  measure();
})();
