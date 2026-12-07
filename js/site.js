(function () {
  "use strict";
  var EMAIL = "upthecycle@aol.com";
  var KEY = "utc-cart";
  var all = window.PRODUCTS || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var find = function (id) { return all.find(function (p) { return p.id === id; }); };
  var money = function (p) { return p.price == null ? "Price coming soon" : "$" + p.price; };
  var img = function (name, size) { return "images/" + name + "-" + size + ".jpg"; };

  /* ---------- cart: every piece is one of one, so there are no quantities ---------- */
  var memory = [];
  function read() {
    try { memory = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { /* storage off: keep in memory */ }
    if (!Array.isArray(memory)) memory = [];
    return memory.filter(function (id) { var p = find(id); return p && !p.sold; });
  }
  function write(ids) {
    memory = ids;
    try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch (e) { /* as above */ }
    drawCart();
  }

  var cart = document.createElement("dialog");
  cart.className = "cart";
  cart.setAttribute("aria-labelledby", "cart-title");
  cart.innerHTML = '<div class="cart-head"><h2 id="cart-title">Your cart</h2><button class="text-button" data-close>Close</button></div><div class="cart-body"></div>';
  document.body.appendChild(cart);

  function drawCart() {
    var items = read().map(find);
    document.querySelectorAll("[data-count]").forEach(function (n) { n.textContent = items.length; });
    var body = $(".cart-body", cart);
    if (!items.length) {
      body.innerHTML = '<p>Nothing in here yet.</p><a class="button" href="shop.html">Browse the shop</a>';
    } else {
      var priced = items.every(function (p) { return p.price != null; });
      var total = items.reduce(function (n, p) { return n + (p.price || 0); }, 0);
      body.innerHTML = '<ul class="cart-list">' + items.map(function (p) {
        return '<li><img src="' + img(p.images[0], 700) + '" alt="" width="72" height="90"><div><a href="product.html?id=' + p.id + '">' + p.name + "</a><span>" + money(p) +
          '</span><button class="text-button" data-remove="' + p.id + '" aria-label="Remove ' + p.name + '">Remove</button></div></li>';
      }).join("") + "</ul>" + (priced ? '<p class="cart-total"><span>Total</span><span>$' + total + "</span></p>" : "") +
        '<p>Online checkout is on its way. For now, send Hailey your picks to buy them.</p><a class="button" href="custom.html?about=shop#inquire">Send my picks</a>';
    }
    document.querySelectorAll("[data-add]").forEach(function (b) {
      b.textContent = read().indexOf(b.dataset.add) > -1 ? "View in cart" : "Add to cart";
    });
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-cart],[data-close],[data-remove],[data-add]");
    if (e.target === cart) { cart.close(); return; }
    if (!t) return;
    if (t.hasAttribute("data-close")) cart.close();
    else if (t.dataset.remove) { write(read().filter(function (id) { return id !== t.dataset.remove; })); $("[data-close]", cart).focus(); }
    else {
      if (t.dataset.add && read().indexOf(t.dataset.add) < 0) write(read().concat(t.dataset.add));
      drawCart();
      if (!cart.open) cart.showModal();
    }
  });
  window.addEventListener("storage", drawCart);

  /* ---------- product grids ---------- */
  function card(p) {
    return '<li><a class="piece" href="product.html?id=' + p.id + '"><span class="piece-photo"><img loading="lazy" src="' + img(p.images[0], 700) + '" alt="" width="525" height="700">' +
      (p.sold ? '<span class="sold">Sold</span>' : "") + '</span><span class="piece-name">' + p.name + '</span><span class="piece-price">' + money(p) + "</span></a></li>";
  }
  var featured = $("[data-featured]");
  if (featured) featured.innerHTML = featured.dataset.featured.split(" ").map(find).filter(Boolean).map(card).join("");

  var grid = $("[data-grid]");
  if (grid) {
    var show = function (type) {
      var list = all.filter(function (p) { return type === "all" || p.type === type; });
      grid.innerHTML = list.map(card).join("");
      $("[data-status]").textContent = list.length + (list.length === 1 ? " piece" : " pieces");
      document.querySelectorAll("[data-filter]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.filter === type)); });
    };
    document.querySelectorAll("[data-filter]").forEach(function (b) { b.addEventListener("click", function () { show(b.dataset.filter); }); });
    show("all");
  }

  /* ---------- single piece ---------- */
  var detail = $("[data-product]");
  if (detail) {
    var p = find(new URLSearchParams(location.search).get("id"));
    if (!p) {
      detail.innerHTML = '<div class="product-text"><h1>We can’t find that piece</h1><p>It may have gone to its new home.</p><a class="button" href="shop.html">Back to the shop</a></div>';
    } else {
      document.title = p.name + " | Up The Cycle";
      detail.innerHTML = '<div class="product-photos">' + p.images.map(function (n, i) {
        return '<img src="' + img(n, 1500) + '" alt="' + p.name + (p.images.length > 1 ? (i ? ", front" : ", back") : "") + '">';
      }).join("") + '</div><div class="product-text"><h1>' + p.name + '</h1><p class="product-price">' + money(p) + "</p><p>" + p.about + "</p>" +
        (p.size ? "<p>Size " + p.size + "</p>" : "") + "<p>One of one. When it’s gone, it’s gone.</p>" +
        (p.sold ? '<p><strong>Sold.</strong></p><a class="button" href="custom.html">Ask for something like it</a>' : '<button class="button" data-add="' + p.id + '">Add to cart</button>') +
        '<p class="give-note">10% of profits currently go to <a href="https://protecttheporkie.com">Protect the Porkie</a>.</p></div>';
    }
  }

  /* ---------- inquiry form: opens the visitor's email app with everything filled in ---------- */
  var form = $("[data-inquiry]");
  if (form) {
    var kind = form.elements.about;
    var sync = function () {
      form.querySelectorAll("[data-for]").forEach(function (n) {
        var on = n.dataset.for === kind.value;
        n.hidden = !on;
        n.querySelectorAll("input").forEach(function (i) { i.disabled = !on; });
      });
    };
    var want = new URLSearchParams(location.search).get("about");
    if (want && Array.from(kind.options).some(function (o) { return o.value === want; })) kind.value = want;
    if (want === "shop" && read().length) {
      form.elements.message.value = "I'd love to buy:\n" + read().map(function (id) { return "- " + find(id).name; }).join("\n") + "\n";
    }
    kind.addEventListener("change", sync);
    sync();
    document.querySelectorAll("[data-pick]").forEach(function (a) {
      a.addEventListener("click", function () { kind.value = a.dataset.pick; sync(); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements, lines = ["Name: " + f.name.value, "Email: " + f.email.value];
      if (!f.date.disabled && f.date.value) lines.push("Event date: " + f.date.value);
      if (!f.place.disabled && f.place.value) lines.push("Event location: " + f.place.value);
      var subject = kind.options[kind.selectedIndex].text + " inquiry from " + f.name.value;
      var url = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n") + "\n\n" + f.message.value);
      var note = $("[data-sent]");
      note.hidden = false;
      note.focus();
      window.location.href = url;
    });
  }

  drawCart();
})();
