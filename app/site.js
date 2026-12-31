/* Drone Perspective demo renderer. Each demo folder holds index.html (shared stub) + site.json. */
(function () {
  var PRESETS = {
    plumbing: ["#1F4FA0", "#163C7C", "#FFFFFF"], hvac: ["#0F6E8C", "#0A566E", "#FFFFFF"],
    landscaping: ["#2E6A39", "#22532C", "#FFFFFF"], handyman: ["#D4500B", "#AE4109", "#FFFFFF"],
    general: ["#D4500B", "#AE4109", "#FFFFFF"], electrical: ["#F2B705", "#D9A300", "#19212B"],
    cleaning: ["#0E7C78", "#0A615E", "#FFFFFF"], roofing: ["#3D4B58", "#2D3843", "#FFFFFF"],
    painting: ["#7A2E8C", "#5F236D", "#FFFFFF"], auto: ["#B3261E", "#8E1E18", "#FFFFFF"],
    pest: ["#5B6B1E", "#475417", "#FFFFFF"], moving: ["#E0620D", "#B84F09", "#FFFFFF"],
    remodeling: ["#2F4858", "#233744", "#FFFFFF"]
  };
  var DEMO = { enabled: true, by: "Drone Perspective LLC", contact_email: "DavidSpigel@droneperspective.org" };
  var PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>';

  function e(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function each(a, f) { return (a || []).map(f).join(""); }
  function meta(name, content, prop) {
    var m = document.createElement("meta"); m.setAttribute(prop ? "property" : "name", name); m.content = content; document.head.appendChild(m);
  }

  function render(d) {
    var b = d.business, demo = Object.assign({}, DEMO, d.demo || {}), p = PRESETS[d.trade] || PRESETS.general;
    var tel = "tel:" + e(b.phone_href), nm = b.short_name || b.name, gal = d.gallery || [], rev = d.reviews || [];
    var root = document.documentElement.style;
    root.setProperty("--trade", p[0]); root.setProperty("--trade-deep", p[1]); root.setProperty("--on-trade", p[2]);
    document.title = d.seo.title; meta("description", d.seo.description);
    meta("og:title", d.seo.title, 1); meta("og:description", d.seo.description, 1);
    if (d.hero.image) meta("og:image", d.hero.image, 1);
    var mail = "mailto:" + e(demo.contact_email) + "?subject=" + encodeURIComponent("Website for " + b.name);

    var h = "";
    if (demo.enabled) h += '<div class="demo-bar" role="note"><div class="wrap"><span><strong>Preview.</strong> ' + e(demo.by) + " built this for " + e(String(b.name).replace(/\.$/, "")) + ". It isn't public yet.</span><a href=\"" + mail + '">Make it yours</a></div></div>';
    h += '<header class="top"><div class="wrap"><a class="brand" href="#top">' + e(nm) + '</a><nav class="nav" aria-label="Sections"><a href="#services">Services</a>' +
      (gal.length >= 3 ? '<a href="#work">Work</a>' : "") + (rev.length ? '<a href="#reviews">Reviews</a>' : "") +
      '<a href="#contact">Contact</a></nav><a class="btn btn-trade" href="' + tel + '">' + PHONE + '<span class="lbl">Call </span><span class="hnum">' + e(b.phone) + "</span></a></div></header>";

    h += '<main id="top"><section class="hero"><div class="wrap"><div><h1>' + e(d.hero.headline) + '</h1><p class="sub">' + e(d.hero.sub) + '</p><div class="ctas"><a class="btn btn-trade" href="' + tel + '">' + PHONE + "Call " + e(b.phone) +
      '</a><a class="btn btn-ghost" href="#contact">Request a quote</a></div><ul class="facts">' +
      (b.rating ? '<li><span class="stars" aria-hidden="true">★★★★★</span><span><b>' + e(b.rating) + "</b> from " + e(b.review_count) + (b.review_count == 1 ? " Google review" : " Google reviews") + "</span></li>" : "") +
      (b.area_label ? "<li>" + e(b.area_label) + "</li>" : "") + "</ul></div>" +
      (d.hero.image ? '<figure class="hero-photo" style="margin:0"><img src="' + e(d.hero.image) + '" alt="' + e(d.hero.image_alt || "") + '" fetchpriority="high" referrerpolicy="no-referrer"></figure>'
        : '<div class="hero-panel" aria-hidden="true"><span>' + d.services.slice(0, 3).map(function (s) { return e(s.name); }).join(".<br>") + ".</span></div>") +
      "</div></section>";

    h += '<section class="door" aria-label="Call ' + e(b.name) + '"><div class="wrap"><p class="name paint">' + e(b.name) + '</p><p class="what paint d2">' + e(d.door.line) +
      '</p><a class="num paint" href="' + tel + '">' + e(b.phone) + "</a>" +
      ((d.door.badges || []).length ? '<p class="foot">' + each(d.door.badges, function (x) { return "<span>" + e(x) + "</span>"; }) + "</p>" : "") + "</div></section>";

    h += '<section class="sec" id="services"><div class="wrap ticket"><div class="sec-head"><h2>' + e(d.services_intro.title) + "</h2><p>" + e(d.services_intro.body) + '</p></div><ul class="items">' +
      each(d.services, function (s) { return '<li><span class="box" aria-hidden="true"></span><div><h3>' + e(s.name) + "</h3>" + (s.desc ? "<p>" + e(s.desc) + "</p>" : "") + "</div></li>"; }) + "</ul></div></section>";

    if (gal.length >= 3) h += '<section class="sec alt" id="work"><div class="wrap"><div class="sec-head"><h2>Recent work</h2>' + (d.gallery_note ? "<p>" + e(d.gallery_note) + "</p>" : "") + '</div><div class="gallery">' +
      each(gal, function (g) { return '<figure><img src="' + e(g) + '" alt="Work by ' + e(b.name) + '" loading="lazy" referrerpolicy="no-referrer"></figure>'; }) + "</div>" +
      (demo.enabled ? '<p class="credit">Photos shown are from this business\'s public Google listing and get swapped for your own originals at launch.</p>' : "") + "</div></section>";

    if (rev.length) h += '<section class="sec" id="reviews"><div class="wrap"><div class="reviews-top"><div class="sec-head"><h2>What customers say</h2></div>' +
      (b.rating ? '<div class="score"><b>' + e(b.rating) + '</b><span><span class="stars" aria-hidden="true">★★★★★</span><br>' + e(b.review_count) + (b.review_count == 1 ? " review" : " reviews") + " on Google</span></div>" : "") +
      '</div><div class="quotes">' + each(rev.slice(0, 3), function (r) { return "<blockquote><p>“" + e(r.text) + "”</p><footer>" + e(r.author) + "</footer></blockquote>"; }) + "</div></div></section>";

    h += '<section class="sec alt"><div class="wrap"><div class="sec-head"><h2>How it works</h2></div><ol class="steps">' +
      each(d.steps, function (s) { return "<li><h3>" + e(s.title) + "</h3><p>" + e(s.body) + "</p></li>"; }) + "</ol></div></section>";

    h += '<section class="sec" id="contact"><div class="wrap split"><div><h2>' + e(d.contact.title) + '</h2><p style="margin-top:1rem;color:var(--ink-soft);font-size:1.1rem">' + e(d.contact.body) + "</p>" +
      ((d.areas || []).length ? '<ul class="areas">' + each(d.areas, function (a) { return "<li>" + e(a) + "</li>"; }) + "</ul>" : "") +
      ((d.hours || []).length ? '<table class="hours" aria-label="Opening hours">' + each(d.hours, function (x) { return '<tr data-day="' + e(x.day) + '"><td>' + e(x.day) + "</td><td>" + e(x.hours) + "</td></tr>"; }) + "</table>" : "") +
      '<div class="map"><iframe title="Map to ' + e(b.name) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=' + encodeURIComponent(b.map_query || b.name) + '&output=embed"></iframe></div></div>' +
      '<form class="form" id="quote" novalidate><h3>Request a quote</h3><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel"><label for="f-job">What do you need done?</label><textarea id="f-job" name="job"></textarea><button class="btn btn-trade" type="submit">Send request</button><p class="note">Prefer to talk? Call <a href="' + tel + '">' + e(b.phone) + '</a>.</p><p class="done" role="status" aria-live="polite">' +
      (demo.enabled ? "This is a preview, so nothing was sent. Once the site is live, requests like this go straight to " + e(nm) + "'s phone and inbox." : "Request sent. We'll get back to you soon.") + "</p></form></div></section>";

    if ((d.faq || []).length) h += '<section class="sec alt"><div class="wrap"><div class="sec-head"><h2>Questions</h2></div><div class="faq">' +
      each(d.faq, function (f) { return "<details><summary>" + e(f.q) + "</summary><p>" + e(f.a) + "</p></details>"; }) + "</div></div></section>";

    h += '</main><footer class="foot-main"><div class="wrap"><div><p class="brand">' + e(b.name) + "</p>" + (b.address ? '<p style="margin-top:.8rem">' + e(b.address) + "</p>" : "") +
      '<p><a href="' + tel + '">' + e(b.phone) + '</a></p></div><div style="align-self:end"><small>Website by ' + e(demo.by) + (demo.enabled ? ". Preview only, not affiliated with or published by " + e(b.name) + "." : "") +
      '</small></div></div></footer><nav class="actionbar" aria-label="Quick actions"><a class="btn btn-trade" href="' + tel + '">' + PHONE + 'Call</a><a class="btn btn-ghost" href="#contact">Get a quote</a></nav>';

    document.getElementById("app").outerHTML = h;
    wire();
  }

  function wire() {
    var door = document.querySelector(".door");
    if (navigator.webdriver) door.classList.add("painted");
    else if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { door.classList.add("painted"); io.disconnect(); } }); }, { threshold: .35 });
      io.observe(door);
    } else door.classList.add("painted");
    var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var row = document.querySelector('.hours tr[data-day="' + days[new Date().getDay()] + '"]');
    if (row) row.classList.add("today");
    var f = document.getElementById("quote");
    f.addEventListener("submit", function (ev) { ev.preventDefault(); f.classList.add("sent"); });
  }

  var inline = document.getElementById("site-data");
  if (inline) render(JSON.parse(inline.textContent));
  else fetch("site.json", { cache: "no-cache" }).then(function (r) { return r.json(); }).then(render);
})();
