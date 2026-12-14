/* ILNARA couture — the story of a couture house, told in six chapters stitched by one gold thread.
   GSAP (ScrollTrigger, SplitText, Flip) + Lenis. Techniques adapted from Codrops experiments (MIT):
   3DCarousel (scroll ring), ImagePixelLoading (tile build), SliceRevealer (pleats), ScrollBlurTypography. */
(function () {
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(pointer: fine)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var pad2 = function (n) { return (n < 10 ? "0" : "") + n; };

  if (!window.gsap || !window.ScrollTrigger) {
    var l = $("#loader"); if (l) l.remove();
    var s0 = $(".mo-step"); if (s0) { s0.style.opacity = 1; s0.style.visibility = "visible"; }
    return;
  }
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip);
  var R = gsap.utils.random, clamp = gsap.utils.clamp;
  var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise(function (r) { setTimeout(r, 1600); })]).then(boot);

  function boot() {

  /* ── smooth scroll ── */
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, anchors: { offset: -60 } });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  /* ── words, wrapped by hand (Arabic letters must stay joined, so never split into chars) ── */
  function wrapWords(el) {
    el.innerHTML = el.innerHTML.trim().split(/\s+/).map(function (w) { return '<span class="w">' + w + "</span>"; }).join(" ");
    return $$(".w", el);
  }

  /* ── nav ── */
  var nav = $("#nav");
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: function (s) {
    nav.classList.toggle("solid", scrollY > 40);
    nav.classList.toggle("hide", s.direction === 1 && scrollY > innerHeight * 0.9);
  } });

  /* ── HERO ── */
  var mastSplit = SplitText.create("#mast", { type: "chars", charsClass: "char" });
  var chars = mastSplit.chars, hCout = $("#hCout"), hCyr = $("#hCyr"), arch = $("#arch");
  gsap.set(chars, { yPercent: 105, opacity: 0 });
  gsap.set([hCout, hCyr, ".h-meta", ".h-foot"], { opacity: 0, y: 24 });

  function heroIn() {
    gsap.to(chars, { yPercent: 0, opacity: 1, duration: 1.5, ease: "expo.out", stagger: { each: 0.07, from: "center" } });
    gsap.to([".h-meta", ".h-foot"], { opacity: 1, y: 0, duration: 1.2, ease: "expo.out", delay: 0.4, stagger: 0.1 });
    gsap.to(hCout, { opacity: 1, y: 0, duration: 1.4, ease: "expo.out", delay: 0.7 });
    gsap.to(hCyr, { opacity: 1, y: 0, duration: 1.4, ease: "expo.out", delay: 0.9 });
    gsap.fromTo(".arch-line", { opacity: 0, scale: 0.94, clipPath: "inset(100% 0% 0% 0%)" }, { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 2, ease: "expo.out", delay: 0.35 });
  }
  // scrolling away: the name parts around her, the arch lifts
  var mid = (chars.length - 1) / 2;
  var heroTl = gsap.timeline({ scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
  chars.forEach(function (c, i) {
    heroTl.to(c, { x: function () { return (i - mid) * innerWidth * 0.07; }, yPercent: -Math.abs(i - mid) * 14, opacity: 0.15, ease: "none" }, 0);
  });
  heroTl.to(arch, { yPercent: -14, scale: 1.08, ease: "none" }, 0)
        .to(hCout, { xPercent: -40, opacity: 0, ease: "none" }, 0)
        .to(hCyr, { xPercent: 30, opacity: 0, ease: "none" }, 0);

  // the cursor leaves a trail of looks across the cover
  if (fine && !reduce) {
    var TR = ["bride-07.5", "blue-03.5", "bride-13.5", "blue-08.0", "bride-01.5", "blue-11.0", "bride-10.5", "blue-05.0", "bride-00.3"];
    var trail = $("#trail"), hero = $("#hero");
    trail.innerHTML = TR.map(function (f) { return '<img src="assets/img/' + f + '.webp" alt="">'; }).join("");
    var timgs = $$("img", trail), ti = 0, last = null;
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (last && Math.hypot(x - last.x, y - last.y) < 110) return;
      last = { x: x, y: y };
      var im = timgs[ti++ % timgs.length], w = im.offsetWidth, h = im.offsetHeight;
      gsap.killTweensOf(im);
      gsap.timeline()
        .set(im, { x: x - w / 2, y: y - h / 2, opacity: 1, scale: 0.3, rotation: R(-10, 10), zIndex: ti })
        .to(im, { scale: 1, duration: 0.6, ease: "expo.out" })
        .to(im, { opacity: 0, scale: 0.85, y: "+=50", duration: 0.9, ease: "power2.in" }, 0.55);
    });
  }

  /* ── LOADER: looks are laid one on another, then the top one walks into the arch ── */
  function intro() {
    var loader = $("#loader");
    if (!loader) { heroIn(); return; }
    if (reduce) { loader.remove(); heroIn(); return; }
    if (lenis) lenis.stop();
    var imgs = $$("#ldStack img"), frames = $$("#ldStack .ld-k"), top = frames[frames.length - 1], n = { v: 0 }, ldN = $("#ldN"), done = false, vid = $("#heroVid");
    gsap.set(arch, { autoAlpha: 0 });
    function finish() {
      if (done) return; done = true;
      gsap.set(arch, { autoAlpha: 1 });
      try { vid.currentTime = 0; vid.play().catch(function () {}); } catch (e) {}
      gsap.to(loader, { autoAlpha: 0, duration: 0.7, ease: "power1.inOut", onComplete: function () { loader.remove(); } });
      if (lenis) lenis.start(); ScrollTrigger.refresh();
    }
    var tl = gsap.timeline({ onComplete: finish });
    tl.to(n, { v: 100, duration: 2.2, ease: "power2.inOut", onUpdate: function () { ldN.textContent = pad2(Math.min(99, Math.round(n.v))); } }, 0);
    imgs.forEach(function (im, i) {
      gsap.set(frames[i], { rotation: i === imgs.length - 1 ? 0 : R(-7, 7) });
      tl.fromTo(im, { clipPath: "inset(100% 0% 0% 0%)", scale: 1.12 },
        { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 0.75, ease: "expo.out" }, 0.1 + i * 0.36);
    });
    tl.add(function () {
      gsap.to([".ld-word", ".ld-num"].concat(frames.slice(0, -1)), { opacity: 0, duration: 0.5 });
      Flip.fit(top, arch, { duration: 1.15, ease: "expo.inOut", absolute: true });
      gsap.to(loader, { backgroundColor: "rgba(251,248,244,0)", duration: 0.9, delay: 0.45, ease: "power1.inOut" });
      gsap.delayedCall(0.55, heroIn);
    }, 2.3);
    tl.to({}, { duration: 1.2 });
    setTimeout(finish, 7000);
  }

  /* ── generic heading reveals (lines keep Arabic words whole) ── */
  document.fonts.ready.then(function () {
    $$(".split").forEach(function (el) {
      var s = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "line" });
      gsap.from(s.lines, { yPercent: 105, duration: 1.3, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: el, start: "top 86%" } });
    });
    ScrollTrigger.refresh();
  });

  /* ── RAIL: the needle sews down the chapters ── */
  var rail = $("#rail"), railA = $$("a", rail), needle = $("#needle"), railFill = $("#railFill");
  ["#journey", "#nature", "#bride", "#mosaic", "#film", "#order"].forEach(function (id, i) {
    ScrollTrigger.create({ trigger: id, start: "top 55%", end: "bottom 55%", onToggle: function (s) { if (s.isActive) railA.forEach(function (a, k) { a.classList.toggle("on", k === i); }); } });
  });
  ScrollTrigger.create({
    trigger: "#journey", endTrigger: "#order", start: "top 60%", end: "bottom 60%",
    onToggle: function (s) { rail.classList.toggle("on", s.isActive); },
    onUpdate: function (s) {
      var h = rail.offsetHeight - 28 - 26;
      gsap.set(needle, { y: s.progress * h }); gsap.set(railFill, { scaleY: s.progress });
    }
  });

  /* ── I — JOURNEY: Russia draws itself, the thread runs south, passes through the eye of the
        Kingdom Centre (the needle's eye of Riyadh) and goes on around the world ── */
  var draw = $("#jrDraw"), len = draw.getTotalLength(), jNeedle = $("#jrNeedle");
  var skyRu = $$("#skyRu .ln:not(.stitch)"), skyRuh = $$("#skyRuh .ln:not(.stitch)"), skyW = $$("#skyW .ln");
  gsap.set(draw, { strokeDasharray: len, strokeDashoffset: len });
  gsap.set(skyRu.concat(skyRuh, skyW), { strokeDasharray: "1 2", strokeDashoffset: 1.002 });
  gsap.set(".jr-map .stitch", { scaleX: 0, transformOrigin: "0% 50%" });
  gsap.set(["#jrA", "#jrB"], { scale: 0, transformOrigin: "50% 50%" });
  gsap.set(["#jrLA", "#jrLB", "#jrLC"], { opacity: 0, y: 14 });
  gsap.set(jNeedle, { opacity: 0 });
  function needleAt() {
    var l = len - (parseFloat(gsap.getProperty(draw, "strokeDashoffset")) || 0);
    if (l < 2) { jNeedle.style.opacity = 0; return; }
    var p = draw.getPointAtLength(l), q = draw.getPointAtLength(Math.max(0, l - 3));
    jNeedle.setAttribute("transform", "translate(" + p.x.toFixed(1) + " " + p.y.toFixed(1) + ") rotate(" + (Math.atan2(p.y - q.y, p.x - q.x) * 180 / Math.PI).toFixed(1) + ")");
    jNeedle.style.opacity = 1;
  }
  var T0 = 0.14, TD = 0.8; // thread start + duration on the timeline; the eye sits at ~65% of its length
  var jrMap = $(".jr-map");
  var jr = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".jr-map", start: "top 85%", end: function () { return innerWidth <= 900 ? "bottom 70%" : "bottom 94%"; }, scrub: 1,
    onUpdate: function (st) { jrMap.classList.toggle("snowing", st.progress > 0.12); } } });
  jr.to("#skyRu .stitch", { scaleX: 1, duration: 0.12 }, 0)
    .to(skyRu, { strokeDashoffset: 0, duration: 0.1, stagger: 0.006 }, 0.01)
    .to("#jrLA", { opacity: 1, y: 0, duration: 0.08, ease: "power2.out" }, 0.08)
    .to("#jrA", { scale: 1, duration: 0.05, ease: "back.out(3)" }, T0 - 0.03)
    .to(draw, { strokeDashoffset: 0, duration: TD, onUpdate: needleAt }, T0)
    .to("#skyRuh .stitch", { scaleX: 1, duration: 0.14 }, 0.3)
    .to(skyRuh, { strokeDashoffset: 0, duration: 0.12, stagger: 0.008 }, 0.33)
    .to("#jrLB", { opacity: 1, y: 0, duration: 0.08, ease: "power2.out" }, 0.5)
    .fromTo("#jrB", { scale: 0.2, opacity: 0 }, { scale: 1.6, opacity: 1, duration: 0.05, ease: "power2.out" }, T0 + TD * 0.64)
    .to("#jrB", { scale: 2.6, opacity: 0, duration: 0.06, ease: "power2.in" }, T0 + TD * 0.69)
    .to(skyW, { strokeDashoffset: 0, duration: 0.1, stagger: 0.01 }, 0.66)
    .to("#jrLC", { opacity: 1, y: 0, duration: 0.08, ease: "power2.out" }, 0.78);
  gsap.fromTo(wrapWords($(".journey .lead")), { opacity: 0.12 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: ".journey .lead", start: "top 78%", end: "bottom 50%", scrub: true } });
  gsap.from(".jr-facts li", { y: 40, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".jr-facts", start: "top 88%" } });

  /* ── II — NATURE: the line sharpens as you read it; leaves drift ── */
  gsap.fromTo(wrapWords($("#ntText")), { opacity: 0.1, filter: "blur(10px)", y: 12 },
    { opacity: 1, filter: "blur(0px)", y: 0, ease: "none", stagger: 0.12, scrollTrigger: { trigger: "#ntText", start: "top 82%", end: "bottom 48%", scrub: true } });
  $$(".lf").forEach(function (lf) {
    gsap.fromTo(lf, { y: R(80, 200), rotation: R(-60, 60) }, { y: R(-420, -180), x: R(-60, 60), rotation: R(-200, 200), ease: "none", scrollTrigger: { trigger: ".nature", start: "top bottom", end: "bottom top", scrub: 1.5 } });
  });
  $$("[data-speed]").forEach(function (el) {
    gsap.fromTo(el, { yPercent: -parseFloat(el.dataset.speed) * 2 }, { yPercent: parseFloat(el.dataset.speed) * 2, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(el, { clipPath: "inset(100% 0 0 0 round 999px)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } });
  });

  /* ── III — THE BRIDE: a ring of looks turns as you scroll; the front one is named ── */
  var BR = [
    { f: "bride-00.3", t: "بليسيه ينساب مع كل خطوة" }, { f: "bride-07.5", t: "الإطلالة كاملة بالطرحة" },
    { f: "bride-09.0", t: "صدر مطرّز يلتقط الضوء" }, { f: "bride-12.0", t: "اللمسة الأخيرة" },
    { f: "bride-13.5", t: "طرحة طويلة وكتف مطرّز" }, { f: "bride-10.5", t: "تفاصيل تُرى عن قرب" },
    { f: "bride-01.5", t: "القماش في حركة" }, { f: "bride-03.0", t: "ليلة في القصر" },
    { f: "bride-04.5", t: "إشراقة العروس" }, { f: "bride-15.0", t: "عروس إلنارا" }
  ];
  var N = BR.length, ring = $("#brRing"), wrap = $("#brWrap"), stage = $("#brStage"), brNum = $("#brNum"), brTxt = $("#brTxt");
  ring.innerHTML = BR.map(function (b, i) { return '<figure class="br-cell" data-full="assets/img/' + b.f + '.webp" data-cursor="افتحي" tabindex="0" role="button" aria-label="' + b.t + ' — افتحي الصورة ' + (i + 1) + '"><img src="assets/img/' + b.f + '.webp" alt="' + b.t + ' — مجموعة العرائس من إلنارا كوتور" loading="lazy" decoding="async"></figure>'; }).join("");
  var cells = $$(".br-cell", ring), RAD = 400, lean = { v: 0 }, shown = -1, spin = { s: 0, d: 0 }, STEP = 360 / N;
  function spinSet() { gsap.set(ring, { rotationY: spin.s + spin.d }); ringShade(); }
  function ringLayout() {
    var cw = innerWidth <= 900 ? Math.min(innerWidth * 0.36, 190, innerHeight * 0.24) : Math.min(innerWidth * 0.15, 250, innerHeight * 0.3);
    stage.style.setProperty("--cw", cw + "px");
    RAD = Math.round(cw / (2 * Math.tan(Math.PI / N)) * 1.2);
    cells.forEach(function (c, i) { c.style.transform = "rotateY(" + (i * 360 / N) + "deg) translateZ(" + RAD + "px)"; });
    wrapT();
  }
  function wrapT() { wrap.style.transform = "translateZ(" + -RAD + "px) rotateX(-8deg) rotateZ(" + lean.v.toFixed(2) + "deg)"; }
  function ringShade() {
    var rot = spin.s + spin.d, best = 0, bc = -2;
    cells.forEach(function (c, i) {
      var cos = Math.cos((i * 360 / N + rot) * Math.PI / 180), k = (cos + 1) / 2;
      c.style.opacity = (0.28 + 0.72 * k).toFixed(3);
      c.style.filter = cos > 0.92 ? "" : "brightness(" + (0.82 + 0.18 * k).toFixed(3) + ") saturate(" + (0.7 + 0.3 * k).toFixed(3) + ")";
      if (cos > bc) { bc = cos; best = i; }
    });
    if (best !== shown) { shown = best; brNum.textContent = pad2(best + 1); brTxt.textContent = BR[best].t; gsap.fromTo("#brCap", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: "expo.out" }); }
  }
  ringLayout(); ringShade();
  gsap.timeline({ scrollTrigger: { trigger: stage, pin: true, start: "top top", end: "+=300%", scrub: 1,
      onUpdate: function (s) {
        gsap.to(lean, { v: clamp(-12, 12, s.getVelocity() / -160), duration: 0.6, ease: "power3.out", overwrite: true, onUpdate: wrapT });
      } } })
    .to(spin, { s: -360 * (N - 1) / N, ease: "none", onUpdate: spinSet }, 0)
    .fromTo(".br-ghost", { xPercent: 12 }, { xPercent: -12, ease: "none" }, 0);

  // drag (mouse or a sideways swipe) adds to the scroll's turn, then settles on the nearest look
  var brScene = $("#brScene"), drag = null, dragged = false;
  function snapTo(d, dur) { gsap.to(spin, { d: d, duration: dur || 0.9, ease: "power3.out", overwrite: true, onUpdate: spinSet }); }
  function settle(extra) { var tot = spin.s + spin.d + (extra || 0); snapTo(Math.round(tot / STEP) * STEP - spin.s); }
  brScene.addEventListener("pointerdown", function (e) {
    if (e.button) return;
    gsap.killTweensOf(spin, "d");
    drag = { x: e.clientX, y: e.clientY, d: spin.d, lx: e.clientX, lt: performance.now(), v: 0, id: e.pointerId, on: false }; dragged = false;
  });
  brScene.addEventListener("pointermove", function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.x;
    if (!drag.on) {
      if (Math.abs(dx) < 6) return;
      if (Math.abs(e.clientY - drag.y) > Math.abs(dx)) { drag = null; return; }
      drag.on = true; dragged = true; try { brScene.setPointerCapture(e.pointerId); } catch (er) {}
    }
    var now = performance.now(); drag.v = (e.clientX - drag.lx) / Math.max(1, now - drag.lt); drag.lx = e.clientX; drag.lt = now;
    spin.d = drag.d + dx * (innerWidth <= 900 ? 0.42 : 0.26); spinSet();
  });
  function endDrag() { if (!drag) return; var on = drag.on, v = drag.v; drag = null; if (on) settle(clamp(-90, 90, v * 120)); }
  brScene.addEventListener("pointerup", endDrag); brScene.addEventListener("pointercancel", endDrag);
  brScene.addEventListener("click", function (e) { if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; } }, true);
  ring.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); settle(e.key === "ArrowLeft" ? -STEP : STEP); }
    else if ((e.key === "Enter" || e.key === " ") && e.target.closest(".br-cell")) { e.preventDefault(); e.target.click(); }
  });

  /* ── IV — THE MOSAIC: built tile by tile, then every tile turns ── */
  var moFrame = $("#moFrame"), steps = $$(".mo-step"), moTl = null, COLS = 7, ROWS = 9;
  function buildMosaic() {
    if (moTl) { moTl.scrollTrigger.kill(); moTl.kill(); }
    var W = moFrame.clientWidth, H = moFrame.clientHeight, tw = W / COLS, th = H / ROWS, html = "";
    for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) {
      var bp = "background-size:" + W + "px " + H + "px;background-position:" + (-c * tw) + "px " + (-r * th) + "px";
      html += '<div class="tile" style="left:' + (c * tw) + "px;top:" + (r * th) + "px;width:" + (tw + 0.6) + "px;height:" + (th + 0.6) + 'px"><i class="f a" style="background-image:url(assets/img/mosaic-1.webp);' + bp + '"></i><i class="f b" style="background-image:url(assets/img/mosaic-2.webp);' + bp + '"></i></div>';
    }
    moFrame.innerHTML = '<span class="mo-edge"></span>' + html + '<div class="mo-sh"><i></i></div>';
    var tiles = $$(".tile", moFrame);
    gsap.set(steps, { autoAlpha: 0, y: 30 }); gsap.set(steps[0], { autoAlpha: 1, y: 0 });
    moTl = gsap.timeline({ scrollTrigger: { trigger: "#moStage", pin: true, start: "top top", end: "+=320%", scrub: 1 } });
    var sheen = $(".mo-sh i", moFrame), edge = $(".mo-edge", moFrame);
    moTl.from(edge, { opacity: 0.25, scale: 1.05, duration: 0.8, ease: "power2.out" }, 0.3)
      .fromTo(sheen, { xPercent: -80 }, { xPercent: 80, duration: 0.6, ease: "power1.inOut" }, 1.05)
      .fromTo(sheen, { xPercent: -80 }, { xPercent: 80, duration: 0.6, ease: "power1.inOut", immediateRender: false }, 3.0);
    moTl.from(tiles, { x: function () { return R(-W * 1.5, W * 1.5); }, y: function () { return R(-H, H); }, z: function () { return R(-900, 400); },
        rotationX: function () { return R(-200, 200); }, rotationY: function () { return R(-200, 200); }, opacity: function () { return R(0, 0.45); }, duration: 1, ease: "power3.out",
        stagger: { amount: 0.9, from: "random" } }, 0)
      .to(steps[0], { autoAlpha: 0, y: -30, duration: 0.25 }, 1.75).to(steps[1], { autoAlpha: 1, y: 0, duration: 0.3 }, 1.9)
      .to(tiles, { rotationY: 180, duration: 0.55, ease: "power2.inOut", stagger: { amount: 1, grid: [ROWS, COLS], from: "start" } }, 1.9)
      .to(steps[1], { autoAlpha: 0, y: -30, duration: 0.25 }, 3.3).to(steps[2], { autoAlpha: 1, y: 0, duration: 0.3 }, 3.45)
      .to({}, { duration: 0.4 });
  }
  buildMosaic();
  moFrame.addEventListener("click", function () { openLb("assets/img/mosaic-" + (moTl && moTl.progress() > 0.6 ? 2 : 1) + ".webp", "فستان الفسيفساء من إلنارا كوتور"); });

  /* ── V — IN MOTION: the pleats part to show the gown moving ── */
  var pleats = $("#pleats"), flVid = $("#flVid");
  pleats.innerHTML = new Array(9).join("<i></i>") + "<i></i>";
  gsap.fromTo($$("i", pleats), { yPercent: 0 }, { yPercent: function (i) { return i % 2 ? -102 : 102; }, ease: "power2.inOut", stagger: { each: 0.05, from: "center" },
    scrollTrigger: { trigger: "#flFrame", start: "top 80%", end: "center 50%", scrub: 1 } });
  ScrollTrigger.create({ trigger: "#flFrame", start: "top bottom", end: "bottom top", onToggle: function (s) {
    if (s.isActive && !reduce) { flVid.preload = "auto"; flVid.play().catch(function () {}); } else flVid.pause();
  } });
  var mq1 = gsap.to("#mq1", { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
  var mq2 = gsap.fromTo("#mq2", { xPercent: -50 }, { xPercent: 0, duration: 44, ease: "none", repeat: -1 });
  if (reduce) { mq1.pause(); mq2.pause(); }
  ScrollTrigger.create({ trigger: ".marquee", start: "top bottom", end: "bottom top", onUpdate: function (s) {
    var k = 1 + Math.min(Math.abs(s.getVelocity()) / 250, 6);
    [mq1, mq2].forEach(function (t) { gsap.to(t, { timeScale: k, duration: 0.2, overwrite: true, onComplete: function () { gsap.to(t, { timeScale: 1, duration: 1.2 }); } }); });
  } });

  /* ── VI — ORDER: swatches stack as you read ── */
  var cards = $$(".card");
  cards.forEach(function (c, i) {
    if (i === cards.length - 1) return;
    gsap.to($(".card-in", c), { scale: 0.9, rotation: i % 2 ? 1.2 : -1.2, opacity: 0.55, ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 25%", scrub: true } });
  });

  /* ── seams: a stitched line runs across each chapter as it arrives ── */
  $$(".chapter, .visit").forEach(function (sec) {
    if (sec.id === "journey") return;
    var sm = document.createElement("div"); sm.className = "seam"; sm.setAttribute("aria-hidden", "true"); sm.innerHTML = '<svg aria-hidden="true"><use href="#gz-div"/></svg>';
    sec.insertBefore(sm, sec.firstChild);
    gsap.fromTo(sm, { "--s": 0 }, { "--s": 1, ease: "none", scrollTrigger: { trigger: sec, start: "top 95%", end: "top 45%", scrub: true } });
  });

  /* ── VISIT + FOOTER ── */
  $$(".vs-col").forEach(function (col) {
    gsap.fromTo(col, { yPercent: -parseFloat(col.dataset.lag) / 2 }, { yPercent: parseFloat(col.dataset.lag) / 2, ease: "none", scrollTrigger: { trigger: ".visit", start: "top bottom", end: "bottom top", scrub: true } });
  });
  var ft = SplitText.create("#ftMast", { type: "chars", charsClass: "char" });
  gsap.from(ft.chars, { yPercent: 100, opacity: 0, duration: 1.4, ease: "expo.out", stagger: { each: 0.06, from: "center" }, scrollTrigger: { trigger: ".foot", start: "top 85%" } });

  /* ── cursor + magnetic buttons ── */
  if (fine) {
    var cur = $("#cur"), curT = $("#curT");
    var cx = gsap.quickTo(cur, "x", { duration: 0.35, ease: "power3" }), cy = gsap.quickTo(cur, "y", { duration: 0.35, ease: "power3" });
    addEventListener("mousemove", function (e) { cx(e.clientX); cy(e.clientY); if (!cur.classList.contains("live")) { gsap.set(cur, { x: e.clientX, y: e.clientY }); cur.classList.add("live"); } });
    document.addEventListener("mouseleave", function () { cur.classList.remove("live"); });
    document.addEventListener("mouseover", function (e) {
      var t = e.target.closest("[data-cursor]");
      cur.classList.toggle("big", !!t); curT.textContent = t ? t.getAttribute("data-cursor") : "";
    });
    $$("[data-magnet]").forEach(function (b) {
      b.addEventListener("mousemove", function (e) { var r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.4, duration: 0.4, ease: "power3" }); });
      b.addEventListener("mouseleave", function () { gsap.to(b, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1,.4)" }); });
    });
  }

  /* ── lightbox ── */
  var lb = $("#lb"), lbImg = $("#lbImg"), lastFocus = null;
  function openLb(src, alt) {
    lastFocus = document.activeElement; lbImg.src = src; lbImg.alt = alt || "";
    lb.hidden = false; requestAnimationFrame(function () { lb.classList.add("open"); });
    if (lenis) lenis.stop(); $("#lbX").focus();
  }
  function closeLb() {
    lb.classList.remove("open"); if (lenis) lenis.start();
    setTimeout(function () { lb.hidden = true; lbImg.removeAttribute("src"); }, 450);
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) { var f = e.target.closest("[data-full]"); if (f) openLb(f.getAttribute("data-full"), ($("img", f) || {}).alt); });
  lb.addEventListener("click", closeLb);
  addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });

  /* ── resize: rebuild what depends on size ── */
  var lastW = innerWidth, rt;
  addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () { if (Math.abs(innerWidth - lastW) < 40) return; lastW = innerWidth; ringLayout(); buildMosaic(); ScrollTrigger.refresh(); }, 200);
  });

  intro();
  }
})();
