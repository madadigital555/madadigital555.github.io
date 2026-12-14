/* دار المها — "every piece begins with a line".
   The monogram draws itself, a photograph is drafted with tailoring lines, one gown is followed from sketch
   to entrance (pinned, scrubbed by scroll), the Ombre looks stack like pattern sheets, and Élégance Éternelle
   opens in a three-panel fitting mirror. GSAP 3.13 (ScrollTrigger, SplitText) + Lenis. */
(function () {
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var intro = $("#intro");

  /* ── videos: load when near, play when visible (works with or without GSAP) ── */
  function setupVideos() {
    var vids = $$(".lazyvid");
    if (!("IntersectionObserver" in window)) { vids.forEach(function (v) { v.src = v.dataset.src; }); return; }
    var near = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var v = e.target;
        if (!v.src) { v.preload = "auto"; v.src = v.dataset.src; }
        near.unobserve(v);
      });
    }, { rootMargin: "600px 0px" });
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting && e.intersectionRatio > 0.3) {
          if (reduce || v.dataset.user === "paused") return;
          if (!v.src) { v.src = v.dataset.src; }
          var p = v.play(); if (p && p.catch) p.catch(function () {});
        } else if (!v.paused) v.pause();
        syncTog(v);
      });
    }, { threshold: [0, 0.3, 0.6] });
    vids.forEach(function (v) {
      near.observe(v); seen.observe(v);
      v.addEventListener("play", function () { syncTog(v); });
      v.addEventListener("pause", function () { syncTog(v); });
      if (reduce) v.controls = !v.parentElement.querySelector(".vid-tog");
    });
    $$(".vid-tog").forEach(function (b) {
      var v = b.parentElement.querySelector("video");
      b.addEventListener("click", function () {
        if (!v.src) v.src = v.dataset.src;
        if (v.paused) { v.dataset.user = ""; v.play(); } else { v.dataset.user = "paused"; v.pause(); }
      });
    });
    function syncTog(v) { var b = v.parentElement.querySelector(".vid-tog"); if (b) b.classList.toggle("paused", v.paused); }
  }
  setupVideos();

  if (!window.gsap || !window.ScrollTrigger) { if (intro) intro.remove(); return; }

  /* phone: open the fitting mirror on its middle panel */
  (function centerMirror() {
    var tri = $("#tri"), mid = $(".mi-mid");
    if (!tri || !mid || tri.scrollWidth <= tri.clientWidth) return;
    var a = mid.getBoundingClientRect(), b = tri.getBoundingClientRect();
    tri.scrollLeft += (a.left + a.width / 2) - (b.left + b.width / 2);
  })();

  /* wait for the fonts so words are split on their real widths (never longer than 1.6s) */
  var fontsReady = document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 1600); })]) : Promise.resolve();
  fontsReady.then(init);

  function init() {
  gsap.registerPlugin(ScrollTrigger);
  var hasSplit = !!window.SplitText;
  if (hasSplit) gsap.registerPlugin(SplitText);

  /* nav background after the first scroll */
  var nav = $("#nav");
  var onScroll = function (y) { nav.classList.toggle("scrolled", y > 30); };
  onScroll(scrollY);

  if (reduce) {
    if (intro) intro.remove();
    addEventListener("scroll", function () { onScroll(scrollY); }, { passive: true });
    return; /* static layout: the atelier stays a simple list, everything is visible */
  }

  document.documentElement.classList.add("mo");

  var lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    lenis.on("scroll", function (e) { onScroll(e.scroll); });
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  } else {
    addEventListener("scroll", function () { onScroll(scrollY); }, { passive: true });
  }

  /* ── 00 · the monogram draws, the sheet lifts, the photograph is drafted ── */
  var heroImg = $(".hero-fig img"), dlv = $(".dl-v"), dlh = $$(".dl-h"), dlLabels = $$(".dl-h b"), dlTop = $(".dl-top");
  var heroWords = null;
  if (hasSplit) heroWords = SplitText.create("#heroH", { type: "words", mask: "words" }).words;
  gsap.set(dlv, { scaleY: 0 });
  gsap.set(dlh, { scaleX: 0 });
  gsap.set(dlLabels.concat(dlTop), { autoAlpha: 0 });
  if (heroWords) gsap.set(heroWords, { yPercent: 110 });
  gsap.set([".eyebrow", ".hero-p", ".hero-cta"], { autoAlpha: 0, y: 18 });
  gsap.set(heroImg, { scale: 1.12 });
  if (lenis) lenis.stop();

  var tl = gsap.timeline({ delay: 0.15, onComplete: function () { if (lenis) lenis.start(); } });
  if (intro) {
    tl.to("#intro path", { strokeDashoffset: 0, duration: 1.05, ease: "power2.inOut", stagger: 0.12 })
      .to(".intro-name", { opacity: 1, duration: 0.5 }, "-=0.45")
      .to(".intro-sub", { opacity: 1, duration: 0.45 }, "-=0.3")
      .to(intro, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "power3.inOut" }, "+=0.15")
      .set(intro, { display: "none" });
  }
  tl.to(heroImg, { scale: 1, duration: 1.6, ease: "power3.out" }, intro ? "-=0.75" : 0)
    .to(dlv, { scaleY: 1, duration: 0.9, ease: "power2.inOut" }, "<0.2")
    .to(dlh, { scaleX: 1, duration: 0.8, ease: "power2.inOut", stagger: 0.12 }, "<0.25")
    .to(dlLabels.concat(dlTop), { autoAlpha: 1, duration: 0.5, stagger: 0.08 }, "<0.35")
    .to(".eyebrow", { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out" }, "<-0.6");
  if (heroWords) tl.to(heroWords, { yPercent: 0, duration: 0.9, ease: "power3.out", stagger: 0.07 }, "<0.1");
  tl.to([".hero-p", ".hero-cta"], { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.1 }, "<0.3");

  /* the drafting lines retract as you leave the hero */
  gsap.to(".draft", { opacity: 0, ease: "none", scrollTrigger: { trigger: ".hero", start: "40% top", end: "85% top", scrub: true } });
  gsap.to(heroImg, { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  /* ── generic reveals ── */
  function rev(sel, opts) {
    $$(sel).forEach(function (el) {
      gsap.from(el, Object.assign({ autoAlpha: 0, y: 28, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }, opts || {}));
    });
  }
  rev(".house .kicker, .at-head > *, .film-txt > *, .om-head .kicker, .om-head .sub, .mi-head > *, .cl-head > *, .ig-card, .vi-txt > .kicker, .vi-txt > .h2, .vi-addr, .vi-note, .vi-btns, .facts");
  gsap.from(".om-title span", { xPercent: -8, autoAlpha: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".om-title", start: "top 85%", once: true } });
  gsap.from(".om-title em", { xPercent: 10, autoAlpha: 0, duration: 1.2, ease: "power3.out", delay: 0.15, scrollTrigger: { trigger: ".om-title", start: "top 85%", once: true } });

  /* house: words rise; the oryx is drawn line by line as you scroll */
  if (hasSplit) {
    $$(".house .split").forEach(function (el) {
      var w = SplitText.create(el, { type: "words", mask: "words" }).words;
      gsap.from(w, { yPercent: 100, duration: 0.8, ease: "power3.out", stagger: 0.025, scrollTrigger: { trigger: el, start: "top 86%", once: true } });
    });
  }
  gsap.to("#oryx path", { strokeDashoffset: 0, ease: "none", stagger: 0.12, scrollTrigger: { trigger: ".house", start: "top 80%", end: "center 45%", scrub: 0.8 } });

  var mm = gsap.matchMedia();

  /* ── 02 · the making: pinned, one still after another, the tape measure fills ── */
  var shots = $$(".at-shot"), steps = $$(".at-step"), fill = $("#atFill"), idxLis = $$(".at-idx li");
  shots[0].classList.add("is-first");
  gsap.set(steps, { autoAlpha: 0 });
  gsap.set(steps[0], { autoAlpha: 1 });
  var cur = 0;
  function show(i) {
    if (i === cur) return;
    var down = i > cur;
    gsap.to(steps[cur], { autoAlpha: 0, y: down ? -18 : 18, duration: 0.35, ease: "power2.in", overwrite: true });
    gsap.fromTo(steps[i], { autoAlpha: 0, y: down ? 22 : -22 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out", delay: 0.12, overwrite: true });
    if (idxLis[cur]) idxLis[cur].classList.toggle("is-on", false);
    if (idxLis[i]) idxLis[i].classList.toggle("is-on", true);
    cur = i;
  }
  mm.add({ mob: "(max-width: 760px)", desk: "(min-width: 761px)" }, function (ctx) {
    var mob = ctx.conditions.mob;
    var N = shots.length - 1;
    var t = gsap.timeline({ defaults: { ease: "none" } });
    t.fromTo(fill, mob ? { scaleX: 0 } : { scaleY: 0 }, mob ? { scaleX: 1, duration: N + 0.4 } : { scaleY: 1, duration: N + 0.4 }, 0);
    for (var i = 1; i <= N; i++) {
      t.fromTo(shots[i], { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.75 }, i - 1 + 0.25);
      t.fromTo(shots[i].querySelector("img"), { scale: 1.18, yPercent: 4 }, { scale: 1, yPercent: 0, duration: 0.9 }, i - 1 + 0.25);
      t.to(shots[i - 1].querySelector("img"), { scale: 1.06, duration: 0.75 }, i - 1 + 0.25);
    }
    ScrollTrigger.create({
      trigger: "#atPin", pin: true, start: "top top", end: function () { return "+=" + Math.round(innerHeight * (mob ? 4.6 : 5.2)); },
      scrub: 0.6, animation: t, anticipatePin: 1, invalidateOnRefresh: true
    });
    /* the caption follows the timeline itself (it keeps moving while the scrub catches up) */
    t.eventCallback("onUpdate", function () {
      var tt = t.time(), idx = 0;
      for (var k = 1; k <= N; k++) if (tt >= k - 1 + 0.62) idx = k;
      show(idx);
    });
  });

  /* ── 03 · Ombre: each look is laid on the one before, which steps back ── */
  var looks = $$(".look");
  mm.add({ mob: "(max-width: 760px)", desk: "(min-width: 761px)" }, function (ctx) {
    var mob = ctx.conditions.mob;
    looks.forEach(function (lk, i) {
      var nx = looks[i + 1];
      var img = lk.querySelector(".lk-ph img");
      gsap.fromTo(img, { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: lk, start: "top bottom", end: "top top+=80", scrub: true } });
      if (!nx) return;
      gsap.to(lk, { scale: mob ? 0.93 : 0.92, opacity: 0.55, ease: "none", scrollTrigger: { trigger: nx, start: "top bottom", end: "top top+=" + (mob ? 70 : 80), scrub: true } });
    });
    $$(".lk-loupe").forEach(function (lp) {
      gsap.from(lp, { rotate: mob ? -8 : -6, y: 30, autoAlpha: 0, duration: 0.9, ease: "back.out(1.6)", scrollTrigger: { trigger: lp.closest(".look"), start: "top 55%", once: true } });
    });
  });

  /* ── 04 · the fitting mirror: the side panels open toward you ── */
  mm.add("(min-width: 761px)", function () {
    var t = gsap.timeline({ scrollTrigger: { trigger: "#tri", start: "top 85%", end: "center 55%", scrub: 0.8 } });
    t.fromTo(".mi-r", { rotateY: 62, autoAlpha: 0.4 }, { rotateY: 14, autoAlpha: 1, ease: "power1.out" }, 0)
     .fromTo(".mi-l", { rotateY: -62, autoAlpha: 0.4 }, { rotateY: -14, autoAlpha: 1, ease: "power1.out" }, 0)
     .fromTo(".mi-mid", { y: 60 }, { y: 0, ease: "power1.out" }, 0);
  });
  mm.add("(max-width: 760px)", function () {
    $$(".mi").forEach(function (m) {
      gsap.from(m, { y: 40, autoAlpha: 0, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: "#tri", start: "top 85%", once: true } });
    });
  });

  /* ── 05 · loupes: the glass focuses, the ring turns ── */
  $$(".lp").forEach(function (lp, i) {
    gsap.fromTo(lp.querySelector(".lp-glass img"), { scale: 1.45 }, { scale: 1, ease: "none", scrollTrigger: { trigger: lp, start: "top bottom", end: "center 45%", scrub: true } });
    gsap.fromTo(lp.querySelector(".lp-text"), { rotate: i % 2 ? 40 : -40 }, { rotate: i % 2 ? -50 : 50, ease: "none", scrollTrigger: { trigger: lp, start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(lp.querySelector("figcaption"), { autoAlpha: 0, y: 20, duration: 0.8, scrollTrigger: { trigger: lp, start: "top 70%", once: true } });
  });

  /* highlights pop in one by one */
  gsap.from(".hl li", { y: 24, autoAlpha: 0, duration: 0.7, ease: "power2.out", stagger: 0.08, scrollTrigger: { trigger: ".hl", start: "top 88%", once: true } });

  /* ── 07 · the hang tag swings as it comes into view ── */
  gsap.fromTo("#tag", { rotate: -9 }, { rotate: 3, ease: "none", scrollTrigger: { trigger: ".visit", start: "top bottom", end: "bottom 60%", scrub: 1 } });

  addEventListener("load", function () { ScrollTrigger.refresh(); });
  }
})();
