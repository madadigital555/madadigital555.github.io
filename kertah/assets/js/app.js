/* قيصرية كرته — a walk through a sunlit qaysariya:
   under the arches → the shop → bolts that unroll into jalabiyas → the arcade → the Founding Day majlis → the turquoise door.
   GSAP (ScrollTrigger) + Lenis. Arabic is split by words only, never by letters. */
(function () {
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var mobile = function () { return innerWidth <= 820; };

  /* ── the arcade gallery (captions are the shop's own IG captions) ── */
  var PIECES = [
    { f: "saffron", n: "زعفرانيٌّ وفيروزي", c: "«جلابيات رمضان ✨»", p: "50% 30%" },
    { f: "lavender", n: "بنفسجيٌّ ناعم مع شال", c: "#جلابيات_رمضان", p: "50% 26%" },
    { f: "mint", n: "نعناعيٌّ مزهّر", c: "#جلابيات_رمضان", p: "50% 26%" },
    { f: "fern", n: "كريميٌّ بنقشٍ نباتي", c: "«جديد #جلابيات_رمضان»", p: "50% 26%" },
    { f: "roses", n: "وردٌ أصفر ونقاط", c: "«جديد ✨»", p: "50% 40%" },
    { f: "paisley", n: "مشمشيٌّ بنقش البيزلي", c: "«جديد ✨»", p: "50% 36%" },
    { f: "ink", n: "أبيضُ وحبرٌ وعنّابي", c: "#جلابيات_رمضان", p: "50% 40%" }
  ];
  var grid = $("#gaGrid");
  PIECES.forEach(function (it, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "ga-item"; b.setAttribute("aria-label", "عرض: " + it.n);
    b.innerHTML = '<div class="ga-arch"><img src="assets/img/' + it.f + '_s.webp" alt="' + it.n + '" loading="lazy" style="object-position:' + it.p + '"></div>' +
      '<div class="ga-meta"><b>' + it.n + '</b><span>' + it.c + '</span></div>';
    b.addEventListener("click", function () { openLB(it); });
    grid.appendChild(b);
  });

  /* ── lightbox ── */
  var lb = $("#lb"), lbImg = $("#lbImg"), lbCap = $("#lbCap"), lenis = null;
  function openLB(it) {
    lbImg.src = "assets/img/" + it.f + ".webp"; lbImg.alt = it.n;
    lbCap.innerHTML = "<b>" + it.n + "</b>" + it.c;
    lb.hidden = false; if (lenis) lenis.stop();
    if (window.gsap && !reduce) gsap.fromTo(lb, { opacity: 0 }, { opacity: 1, duration: .35 });
    $("#lbX").focus();
  }
  function closeLB() { lb.hidden = true; if (lenis) lenis.start(); }
  $("#lbX").addEventListener("click", closeLB);
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLB(); });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLB(); });

  /* ── videos: load only when near, play only when visible ── */
  var vids = $$("video[data-src]");
  if ("IntersectionObserver" in window) {
    var near = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var v = e.target; if (!v.src) { v.src = v.dataset.src; v.preload = "auto"; }
        near.unobserve(v);
      });
    }, { rootMargin: "600px 0px" });
    var vis = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting && e.intersectionRatio > .35) { if (!v.src) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: [0, .35, .6] });
    vids.forEach(function (v) { near.observe(v); vis.observe(v); });
  }

  /* ── bolt colours ── */
  $$(".bolt").forEach(function (b) { ["c1", "c2", "c3"].forEach(function (k) { b.style.setProperty("--" + k, b.dataset[k]); }); });

  /* ── Founding Day piece: front / back ── */
  var flipA = { a: 0 }, front = $(".face.front"), back = $(".face.back"), turnBtns = $$(".fd-turn button");
  function drawFlip() {
    front.style.transform = "rotateY(" + flipA.a + "deg)";
    back.style.transform = "rotateY(" + (flipA.a + 180) + "deg)";
    var side = flipA.a > 90 ? 1 : 0;
    turnBtns.forEach(function (b) { b.classList.toggle("on", +b.dataset.side === side); });
  }
  function turnTo(side) {
    if (window.gsap && !reduce) gsap.to(flipA, { a: side * 180, duration: 1.1, ease: "power3.inOut", onUpdate: drawFlip });
    else { flipA.a = side * 180; drawFlip(); }
  }
  turnBtns.forEach(function (b) { b.addEventListener("click", function () { turnTo(+b.dataset.side); }); });
  drawFlip();

  /* nav background */
  var nav = $("#nav");
  function navState() { nav.classList.toggle("solid", scrollY > 40); }
  addEventListener("scroll", navState, { passive: true }); navState();

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  /* split by words (keeps Arabic letter joins intact) */
  function splitWords(el) {
    var out = [];
    Array.prototype.slice.call(el.childNodes).forEach(function (n) {
      if (n.nodeType !== 3) { out.push(n); return; }
      var parts = n.textContent.split(/(\s+)/), frag = document.createDocumentFragment();
      parts.forEach(function (p) {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
        var s = document.createElement("span"); s.className = "w"; s.textContent = p; frag.appendChild(s); out.push(s);
      });
      el.replaceChild(frag, n);
    });
    return out;
  }

  if (reduce) {
    /* everything visible, the door stays open */
    gsap.set(".leaf-r", { rotateY: -100 }); gsap.set(".leaf-l", { rotateY: 100 }); gsap.set("#viHello", { opacity: 1 });
    return;
  }

  lenis = window.Lenis ? new Lenis({ lerp: 0.09, smoothWheel: true, anchors: { offset: 0 } }) : null;
  if (lenis) {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* ── 1 · HERO ── */
  var archC = $("#archC");
  var motes = $("#motes");
  for (var i = 0; i < 26; i++) {
    var m = document.createElement("span");
    m.style.left = (Math.random() * 100) + "%"; m.style.top = (20 + Math.random() * 75) + "%";
    motes.appendChild(m);
    gsap.to(m, { y: -40 - Math.random() * 80, x: (Math.random() - .5) * 60, opacity: 0, duration: 5 + Math.random() * 6, repeat: -1, delay: Math.random() * 5, ease: "sine.inOut" });
  }
  gsap.to(".sun i", { xPercent: 40, duration: 9, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 1.5 });

  var intro = gsap.timeline({ defaults: { ease: "power3.out" } });
  intro.from(".arch img", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.5, stagger: { each: .12, from: "center" } }, .1)
       .from(".arch-line", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.8, stagger: { each: .12, from: "center" }, ease: "power2.inOut" }, 0)
       .from(".hr-title span", { yPercent: 70, opacity: 0, duration: 1.2, stagger: .14 }, .35)
       .from(".hr-head .kicker, .hr-tag, .hr-cue", { y: 18, opacity: 0, duration: 1, stagger: .12 }, .7);

  gsap.set("#archC img", { scale: 1.12, transformOrigin: "50% 30%" });
  var htl = gsap.timeline({
    scrollTrigger: { trigger: "#hrStage", start: "top top", end: "+=130%", pin: true, scrub: 0.6, invalidateOnRefresh: true }
  });
  htl.to("#hrHead", { yPercent: -40, opacity: 0, ease: "none", duration: .35 }, 0)
     .to(".hr-cue", { opacity: 0, duration: .1 }, 0)
     .to(".a-i1", { xPercent: 120, opacity: 0, ease: "power1.in", duration: .6 }, 0)
     .to(".a-i2", { xPercent: -120, opacity: 0, ease: "power1.in", duration: .6 }, 0)
     .to(".a-o1", { xPercent: 160, opacity: 0, ease: "power1.in", duration: .5 }, 0)
     .to(".a-o2", { xPercent: -160, opacity: 0, ease: "power1.in", duration: .5 }, 0)
     .fromTo(archC, { width: function () { return archC.offsetWidth; }, height: function () { return archC.offsetHeight; }, maxHeight: "none", borderRadius: function () { var r = archC.offsetWidth / 2; return r + "px " + r + "px 0px 0px"; } },
       { width: function () { return innerWidth; }, height: function () { return innerHeight; }, maxHeight: "none", borderRadius: "0px 0px 0px 0px", ease: "power2.inOut", duration: 1, immediateRender: false }, 0)
     .to("#archC .arch-line", { opacity: 0, duration: .3 }, .1)
     .to("#archC img", { scale: 1, ease: "none", duration: 1 }, 0)
     .to(".floor", { opacity: 0, duration: .2 }, 0);

  /* ── words reveal ── */
  $$(".split").forEach(function (el) {
    var ws = splitWords(el);
    gsap.from(ws, { opacity: 0, y: 16, duration: .9, ease: "power3.out", stagger: .035, scrollTrigger: { trigger: el, start: "top 86%" } });
  });

  /* ── 2 · STORY ── */
  gsap.from(".st-arch", { clipPath: "inset(100% 0% 0% 0% round 999px 999px 0 0)", duration: 1.5, ease: "power3.inOut", scrollTrigger: { trigger: ".st-arch", start: "top 80%" } });
  gsap.fromTo(".st-arch img", { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".st-arch", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.from(".st-quote, .st-facts li", { opacity: 0, y: 20, duration: .9, stagger: .1, ease: "power3.out", scrollTrigger: { trigger: ".st-quote", start: "top 88%" } });

  /* ── 3 · BOLTS ── */
  $$(".bolt").forEach(function (b) {
    var stage = $(".bo-stage", b);
    var tl = gsap.timeline({ scrollTrigger: { trigger: stage, start: "top top", end: "+=150%", pin: true, scrub: 0.6 } });
    gsap.set($(".cyl", b), { backgroundImage: "linear-gradient(180deg, var(--c1) 0%, var(--c2) 38%, var(--c2) 46%, var(--c1) 100%), repeating-linear-gradient(180deg, rgba(255,255,255,.0) 0 7px, rgba(255,255,255,.18) 7px 9px)", backgroundBlendMode: "multiply" });
    tl.fromTo($(".strip", b), { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", duration: .45 }, 0)
      .fromTo($(".strip img", b), { yPercent: -14 }, { yPercent: 0, ease: "none", duration: .45 }, 0)
      .fromTo($(".cyl", b), { backgroundPosition: "0px 0px, 0px 0px" }, { backgroundPosition: "0px 0px, 0px -180px", scaleY: .82, ease: "none", duration: .45 }, 0)
      .fromTo($(".bo-piece", b), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out", duration: .35 }, .4)
      .fromTo($(".bo-piece img", b), { scale: 1.2 }, { scale: 1, ease: "none", duration: .5 }, .4)
      .fromTo($(".bo-text", b), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .2 }, .58)
      .to({}, { duration: .2 });
  });

  /* ── 4 · ARCADE ── */
  $$(".ga-item").forEach(function (it, i) {
    gsap.from($(".ga-arch", it), { clipPath: "inset(100% 0% 0% 0%)", duration: 1.3, ease: "power3.inOut", scrollTrigger: { trigger: it, start: "top 88%" } });
    gsap.from($(".ga-meta", it), { opacity: 0, y: 14, duration: .8, delay: .4, scrollTrigger: { trigger: it, start: "top 88%" } });
  });
  gsap.fromTo("#gaSun", { x: 0 }, { x: function () { return -innerWidth * 1.9; }, ease: "none", scrollTrigger: { trigger: "#arcade", start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } });

  /* ── 5 · FOUNDING DAY ── */
  ScrollTrigger.create({ trigger: "#flip", start: "top 60%", once: true, onEnter: function () {
    gsap.delayedCall(.6, function () { turnTo(1); }); gsap.delayedCall(3.2, function () { turnTo(0); });
  } });
  gsap.from(".reel", { y: 60, opacity: 0, duration: 1.1, stagger: .14, ease: "power3.out", scrollTrigger: { trigger: "#reels", start: "top 85%" } });
  gsap.from(".fd-side > *", { opacity: 0, y: 18, duration: .8, stagger: .1, scrollTrigger: { trigger: ".fd-side", start: "top 85%" } });

  /* ── 6 · THE DOOR ── */
  var dtl = gsap.timeline({ scrollTrigger: { trigger: "#viStage", start: "top top", end: "+=120%", pin: true, scrub: 0.6 } });
  dtl.to(".leaf-r", { rotateY: -100, ease: "power2.inOut", duration: .55 }, .05)
     .to(".leaf-l", { rotateY: 100, ease: "power2.inOut", duration: .55 }, .05)
     .to("#door", { scale: function () { return mobile() ? 1.18 : 1.3; }, transformOrigin: "50% 100%", ease: "power1.in", duration: .8 }, .1)
     .to(".vi-sign", { yPercent: -60, opacity: 0, duration: .4 }, .1)
     .fromTo("#viHello", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .25 }, .55)
     .to({}, { duration: .2 });
  gsap.from(".vi-card > *", { opacity: 0, y: 20, duration: .8, stagger: .08, scrollTrigger: { trigger: ".vi-card", start: "top 85%" } });

  addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
