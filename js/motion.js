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
    scenes.halves = Array.from(trip.querySelectorAll(".zip .half"));
    scenes.closed = trip.querySelector(".zip .closed");
    scenes.inner = trip.querySelector(".zip .in");
    scenes.seams = Array.from(trip.querySelectorAll(".zip .seam"));
    scenes.pull = trip.querySelector(".zip .pull");
    scenes.dusk = trip.querySelector(".dusk");
    scenes.thread = trip.querySelector(".thread");
    scenes.spool = trip.querySelector(".thread svg");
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
    /* 0 to 1.7: a thread runs from Hailey's shirt to a zipper pull, the pull slides down, and the landscape opens like a jacket */
    if (seen(S.sky, t < 1.7)) {
      words(S.sky, t, -2, -1, .12, .6);
      var reel = at(t, [[.08, 0], [.55, 1]]), gone = at(t, [[.62, 1], [.85, 0]]);
      put(S.thread, "transform", "translate3d(0," + (100 * (1 - reel)).toFixed(2) + "%,0)");
      put(S.spool, "transform", "translate3d(0," + (-100 * (1 - reel)).toFixed(2) + "%,0)");
      put(S.thread, "opacity", gone.toFixed(3));
      var show = at(t, [[.35, 0], [.55, 1]]).toFixed(3);
      S.seams.forEach(function (n) { put(n, "opacity", show); });
      var p = at(t, [[.6, 10], [1.3, 108]]);            /* where the pull is, in % of the frame's height */
      var turn = at(t, [[.6, 0], [1.3, 11], [1.7, 22]]), out = at(t, [[1.25, 0], [1.7, 64]]);
      var grow = (1 + Math.sin(turn * Math.PI / 180) * 2.2).toFixed(4);
      S.halves.forEach(function (n, i) {
        var d = i ? 1 : -1;
        put(n, "transform", "translate3d(" + (d * out).toFixed(2) + "%,0,0) translateY(" + p.toFixed(2) + "%) rotate(" + (d * turn).toFixed(3) + "deg) scale(" + grow + ") translateY(" + (-p).toFixed(2) + "%)");
      });
      put(S.closed, "transform", "translate3d(0," + p.toFixed(2) + "%,0)");
      put(S.inner, "transform", "translate3d(0," + (-p).toFixed(2) + "%,0)");
      put(S.pull, "opacity", (+show * at(t, [[1.15, 1], [1.3, 0]])).toFixed(3));
      put(S.pull, "transform", "translate3d(-50%," + ((p - 10) / 8.5 * 100).toFixed(2) + "%,0) scale(" + at(t, [[.35, .6], [.6, 1]]).toFixed(3) + ")");
      put(S.dusk, "opacity", at(t, [[.6, 1], [1.1, 0]]).toFixed(3));
      put(S.person, "transform", "translate3d(0," + at(t, [[1.0, 0], [1.6, 105]]).toFixed(2) + "%,0)");
    }
    /* inside: the fabrics, which part to show the heart painting */
    if (seen(S.cloth, t > .55 && t < 2.85)) {
      S.strips.forEach(function (n, i) {
        var x = at(t, [[2.1 + i * .04, 0], [2.8, i < 2 ? -205 : 205]]);
        put(n, "transform", "translate3d(" + x.toFixed(2) + "%,0,0)");
      });
      words(S.cloth, t, 1.5, 1.72, 1.95, 2.15);
    }
    if (seen(S.heart, t > 2.05 && t < 3.75)) {
      put(S.heart.plate, "transform", "scale(" + at(t, [[2.05, 1.14], [2.85, 1], [3.75, 1.04]]).toFixed(4) + ")");
      words(S.heart, t, 2.55, 2.8, 3.15, 3.4);
    }
    if (seen(S.sewing, t > 3.35 && t < 5.2)) {
      put(S.sewing.n, "transform", "translate3d(0," + at(t, [[3.35, 100], [3.85, 0]]).toFixed(2) + "%,0)");
      put(S.sewing.plate, "transform", "scale(" + at(t, [[3.35, 1.28], [5.2, 1]]).toFixed(4) + ")");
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
