(function () {
  "use strict";
  var rail = document.querySelector("[data-rail]");
  if (!rail) return;
  var U = window.UTC;
  var calm = matchMedia("(prefers-reduced-motion: reduce)");
  var only = rail.dataset.rail ? rail.dataset.rail.split(" ") : Object.keys(window.RAIL);
  var scroller = rail.closest(".rail");
  var line = !!rail.closest(".line");   /* the clothesline: twine and wooden pins instead of the steel rail and hangers */
  var items = only.filter(U.find).map(function (id) { return Object.assign({}, U.find(id), window.RAIL[id]); });

  /* shop.html?demo fills in sample details, to show what finished pieces look like. Sample text never appears otherwise. */
  if (new URLSearchParams(location.search).has("demo")) {
    items.forEach(function (p) {
      if (p.id === "wild-things-shirt") p.sold = true;
      if (p.id === "butterfly-jacket") {
        p.size = "(sample) M"; p.measurements = "(sample) Chest 00 in, length 00 in";
        p.from = "(sample) A corduroy jacket and a tapestry"; p.found = "(sample) Thrift store, town"; p.time = "(sample) 00 hours";
        p.views = p.views.concat({ img: "butterfly-jacket", w: 1000, h: 955, label: "Before", blank: true });
      }
    });
  }

  /* margin: the shadow pictures carry 24px of blur room around a silhouette whose long side is `long` */
  function shadow(kind, long, view) {
    var m = long / Math.max(view.w, view.h), px = 24 / (view.w * m) * 100, py = 24 / (view.h * m) * 100;
    return '<img class="' + kind + '" src="images/rail/' + view.img + "-" + kind + '.webp" alt="" style="left:-' + px.toFixed(2) + "%;top:-" + py.toFixed(2) + "%;width:" + (100 + px * 2).toFixed(2) + '%">';
  }
  function hung(p, view, big, alt) {
    var fit = Math.min(1, 1.02 * view.h / view.w), hanger = p.hang === "hanger" ? "hanger" : "clips";
    var pins = p.pins || [[50, 0]], py = pins.reduce(function (n, q) { return n + q[1]; }, 0) / pins.length;
    var grip = line ? pins.map(function (q) { return '<img class="pin" src="images/rail/pin.svg" alt="" style="left:' + q[0] + "%;top:" + q[1] + '%">'; }).join("") : "";
    return '<span class="hung' + (p.sold || view.blank ? " gone" : "") + (p.bare ? " bare" : "") + '" data-hang="' + p.hang + '" style="--scale:' + p.scale + ";--ratio:" + (view.w / view.h).toFixed(4) + ";--neck:" + (view.neck || p.neck) + "%;--big:" + fit.toFixed(3) + ";--drop:" + (view.drop || p.drop || (hanger === "hanger" ? 8.4 : 11.2)) + '"><span class="lift">' +
      (line ? "" : '<img class="hanger" src="images/rail/' + hanger + '.webp" alt="" width="845" height="346">') + '<span class="cloth" style="--py:' + py.toFixed(2) + '">' + (line ? "" : shadow("shade", 150, view) + shadow("near", 300, view)) +
      '<img src="images/rail/' + view.img + (big ? "" : "-s") + '.webp" width="' + view.w + '" height="' + view.h + '" alt="' + alt + '" draggable="false">' + grip + "</span></span></span>";
  }

  rail.innerHTML = items.map(function (p, i) {
    return '<li><button class="peg" data-open="' + i + '">' + hung(p, p.views[0], false, p.about) +
      '<span class="peg-label"><b>' + p.name + "</b><span>" + (p.sold ? "Found a home" : U.money(p)) + "</span></span></button></li>";
  }).join("");
  var pegs = Array.from(rail.querySelectorAll(".peg"));

  /* The twine runs through every pin: taut across a piece, sagging between pieces, tied to a post at each end. */
  if (line) {
    var rack = rail.closest(".rack"), svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "twine"); svg.setAttribute("aria-hidden", "true");
    rack.insertBefore(svg, rack.firstChild);
    var lay = function () {
      var box = rack.getBoundingClientRect(), pts = [];
      rail.querySelectorAll(".pin").forEach(function (n) {
        var r = n.getBoundingClientRect();
        pts.push({ x: r.left + r.width / 2 - box.left, y: r.top + r.height * .3 - box.top, of: n.closest("li") });
      });
      if (!pts.length) return;
      pts.sort(function (a, b) { return a.x - b.x; });
      var pad = parseFloat(getComputedStyle(rail).paddingLeft) || 40, y0 = pts[0].y - pts[0].y * .04;
      var post = [Math.max(12, pad * .35), box.width - Math.max(12, pad * .35)];
      var all = [{ x: post[0], y: y0 }].concat(pts, [{ x: post[1], y: y0 }]), d = "M" + all[0].x.toFixed(1) + " " + all[0].y.toFixed(1);
      for (var i = 1; i < all.length; i++) {
        var a = all[i - 1], b = all[i];
        if (a.of && a.of === b.of) { d += "L" + b.x.toFixed(1) + " " + b.y.toFixed(1); continue; }
        var sag = Math.min(70, (b.x - a.x) * .13) + 4;
        d += "Q" + ((a.x + b.x) / 2).toFixed(1) + " " + (Math.max(a.y, b.y) + sag).toFixed(1) + " " + b.x.toFixed(1) + " " + b.y.toFixed(1);
      }
      svg.setAttribute("viewBox", "0 0 " + box.width.toFixed(0) + " " + box.height.toFixed(0));
      svg.setAttribute("width", box.width.toFixed(0)); svg.setAttribute("height", box.height.toFixed(0));
      var stake = function (x) { return '<rect class="post" x="' + (x - 7).toFixed(1) + '" y="' + (y0 - 14).toFixed(1) + '" width="14" height="' + (box.height - y0 + 14).toFixed(1) + '" rx="3"/>'; };
      svg.innerHTML = '<defs><linearGradient id="stake" x1="0" x2="1"><stop offset="0" stop-color="#5b3d22"/><stop offset=".45" stop-color="#9a7148"/><stop offset="1" stop-color="#4a3019"/></linearGradient></defs>' +
        '<path class="drop" d="' + d + '"/><path class="cord" d="' + d + '"/><path class="twist" d="' + d + '"/>' + stake(post[0]) + stake(post[1]);
    };
    var later = 0;
    new ResizeObserver(function () { cancelAnimationFrame(later); later = requestAnimationFrame(lay); }).observe(rack);
    if (document.fonts) document.fonts.ready.then(lay);
  }

  /* Only pieces on screen sway; the rest give their layer back. Each keeps its own time. */
  var watcher = new IntersectionObserver(function (seen) {
    seen.forEach(function (s) { s.target.querySelector(".hung").classList.toggle("on", s.isIntersecting && !s.target.querySelector(".gone")); });
  }, { root: scroller, rootMargin: "0px 80px" });
  pegs.forEach(function (b, i) {
    var h = b.querySelector(".hung");
    h.style.setProperty("--t", (3.7 + (i * 1.37) % 2.6).toFixed(2) + "s");
    h.style.setProperty("--o", "-" + ((i * 2.11) % 5).toFixed(2) + "s");
    watcher.observe(b);
  });

  document.querySelectorAll("[data-slide]").forEach(function (b) {
    b.addEventListener("click", function () { scroller.scrollBy({ left: b.dataset.slide * scroller.clientWidth * .7, behavior: calm.matches ? "auto" : "smooth" }); });
  });

  /* ---------- close-up ---------- */
  var view = document.createElement("dialog");
  view.className = "close-up" + (line ? " line" : "");
  view.setAttribute("aria-labelledby", "piece-name");
  view.innerHTML = '<button class="round shut" data-shut aria-label="Close">&times;</button><div class="close-grid"><div class="show"><div class="rod"></div><div class="spot"></div><div class="tags" role="group" aria-label="Views"></div>' +
    '<div class="moves"><button class="round" data-step="-1" aria-label="Previous piece">&larr;</button><span data-place></span><button class="round" data-step="1" aria-label="Next piece">&rarr;</button></div></div><div class="facts" aria-live="polite"></div></div>';
  document.body.appendChild(view);
  var q = function (s) { return view.querySelector(s); };
  var now = 0;

  function row(label, value) { return value ? "<div><dt>" + label + "</dt><dd>" + value + "</dd></div>" : ""; }
  function hang(p, v) {
    q(".spot").innerHTML = hung(p, v, true, p.name + ", " + v.label.toLowerCase());
    q(".spot .hung").classList.add("settle");
    view.querySelectorAll(".tag").forEach(function (t, i) { t.setAttribute("aria-pressed", String(p.views[i] === v)); });
  }
  function draw(i) {
    now = (i + items.length) % items.length;
    var p = items[now];
    q(".tags").innerHTML = p.views.length < 2 ? "" : p.views.map(function (v, n) {
      return '<button class="tag" data-view="' + n + '" style="--string:' + (n ? 1.2 : 2.6) + 'rem">' + v.label + "</button>";
    }).join("");
    q(".show").classList.toggle("tagged", p.views.length > 1);
    hang(p, p.views[0]);
    q("[data-place]").textContent = now + 1 + " / " + items.length;
    var origin = row("Made from", p.from) + row("Found", p.found) + row("Time to make", p.time);
    q(".facts").innerHTML = "<p>(1 of 1)</p><h2 id=\"piece-name\">" + p.name + '</h2><p class="price">' + (p.sold ? "Found a <em>home</em>" : U.money(p)) + "</p><p class=\"about\">" + p.about + "</p>" +
      (p.size ? "<p class=\"fit\">Size " + p.size + "</p>" : "") + (p.measurements ? "<p class=\"fit\">" + p.measurements + "</p>" : "") +
      (p.sold ? '<a class="button" href="custom.html">Ask for something like it</a>' : '<button class="button" data-add="' + p.id + '">Add to cart</button>') +
      (origin ? '<dl class="origin">' + origin + "</dl>" : "");
    q(".facts").scrollTop = 0;
    U.drawCart();
    history.replaceState(null, "", "#" + p.id);
    [1, -1].forEach(function (s) { new Image().src = "images/rail/" + items[(now + s + items.length) % items.length].views[0].img + ".webp"; });
  }
  /* The piece slides from its place on the rail to the middle, then settles with a small swing. */
  function open(i, slide) {
    var from = slide && !calm.matches && pegs[i].querySelector(".cloth").getBoundingClientRect();
    draw(i); view.showModal(); view.scrollTop = 0;
    if (!from) return;
    var spot = q(".spot"), box = spot.getBoundingClientRect(), to = spot.querySelector(".cloth").getBoundingClientRect(), k = from.width / to.width;
    spot.animate([{ transform: "translate(" + (from.left - box.left - (to.left - box.left) * k) + "px," + (from.top - box.top - (to.top - box.top) * k) + "px) scale(" + k + ")" }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.2,.8,.25,1)" });
  }

  rail.addEventListener("click", function (e) { var b = e.target.closest("[data-open]"); if (b) open(+b.dataset.open, true); });
  view.addEventListener("click", function (e) {
    if (e.target === view || e.target.closest("[data-shut]")) { view.close(); return; }
    var step = e.target.closest("[data-step]"), tag = e.target.closest("[data-view]");
    if (step) draw(now + +step.dataset.step);
    if (tag) hang(items[now], items[now].views[+tag.dataset.view]);
  });
  view.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); draw(now + (e.key === "ArrowRight" ? 1 : -1)); }
  });
  view.addEventListener("close", function () {
    q(".spot").innerHTML = "";
    history.replaceState(null, "", location.pathname + location.search);
    pegs[now].focus({ preventScroll: true });
    pegs[now].scrollIntoView({ inline: "center", block: "nearest", behavior: "auto" });
  });

  var start = null, show = q(".show");
  show.addEventListener("touchstart", function (e) { start = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
  show.addEventListener("touchend", function (e) {
    if (!start) return;
    var x = e.changedTouches[0].clientX - start[0], y = e.changedTouches[0].clientY - start[1];
    start = null;
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.4) draw(now + (x < 0 ? 1 : -1));
  }, { passive: true });

  function follow() {
    var i = items.findIndex(function (p) { return "#" + p.id === location.hash; });
    if (i < 0) return;
    document.querySelectorAll("dialog.cart[open]").forEach(function (d) { d.close(); });
    if (view.open) draw(i); else open(i);
  }
  addEventListener("hashchange", follow);
  follow();
})();
