/* بوتيك بسمة الجزائري — «حكاية حبك»: an invitation you open, then a storybook in chapters.
   GSAP 3.13 (ScrollTrigger) + Lenis. Arabic text is only ever split by whole words. */
(function () {
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var arNum = function (n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); };
  var pad2 = function (n) { return (n < 10 ? "0" : "") + n; };

  /* ── the white-night album: pages from the boutique's Leah Da Gloria posts ── */
  var PAGES = [
    { f: "wed-1", c: "دانتيل بأكمام طويلة، وطرحة تنساب حتى الأرض" },
    { f: "wed-3", c: "تنورة واسعة تحت ضوء النافذة" },
    { f: "wed-5", c: "دانتيل على دانتيل… أمام المرآة" },
    { f: "wed-9", c: "دانتيل مزهر وتطريز يدوي على صدر منحوت، ينساب إلى تنورة رومانسية واسعة" },
    { f: "wed-2", c: "بلا أكتاف، مع قفازات من الدانتيل" },
    { f: "wed-7", c: "طرحة طويلة وباقة بلون العنّاب" },
    { f: "wed-4", c: "ساتان بكتف منسدل وذيل ناعم" },
    { f: "wed-10", c: "بتلات بيضاء تتفتّح على الذيل" }
  ];
  var album = $("#album"), under = $(".alb-under", album);
  PAGES.forEach(function (p, i) {
    var pg = document.createElement("div");
    pg.className = "page";
    pg.style.zIndex = PAGES.length - i + 1;
    pg.innerHTML = '<div class="front"><img src="assets/img/' + p.f + '.webp" alt="' + p.c + ' — Leah Da Gloria لدى بوتيك بسمة الجزائري" width="960" height="1200" loading="lazy" decoding="async">' +
      '<div class="fol"><span class="ltr">LEAH DA GLORIA</span><span>' + arNum(i + 1) + '</span></div></div>' +
      '<div class="back" aria-hidden="true"><span class="ltr">BA</span></div><div class="shade" aria-hidden="true"></div>';
    album.appendChild(pg);
  });
  var pages = $$(".page", album);
  $("#albOf").textContent = pad2(PAGES.length);

  /* ── word-by-word ink (never by letters) ── */
  $$(".words").forEach(function (el) {
    var parts = el.textContent.trim().split(/\s+/);
    el.innerHTML = parts.map(function (w) { return '<span class="w">' + w + "</span>"; }).join(" ");
  });

  /* ── videos: load only near the viewport, play only while visible ── */
  var vids = $$("video.lazyv");
  function arm(v) { if (!v.dataset.armed) { v.dataset.armed = 1; v.src = v.dataset.src; v.preload = "auto"; } }
  var mirrorClips = $$(".mr-clip"), mrCur = 0;
  if ("IntersectionObserver" in window) {
    var near = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var v = e.target;
        if (v.classList.contains("mr-clip")) mirrorClips.forEach(arm); else arm(v);
        near.unobserve(v);
      });
    }, { rootMargin: "500px 0px" });
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (v.classList.contains("mr-clip") && !v.classList.contains("on")) return;
        if (e.isIntersecting) { arm(v); var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.2 });
    vids.forEach(function (v) { near.observe(v); seen.observe(v); });
  } else vids.forEach(arm);

  /* the fitting-room mirror: two clips, tap or wait for the next */
  var MR_CAP = ["صناعة فستان خطوبة لإحدى عميلاتنا", "مشغول يدويًا، من أول غرزة إلى آخر كريستالة"];
  var mrFrame = $("#mrFrame"), mrCap = $("#mrCap"), mrDots = $$(".mr-dots i");
  function mirrorGo(n) {
    var old = mirrorClips[mrCur]; old.classList.remove("on"); old.pause();
    mrCur = (n + mirrorClips.length) % mirrorClips.length;
    var v = mirrorClips[mrCur]; arm(v); v.classList.add("on");
    try { v.currentTime = 0; } catch (e) {}
    var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
    mrCap.textContent = MR_CAP[mrCur];
    mrDots.forEach(function (d, i) { d.classList.toggle("on", i === mrCur); });
  }
  mirrorClips.forEach(function (v) { v.addEventListener("ended", function () { if (v.classList.contains("on")) mirrorGo(mrCur + 1); }); });
  if (mrFrame) {
    mrFrame.addEventListener("click", function () { mirrorGo(mrCur + 1); });
    mrFrame.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); mirrorGo(mrCur + 1); } });
  }

  /* ── running head: the chapter you are reading ── */
  var runT = $("#runT");
  function setRun(t) { if (runT && runT.textContent !== t) runT.textContent = t; }

  if (!window.gsap || !window.ScrollTrigger || reduce) {
    root.classList.add("no-motion");
    if ("IntersectionObserver" in window) {
      var ro = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) setRun(e.target.dataset.run); }); }, { rootMargin: "-45% 0px -50% 0px" });
      $$("[data-run]").forEach(function (s) { ro.observe(s); });
    }
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  var lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: { offset: 0 } });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  var mm = gsap.matchMedia();

  /* ── 1. the invitation: break the seal, open the flap, draw the card out until it fills the page ── */
  var env = $("#env"), card = $("#card"), flap = $("#envFlap"), seal = $("#seal"), back = $("#envBack"), front = $("#envFront"), cue = $("#ivCue");
  gsap.set(flap, { transformPerspective: 1200 });
  gsap.from(["#ivHead", env, cue], { opacity: 0, y: 30, duration: 1.4, ease: "power3.out", stagger: 0.2, delay: 0.15 });
  gsap.from(seal, { scale: 0.4, opacity: 0, duration: 1, ease: "back.out(2)", delay: 0.8 });

  var iv = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: "#ivStage", start: "top top", end: "+=230%", pin: true, scrub: 0.7, invalidateOnRefresh: true }
  });
  iv.to(cue, { opacity: 0, duration: 0.06 }, 0)
    .to("#ivHead", { opacity: 0, y: -30, duration: 0.2 }, 0.02)
    .to(seal, { scale: 1.35, rotation: -18, opacity: 0, duration: 0.12, ease: "power1.in" }, 0.02)
    .to(flap, { rotateX: 180, duration: 0.26, ease: "power1.inOut" }, 0.08)
    .set(flap, { zIndex: 1, background: "linear-gradient(0deg, #ebe1d2, #e6dac9)" }, 0.21)
    .to(card, { y: function () { return -env.offsetHeight * (innerWidth < 601 ? 0.4 : 0.62); }, duration: 0.26, ease: "power2.out" }, 0.33)
    .set(card, { zIndex: 7 }, 0.6)
    .to([back, front, flap], { y: function () { return innerHeight * 0.75; }, opacity: 0, duration: 0.24, ease: "power2.in" }, 0.6)
    .to(card, {
      left: function () { return -env.offsetLeft; },
      top: function () { return -env.offsetTop; },
      width: function () { return innerWidth; },
      height: function () { return innerHeight; },
      y: 0, borderRadius: 0, duration: 0.32, ease: "power2.inOut"
    }, 0.6)
    .fromTo(".card-ph img", { scale: 1.04 }, { scale: 1, duration: 0.32 }, 0.6)
    .to({}, { duration: 0.08 });

  /* Every other trigger is built in document order, so each one already knows the
     pin spacing of the pinned scenes above it. */
  var B = [];
  function add(el, fn) { if (el) B.push({ el: el, fn: fn }); }

  /* prologue + chapter-5 quote: the words ink in as you read */
  $$(".words").forEach(function (el) {
    add(el, function () { gsap.fromTo($$(".w", el), { opacity: 0.14 }, { opacity: 1, stagger: 0.06, ease: "none", scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 52%", scrub: true } }); });
  });
  add($(".toc"), function () { gsap.from(".toc li", { opacity: 0, x: -24, duration: 0.9, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".toc", start: "top 78%" } }); });
  add($(".pg-facts"), function () { gsap.from(".pg-facts li", { opacity: 0, y: 18, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".pg-facts", start: "top 88%" } }); });

  /* chapter openers: the outlined numeral settles, the title rises */
  $$(".opener").forEach(function (op) {
    add(op, function () {
      var tl = gsap.timeline({ scrollTrigger: { trigger: op, start: "top 80%" } });
      tl.from($(".op-num", op), { opacity: 0, y: 40, scale: 0.92, duration: 1.3, ease: "power3.out" })
        .from($$(".kicker, .op-title, .op-sub", op), { opacity: 0, y: 26, duration: 1, stagger: 0.12, ease: "power3.out" }, 0.2);
    });
  });

  /* the veil lifts off each photograph */
  $$(".reveal-veil").forEach(function (fig) {
    add(fig, function () {
      var img = $("img", fig);
      gsap.timeline({ scrollTrigger: { trigger: fig, start: "top 88%", end: "top 30%", scrub: 0.6 } })
        .fromTo(fig, { "--veil": 1 }, { "--veil": 0, ease: "power2.inOut" }, 0)
        .fromTo(img, { scale: 1.14 }, { scale: 1, ease: "power2.out" }, 0);
    });
  });

  /* chapter 1: four cards dealt from one deck */
  add($("#fanDeck"), function () {
    var deck = $("#fanDeck");
    gsap.fromTo($$(".fc"), {
      x: function (i, el) { var d = deck.getBoundingClientRect(), r = el.getBoundingClientRect(); return (d.left + d.width / 2) - (r.left + r.width / 2); },
      y: function (i, el) { var d = deck.getBoundingClientRect(), r = el.getBoundingClientRect(); return (d.top + d.height / 2) - (r.top + r.height / 2) + 40; },
      rotation: function (i) { return (i - 1.5) * 9; }
    }, {
      x: 0, y: 0, rotation: 0, ease: "power2.inOut", stagger: 0.04,
      scrollTrigger: { trigger: deck, start: "top 85%", end: "top 25%", scrub: 0.8 }
    });
  });

  /* chapter 2: turn the album's pages */
  add($("#albPin"), function () {
    var N = pages.length, albCap = $("#albCap"), albN = $("#albN"), TOT = N + 0.7;
    var alb = gsap.timeline({
      defaults: { ease: "power1.inOut" },
      scrollTrigger: {
        trigger: "#albPin", start: "top top", end: function () { return "+=" + innerHeight * (N * 0.62 + 0.4); }, pin: true, scrub: 0.6, invalidateOnRefresh: true,
        onUpdate: function (self) {
          var k = Math.max(0, Math.min(N, Math.floor(self.progress * TOT + 0.2)));
          var txt = k < N ? PAGES[k].c : "والآن في البوتيك: فساتين ليا دا غلوريا، حصريًا في الرياض";
          if (albCap.textContent !== txt) { albCap.textContent = txt; gsap.fromTo(albCap, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", overwrite: true }); }
          albN.textContent = pad2(Math.min(N, k + 1));
        }
      }
    });
    alb.to({}, { duration: 0.3 });
    pages.forEach(function (pg, i) {
      var t = 0.3 + i;
      alb.to(pg, { rotateY: 180, duration: 1 }, t)
        .to($(".shade", pg), { opacity: 1, duration: 0.5, ease: "power1.in" }, t)
        .set(pg, { zIndex: N + i + 2 }, t + 0.5)
        .to(pg, { opacity: 0, duration: 0.3, ease: "power1.in" }, t + 0.7);
    });
    alb.to({}, { duration: 0.4 });
  });

  /* chapter 4: the soirée — walk past the place cards, the paper warms to blush */
  add($("#soiPin"), function () {
    var track = $("#soiTrack"), soiBar = $("#soiBar");
    var dist = function () { return Math.max(0, track.scrollWidth - innerWidth); };
    var soi = gsap.to(track, {
      x: dist, ease: "none",
      scrollTrigger: { trigger: "#soiPin", start: "top top", end: function () { return "+=" + dist(); }, pin: true, scrub: 0.6, invalidateOnRefresh: true,
        onUpdate: function (self) { gsap.set(soiBar, { scaleX: self.progress }); } }
    });
    $$(".pc").forEach(function (pc) {
      gsap.fromTo($("img", pc), { xPercent: -6 }, { xPercent: 6, ease: "none", scrollTrigger: { trigger: pc, containerAnimation: soi, start: "left right", end: "right left", scrub: true } });
    });
    ScrollTrigger.create({ trigger: "#ch4", start: "top 55%", end: "bottom 45%", toggleClass: { targets: document.body, className: "soiree" } });
  });

  /* chapter 5 + RSVP */
  add($(".steps"), function () { gsap.from(".steps li", { opacity: 0, y: 24, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".steps", start: "top 82%" } }); });
  add($("#rsvp"), function () {
    gsap.from("#rvCard", { y: 80, rotation: -2.5, opacity: 0, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: "#rsvp", start: "top 75%" } });
    gsap.from(".rv-list div", { opacity: 0, x: -20, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".rv-list", start: "top 85%" } });
  });
  add($(".foot"), function () { gsap.from(".ft-mark > *", { opacity: 0, y: 24, duration: 1.1, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".foot", start: "top 85%" } }); });

  B.sort(function (x, y) { return x.el === y.el ? 0 : (x.el.compareDocumentPosition(y.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1); });
  B.forEach(function (b) { b.fn(); });

  /* running head — created last, after every pin exists */
  $$("[data-run]").forEach(function (s) {
    ScrollTrigger.create({ trigger: s, start: "top 50%", end: "bottom 50%", onToggle: function (self) { if (self.isActive) setRun(s.dataset.run); } });
  });


  /* in-page links pass through Lenis so pins stay in step */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href"); var t = id.length > 1 ? $(id) : null;
      if (!t && id !== "#top") return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(id === "#top" ? 0 : t, { duration: 1.6 }); else (t || document.body).scrollIntoView({ behavior: "smooth" });
    });
  });

  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
})();
