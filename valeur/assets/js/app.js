/* VALEUR — an issue of worth. The cover lifts from its spine, every piece is hallmarked, details are read under a loupe. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var hasGsap = !!(window.gsap && window.ScrollTrigger);

  /* barcode on the cover, drawn from the handle's letters */
  (function () {
    var svg = $("#barcode"); if (!svg) return;
    var s = "valeur.boutique", x = 2, out = "";
    for (var i = 0; i < s.length && x < 116; i++) {
      var c = s.charCodeAt(i);
      for (var b = 0; b < 3 && x < 116; b++) {
        var w = ((c >> b) & 1) ? 2 : 1, gap = ((c >> (b + 3)) & 1) ? 2 : 1.2;
        out += '<rect x="' + x + '" y="0" width="' + w + '" height="34" fill="#3a2731"/>';
        x += w + gap;
      }
    }
    svg.innerHTML = out;
  })();

  /* split the editorial quote into words (never letters — Arabic joins must stay intact) */
  var q = $("#edQ");
  if (q) q.innerHTML = q.textContent.trim().split(/\s+/).map(function (w) { return '<span class="w">' + w + "</span>"; }).join(" ");

  /* videos: attach source only when near, play only when visible */
  var vids = $$(".reel video");
  if ("IntersectionObserver" in window) {
    var near = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var v = e.target; if (!v.src && v.dataset.src) { v.preload = "auto"; v.src = v.dataset.src; }
        near.unobserve(v);
      });
    }, { rootMargin: "900px 0px" });
    var vis = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting && !reduce) { if (!v.src && v.dataset.src) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.25 });
    vids.forEach(function (v) { near.observe(v); vis.observe(v); });
  } else vids.forEach(function (v) { v.src = v.dataset.src; });

  if (!hasGsap) { document.documentElement.classList.add("reduced"); return; }
  gsap.registerPlugin(ScrollTrigger);

  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  var mm = gsap.matchMedia();

  if (reduce) {
    document.documentElement.classList.add("reduced");
    mm.add("(min-width: 861px)", function () { gsap.set("#book", { x: 0 }); gsap.set("#leaf", { rotateY: 180 }); gsap.set(".spine", { opacity: 1 }); });
    initFolio();
    return;
  }

  /* ---------- 01 the cover arrives, then lifts from its spine ---------- */
  gsap.set(".pg", { opacity: 1 });
  var intro = gsap.timeline({ delay: 0.15 });
  intro.from("#leaf", { y: 50, rotateX: 8, opacity: 0, duration: 1.4, ease: "expo.out" })
       .from(".mast span", { yPercent: 60, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.06 }, 0.35)
       .from(".cv-ar, .cv-issue", { y: 14, opacity: 0, duration: 0.9, ease: "expo.out", stagger: 0.1 }, 0.7)
       .from(".cv-lines li", { x: 20, opacity: 0, duration: 0.9, ease: "expo.out", stagger: 0.1 }, 0.85)
       .from(".cv-bar, .op-cue", { opacity: 0, duration: 0.8 }, 1.1);

  mm.add({ desk: "(min-width: 861px)", phone: "(max-width: 860px)" }, function (ctx) {
    var desk = ctx.conditions.desk;
    var tl = gsap.timeline({ scrollTrigger: { trigger: "#opening", start: "top top", end: desk ? "+=130%" : "+=110%", pin: true, scrub: 0.8, anticipatePin: 1 } });
    tl.to("#opCue", { opacity: 0, duration: 0.1 }, 0)
      .to("#leaf", { rotateY: desk ? 180 : 165, duration: 1, ease: "power2.inOut" }, 0.05)
      .fromTo(".toc li", { opacity: 0.25, x: -14 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.05, ease: "power2.out" }, 0.45);
    if (desk) {
      tl.to("#book", { x: 0, duration: 1, ease: "power2.inOut" }, 0.05).to(".spine", { opacity: 1, duration: 0.3 }, 0.6);
    } else {
      tl.to("#leaf", { opacity: 0, duration: 0.25 }, 0.8);
    }
    tl.to({}, { duration: 0.35 });
  });

  /* ---------- 02 edito ---------- */
  gsap.from("#edQ .w", { yPercent: 70, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: "#edQ", start: "top 82%" } });
  gsap.from(".ed-txt > *", { y: 24, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".ed-txt", start: "top 85%" } });

  /* ---------- photo reveals: the print rises into its frame ---------- */
  $$(".rv").forEach(function (f) {
    var img = f.querySelector("img");
    var tl = gsap.timeline({ scrollTrigger: { trigger: f, start: "top 90%" } });
    tl.fromTo(f, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" })
      .fromTo(img, { scale: 1.22 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0.1);
  });

  /* ---------- 04 hallmarks press into each spread ---------- */
  $$(".sp").forEach(function (sp) {
    var st = sp.querySelector(".stamp"), txt = sp.querySelector(".sp-txt");
    gsap.from(txt.children, { y: 26, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: txt, start: "top 88%" } });
    gsap.timeline({ scrollTrigger: { trigger: sp, start: "top 40%" } })
      .fromTo(st, { scale: 2.6, rotate: -48, opacity: 0 }, { scale: 0.94, rotate: -14, opacity: 0.86, duration: 0.42, ease: "power4.in" }, 0.35)
      .to(st, { scale: 1, duration: 0.5, ease: "elastic.out(1, .5)" })
      .fromTo(sp, { x: 0 }, { x: 3, duration: 0.05, yoyo: true, repeat: 3, ease: "none", clearProps: "x" }, 0.77);
    var sec = sp.querySelectorAll(".sp-inset img, .b2 img, .c3 img, .d2 img, .e2 img");
    if (sec.length) gsap.fromTo(sec, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: sp, start: "top bottom", end: "bottom top", scrub: true } });
  });

  /* ---------- 16 the loupe ---------- */
  (function () {
    var fig = $("#lpFig"), lens = $("#lpLens"), glass = lens.querySelector("i"), img = $("#lpImg"), steps = $$("#lpSteps li");
    var Z = 2.6, pts = [[0.52, 0.2], [0.5, 0.42], [0.44, 0.84]], hover = false, lastP = 0;
    function place(cx, cy) {
      var W = fig.clientWidth, H = fig.clientHeight, L = lens.offsetWidth;
      gsap.set(lens, { x: cx * W - L / 2, y: cy * H - L / 2 });
      glass.style.backgroundImage = "url(" + (img.currentSrc || img.src) + ")";
      glass.style.backgroundSize = W * Z + "px " + H * Z + "px";
      glass.style.backgroundPosition = -(cx * W * Z - L / 2) + "px " + -(cy * H * Z - L / 2) + "px";
    }
    function along(p) {
      lastP = p;
      var seg = Math.min(pts.length - 2, Math.floor(p * (pts.length - 1)));
      var t = p * (pts.length - 1) - seg; t = t * t * (3 - 2 * t);
      var a = pts[seg], b = pts[seg + 1];
      var cx = a[0] + (b[0] - a[0]) * t + Math.sin(p * Math.PI * 3) * 0.04, cy = a[1] + (b[1] - a[1]) * t;
      if (!hover) place(cx, cy);
      var on = Math.min(steps.length - 1, Math.round(p * (steps.length - 1)));
      steps.forEach(function (s, i) { s.classList.toggle("on", i === on); });
    }
    along(0);
    if (img.complete) along(0); else img.addEventListener("load", function () { along(lastP); });
    mm.add("(min-width: 0px)", function () {
      ScrollTrigger.create({ trigger: "#lpStage", start: "top top", end: "+=170%", pin: true, scrub: true, anticipatePin: 1,
        onUpdate: function (s) { along(s.progress); } });
    });
    if (fine) {
      fig.addEventListener("pointermove", function (e) { hover = true; var r = fig.getBoundingClientRect(); place(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))); });
      fig.addEventListener("pointerleave", function () { hover = false; along(lastP); });
    }
    window.addEventListener("resize", function () { along(lastP); });
  })();
  gsap.from(".lp-txt > *", { y: 24, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: "#loupe", start: "top 70%" } });

  /* ---------- 20 proof sheet: grease pencil + SOLD OUT stamps ---------- */
  $$(".gp path").forEach(function (p) { p.setAttribute("pathLength", "1"); p.style.strokeDasharray = "1"; p.style.strokeDashoffset = "1"; });
  var sh = gsap.timeline({ scrollTrigger: { trigger: "#sheet", start: "top 70%" } });
  sh.from(".sheet figure", { y: 30, rotate: function () { return gsap.utils.random(-3, 3); }, opacity: 0, duration: 0.9, ease: "expo.out", stagger: 0.06 })
    .to(".gp path", { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut", stagger: 0.2 }, 0.5)
    .from(".sold-s", { scale: 2.2, opacity: 0, duration: 0.32, ease: "power4.in", stagger: 0.09 }, 0.7);
  gsap.from(".so-head h2", { xPercent: -8, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".so-head", start: "top 85%" } });

  /* ---------- 22 film ---------- */
  gsap.from(".reel", { y: 60, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".reels", start: "top 85%" } });
  mm.add("(min-width: 861px)", function () {
    gsap.fromTo(".r1, .r3", { y: 70 }, { y: -40, ease: "none", scrollTrigger: { trigger: ".reels", start: "top bottom", end: "bottom top", scrub: true } });
  });

  /* ---------- 24 visit ---------- */
  gsap.from(".vi-card > *:not(.vi-stamp)", { y: 24, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: ".vi-card", start: "top 80%" } });
  gsap.fromTo(".vi-stamp", { rotate: -60, scale: 0.6, opacity: 0 }, { rotate: -12, scale: 1, opacity: 0.28, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".vi-card", start: "top 75%" } });

  initFolio();

  /* folio — the page number follows the reader (created last, so pin spacing is already known) */
  function initFolio() {
    var foN = $("#foN"), foT = $("#foT"), folioEls = $$("[data-folio]"), folioST = [];
    function setFolio() {
      var cur = null;
      folioST.forEach(function (st, i) { if (st.isActive || st.progress > 0) cur = folioEls[i]; });
      if (!cur) cur = folioEls[0];
      if (foN.textContent !== cur.dataset.folio) {
        foN.textContent = cur.dataset.folio; foT.textContent = cur.dataset.ft;
        if (!reduce) gsap.fromTo([foN, foT], { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "expo.out", overwrite: true });
      }
    }
    folioEls.forEach(function (el) { folioST.push(ScrollTrigger.create({ refreshPriority: -1, trigger: el, start: "top 55%", end: "bottom 55%", onToggle: setFolio, onRefresh: setFolio })); });
  }

  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
