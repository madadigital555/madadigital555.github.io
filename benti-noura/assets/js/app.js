/* بنتي نوارة — "كل فستان له حكاية فرح صغيرة" (from their own caption).
   A little girl's invitations: untie the satin bow, open the envelope, the dress comes out; each occasion is a
   gatefold card; details under a pearl loupe; a closet strung with pearls; reels in an arched mirror; place cards.
   GSAP 3.13 (ScrollTrigger, SplitText) + Lenis. Arabic is split by words only — never by characters. */
(function () {
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var IMG = "assets/img/";
  var IG = "https://www.instagram.com/benti.noura/";
  var wide = function () { return innerWidth > 820; };

  /* ── content (every quote is from their own Instagram captions / bio / Linktree) ── */
  var CHAPTERS = [
    { inv: "العيد", no: "01", title: "فساتين <em>العيد</em>", img: "ch-eid", mini: "ch-eid-m", pos: "50% 35%",
      alt: "فستان وردي من الدانتيل المكسّر من تشكيلة جديد العيد", q: "جزء من تشكيلة جديد العيد محلات بنتي نوارة",
      src: "من منشورهم على إنستغرام", meta: [["جديد العيد 2025", ""], ["فساتين العيد", "r"]] },
    { inv: "الزواج", no: "02", title: "أهل الزواج <em>وأخت العروس</em>", img: "ch-wed", mini: "ch-wed-m", pos: "50% 60%",
      alt: "صغيرتان بفستانين أبيضين بفيونكة كبيرة في قاعة زواج", q: "لحظات لا تُنسى ✨🤍 ارقى فساتين الاطفال",
      src: "من منشورهم على إنستغرام", meta: [["فساتين اهل الزواج", ""], ["اخت العروس", "r"]] },
    { inv: "السهرة", no: "03", title: "فساتين <em>السهرات</em>", img: "ch-eve", mini: "ch-eve-m", pos: "50% 30%",
      alt: "فستان سهرة عاجي بفيونكة كبيرة على الظهر وتطريز ورود", q: "ارقى فساتين السهرات اطفال مقاسات 1 - 14 سنه يوجد تفصيل حسب الطلب",
      src: "توصيل لجميع المناطق ودول الخليج", meta: [["مقاسات 1 - 14 سنة", ""], ["تفصيل حسب الطلب", "r"]] },
    { inv: "رمضان", no: "04", title: "مجموعة <em>رمضان</em>", img: "ch-ram", mini: "ch-ram-m", pos: "50% 30%",
      alt: "جلابية أطفال سماوية بتطريز وجيب وحقيبة صغيرة من مجموعة رمضان", q: "مجموعة رمضان 🌙 ✨ مقاسات 4 سنوات - 16 سنه",
      src: "من منشورهم على إنستغرام", meta: [["قرقيعان", ""], ["فساتين رمضان", "r"]] }
  ];
  var LOUPES = [
    { img: "lp-pearl", k: "الأكمام", h: "حبّات اللؤلؤ", q: "الأكمام: مغطاة بالكامل بحبات اللؤلؤ والخرز الدقيق لتعطي بريقاً ساحراً.", s: "الفستان الوردي الملكي" },
    { img: "lp-lace", k: "التنورة", h: "تطريز ودانتيل", q: "تطريز أبيض بارز يغطي تنورة الفستان بالكامل مع حواف دانتيل منقوشة", s: "فستان الفخامة الكلاسيكي — مقاسات من 6 شهور الى 12 سنه · لونين ابيض و وردي" },
    { img: "lp-blue", k: "النقشة", h: "زهور سماوية", q: "نقوش زهور زرقاء ناعمة على خلفية بيضاء، مع أكمام منفوخة تنتهي بدانتيل فاخر.", s: "الفستان السماوي الكلاسيكي" },
    { img: "lp-collar", k: "الياقة", h: "فستان تركي", q: "فستان تركي جديد مقاسات صغيره وكبيره", s: "للطلب والتوصيل عبر الواتس او زيارة اقرب فرع" }
  ];
  var CLOSET = [
    ["cl-01", "ساتان عاجي", "التشكيلة الجديدة"], ["cl-06", "وردي بأكمام", "التشكيلة الجديدة"], ["cl-03", "زهور كحلية", "من المحل"],
    ["cl-04", "دانتيل بطبقات", "التشكيلة الجديدة"], ["cl-05", "أورجانزا وورد", "من المحل"], ["cl-07", "دانتيل وحقيبة لؤلؤ", "جديد العيد"],
    ["cl-08", "تول وردي", "التشكيلة الجديدة"], ["cl-02", "شامبين مطرّز", "التشكيلة الجديدة"], ["cl-09", "ساتان وزهرة", "من المحل"],
    ["cl-10", "مطرّز بالكشكش", "مجموعة رمضان"], ["cl-11", "أبيض مطرّز", "التشكيلة الجديدة"], ["cl-12", "أورجانزا مزهّرة", "من المحل"]
  ];
  var CLIPS = [
    { f: "mo-1", chip: "التشكيلة الجديدة", cap: "«كل فستان له حكاية فرح صغيرة ✨ مرّوا علينا في المحل واكتشفوا التشكيلة الجديدة بأنفسكم.»" },
    { f: "mo-2", chip: "فستان السهرة", cap: "«ارقى فساتين السهرات اطفال — يوجد تفصيل حسب الطلب.»" },
    { f: "mo-3", chip: "جديد العيد", cap: "«جزء من تشكيلة جديد العيد محلات بنتي نوارة.»" }
  ];
  var PLACES = [
    { c: "الخبر", m: "فلامنجو مول", a: "مجمع فلامنجو بارك، الثقبة، الخبر", u: "https://maps.app.goo.gl/kMKnUSutXAZwnmAf9" },
    { c: "الدمام", m: "مجمع مارينا", a: "طريق الخليج، حي السلام، الدمام", u: "https://maps.app.goo.gl/jtm1AUe5fEkb2wmR6" },
    { c: "الرياض", m: "مجمع العليا", a: "العليا مول، حي الورود، الرياض", u: "https://maps.app.goo.gl/tEsMB9kbBPjj3yjm6" },
    { c: "الرياض", m: "مارينا مول", a: "طريق الملك فهد، العليا، الرياض", u: "https://maps.app.goo.gl/3hos9qFBqUoJG5v28" },
    { c: "الرياض", m: "الحياة مول", a: "ورد في منشوراتهم الأخيرة: «الرياض الحياة مول ( ايڤيت )»", u: IG, soft: true }
  ];

  /* ── build DOM ── */
  var BOW = '<svg viewBox="0 0 120 90" aria-hidden="true"><use href="#bowShape"/></svg>';
  var chapters = $("#chapters");
  chapters.innerHTML = CHAPTERS.map(function (c) {
    return '<article class="chap' + (CHAPTERS.indexOf(c) % 2 ? " alt" : "") + '" aria-label="' + c.inv + '">' +
      '<div class="chap-t"><p class="chap-no">الدعوة ' + ["الأولى", "الثانية", "الثالثة", "الرابعة"][CHAPTERS.indexOf(c)] + '</p><h3>' + c.title + '</h3>' +
      '<p class="tag"><q>' + c.q + '</q><small>' + c.src + '</small></p>' +
      '<div class="chap-meta">' + c.meta.map(function (m) { return '<span class="' + m[1] + '">' + m[0] + '</span>'; }).join("") + '</div></div>' +
      '<div class="gate">' +
        '<div class="gate-photo"><img src="' + IMG + c.img + '.webp" alt="' + c.alt + '" loading="lazy" style="object-position:' + c.pos + '"></div>' +
        '<div class="gate-mini"><img src="' + IMG + c.mini + '.webp" alt="" loading="lazy"></div>' +
        '<p class="m-quote">«' + c.q + '»<small>' + c.src + '</small></p>' +
        '<div class="door door-r"><b></b><i>بنتي</i></div><div class="door door-l"><b></b><i>نوارة</i></div>' +
        '<div class="seal"><i class="rb"></i>' + BOW + '<span class="card"><span class="s-k">دعوة إلى</span><span class="s-t">' + c.inv + '</span></span></div>' +
      '</div></article>';
  }).join("");

  var loupes = $("#loupes");
  loupes.innerHTML = LOUPES.map(function (l) {
    return '<div class="loupe' + (LOUPES.indexOf(l) % 2 ? " alt" : "") + '"><div class="lp-ring"><div class="lp-img"><img src="' + IMG + l.img + '.webp" alt="' + l.h + ' — تفصيل من فستان بنتي نوارة" loading="lazy"></div><div class="lp-pearls"></div></div>' +
      '<div class="lp-t"><p class="lp-k">' + l.k + '</p><h3>' + l.h + '</h3><q>' + l.q + '</q><small>' + l.s + '</small></div></div>';
  }).join("");
  $$(".lp-pearls").forEach(function (box) {
    var n = 30, html = "";
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2, s = (i % 3 === 0) ? 1.25 : 1;
      html += '<i style="left:' + (50 + 50 * Math.cos(a)).toFixed(2) + '%;top:' + (50 + 50 * Math.sin(a)).toFixed(2) + '%;transform:scale(' + s + ')"></i>';
    }
    box.innerHTML = html;
  });

  var hangers = $("#hangers");
  hangers.innerHTML = CLOSET.map(function (c, i) {
    return '<div class="hanger" data-i="' + i + '"><span class="pearl"></span><figure><img src="' + IMG + c[0] + '.webp" alt="' + c[1] + ' — من بنتي نوارة" loading="lazy">' +
      '<figcaption><b>' + c[1] + '</b><span>' + c[2] + '</span></figcaption></figure></div>';
  }).join("");

  var mirrorIn = $("#mirrorIn"), chips = $("#moChips"), moCap = $("#moCap");
  mirrorIn.innerHTML = CLIPS.map(function (c, i) {
    return '<video muted playsinline preload="none" poster="assets/video/' + c.f + '.jpg" style="opacity:' + (i ? 0 : 1) + '" aria-label="مقطع من حساب بنتي نوارة: ' + c.chip + '"><source src="assets/video/' + c.f + '.mp4" type="video/mp4"></video>';
  }).join("");
  chips.innerHTML = CLIPS.map(function (c, i) { return '<button role="tab" aria-selected="' + (i ? "false" : "true") + '" data-i="' + i + '">' + c.chip + '</button>'; }).join("");

  $("#places").innerHTML = PLACES.map(function (p) {
    return '<a class="place' + (p.soft ? " soft" : "") + '" href="' + p.u + '" target="_blank" rel="noopener"><span class="pc">' +
      '<span class="pl-city">' + p.c + '</span><span class="pl-mall">' + p.m + '</span><span class="pl-addr">' + p.a + '</span>' +
      '<span class="pl-go">' + (p.soft ? "التفاصيل في إنستغرام" : "افتحي الخريطة ↖") + '</span></span></a>';
  }).join("");

  /* pearls scattered in the hero */
  var pearls = $("#pearls"), ph = "";
  var PP = [[8, 22, 14], [16, 70, 9], [88, 18, 11], [92, 64, 16], [74, 86, 8], [26, 90, 12], [60, 12, 7], [4, 48, 7], [96, 40, 6], [40, 80, 6]];
  PP.forEach(function (p) { ph += '<i style="left:' + p[0] + '%;top:' + p[1] + '%;width:' + p[2] + 'px;height:' + p[2] + 'px"></i>'; });
  pearls.innerHTML = ph;

  /* mirror pearls along the arch */
  function pearlMirror() {
    var m = $("#mirror"), box = $(".mirror-pearls"), w = m.offsetWidth, h = m.offsetHeight, r = w / 2, inset = 7, html = "";
    var R = r - inset, pts = [];
    for (var i = 0; i <= 18; i++) { var a = Math.PI + (i / 18) * Math.PI; pts.push([r + R * Math.cos(a), r + R * Math.sin(a)]); }
    var side = h - r - 22, ns = Math.max(4, Math.round(side / 26));
    for (var j = 1; j <= ns; j++) { var y = r + (j / ns) * side; pts.push([inset, y]); pts.push([w - inset, y]); }
    pts.forEach(function (p) { html += '<i style="left:' + p[0].toFixed(1) + 'px;top:' + p[1].toFixed(1) + 'px"></i>'; });
    box.innerHTML = html;
  }
  pearlMirror();

  /* ── lightbox (closet) ── */
  var lb = $("#lb"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
  hangers.addEventListener("click", function (e) {
    var h = e.target.closest(".hanger"); if (!h) return;
    var c = CLOSET[+h.dataset.i];
    lbImg.src = IMG + c[0] + ".webp"; lbImg.alt = c[1]; lbCap.textContent = c[1] + " — " + c[2];
    lb.hidden = false; if (lenis) lenis.stop();
  });
  function closeLb() { lb.hidden = true; if (lenis) lenis.start(); }
  $("#lbX").addEventListener("click", closeLb);
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });

  /* ── video: lazy, plays only near the viewport ── */
  var vids = $$("video", mirrorIn), cur = 0, inView = false;
  function warm(i) { var v = vids[i]; if (v.preload !== "auto") { v.preload = "auto"; v.load(); } }
  function show(i) {
    cur = i;
    vids.forEach(function (v, k) { v.style.opacity = k === i ? 1 : 0; if (k !== i) v.pause(); });
    $$("button", chips).forEach(function (b, k) { b.setAttribute("aria-selected", k === i ? "true" : "false"); });
    moCap.textContent = CLIPS[i].cap;
    if (inView) { warm(i); var v = vids[i]; v.currentTime = 0; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  }
  chips.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) show(+b.dataset.i); });
  vids.forEach(function (v, k) { v.addEventListener("ended", function () { if (k === cur) show((cur + 1) % vids.length); }); });

  var nav = $("#nav");
  var lenis = null;

  if (!window.gsap || !window.ScrollTrigger) {
    document.documentElement.classList.add("static");
    $("#stage").classList.add("static");
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);

  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  ScrollTrigger.create({ start: 80, end: "max", onToggle: function (s) { nav.classList.toggle("solid", s.isActive); } });

  if (reduce) {
    /* calm, static version: an opened invitation, open gatefolds, no pinning */
    $("#stage").classList.add("static");
    gsap.set("#bow, #ribbon", { autoAlpha: 0 });
    gsap.set("#envFlap", { rotationX: 180, transformPerspective: 1400, zIndex: 1 });
    gsap.set("#envCard", { top: "-55%" });
    gsap.set(".door, .seal", { autoAlpha: 0 });
    gsap.set(".gate-photo img, .lp-ring .lp-img img", { scale: 1 });
    gsap.set(".lp-ring .lp-img", { clipPath: "circle(50% at 50% 50%)" });
    ScrollTrigger.create({ trigger: "#mirror", start: "top 85%", end: "bottom 15%", onToggle: function (s) { inView = s.isActive; if (inView) warm(cur); else vids[cur].pause(); } });
    return;
  }

  /* ── 1 · HERO: untie → open → the dress comes out ── */
  var stage = $("#stage"), env = $("#env"), card = $("#envCard");
  function geo() {
    var s = stage.getBoundingClientRect(), e = env.getBoundingClientRect();
    var W = s.width, H = s.height, eL = e.left - s.left, eT = e.top - s.top, ew = e.width, eh = e.height;
    var navH = nav.offsetHeight, f;
    if (wide()) { var fh = H - navH - 36, fw = Math.min(fh * 0.74, W * 0.42); f = { l: (W - fw) / 2, t: navH + 18, w: fw, h: fh, r: 6 }; }
    else f = { l: 0, t: 0, w: W, h: H, r: 0 };
    return { eL: eL, eT: eT, ew: ew, eh: eh, f: f };
  }
  var G = geo();
  addEventListener("resize", function () { G = geo(); });
  gsap.set(card, { left: function () { return G.ew * 0.05; }, top: function () { return G.eh * 0.07; }, width: function () { return G.ew * 0.9; }, height: function () { return G.eh * 0.86; } });

  var htl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: "#hero", start: "top top", end: function () { return "+=" + Math.round(innerHeight * 1.9); }, pin: true, scrub: 0.6, invalidateOnRefresh: true, onRefreshInit: function () { G = geo(); } }
  });
  htl.to("#cue", { autoAlpha: 0, duration: 0.05 }, 0)
    .to(".bow-loop-r", { rotation: 55, x: 30, y: -10, autoAlpha: 0, duration: 0.16 }, 0.02)
    .to(".bow-loop-l", { rotation: -55, x: -30, y: -10, autoAlpha: 0, duration: 0.16 }, 0.02)
    .to(".bow-tail-r", { rotation: 30, y: 40, autoAlpha: 0, duration: 0.16 }, 0.04)
    .to(".bow-tail-l", { rotation: -30, y: 40, autoAlpha: 0, duration: 0.16 }, 0.04)
    .to(".bow-knot, .bow-pearl", { scale: 0, transformOrigin: "50% 50%", autoAlpha: 0, duration: 0.1 }, 0.1)
    .to(".rb-h", { scaleX: 0, duration: 0.14 }, 0.1)
    .to(".rb-v", { scaleY: 0, duration: 0.14 }, 0.1)
    .fromTo("#envFlap", { rotationX: 0, transformPerspective: 1400 }, { rotationX: 180, duration: 0.24, ease: "power1.inOut" }, 0.18)
    .set("#envFlap", { zIndex: 1 }, 0.3)
    .to(card, { top: function () { return G.eh * 0.07 - G.eh * 0.78; }, height: function () { return G.eh * 0.95; }, duration: 0.2, ease: "power1.out" }, 0.4)
    .set(card, { zIndex: 10 }, 0.6)
    .to(card, {
      left: function () { return G.f.l - G.eL; }, top: function () { return G.f.t - G.eT; },
      width: function () { return G.f.w; }, height: function () { return G.f.h; }, borderRadius: function () { return G.f.r; },
      duration: 0.3, ease: "power2.inOut"
    }, 0.6)
    .to(".env-back, .env-front, #envFlap", { autoAlpha: 0, y: 50, duration: 0.18 }, 0.62)
    .to("#heroCopy", { autoAlpha: 0, y: -30, duration: 0.12 }, 0.2)
    .to("#pearls i", { y: function (i) { return -80 - i * 14; }, duration: 0.9 }, 0)
    .to("#cardCap", { autoAlpha: 1, duration: 0.12 }, 0.84)
    .fromTo("#hsR, #hsL", { autoAlpha: 0, y: 30, yPercent: -50 }, { autoAlpha: 1, y: 0, yPercent: -50, duration: 0.14, stagger: 0.03 }, 0.82)
    .to({}, { duration: 0.06 });

  /* gentle bow breathing before the first scroll */
  var breathe = gsap.to("#bow", { scale: 1.04, duration: 1.6, yoyo: true, repeat: -1, ease: "sine.inOut", transformOrigin: "50% 50%" });
  ScrollTrigger.create({ trigger: "#hero", start: "top+=10 top", onEnter: function () { breathe.pause(); gsap.to("#bow", { scale: 1, duration: 0.3 }); }, onLeaveBack: function () { breathe.play(); } });

  /* intro */
  gsap.from(".eyebrow, .h-title", { y: 26, autoAlpha: 0, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.1 });
  gsap.from("#env", { y: 60, autoAlpha: 0, duration: 1.1, ease: "power3.out", delay: 0.25 });

  /* ── 2 · LETTER ── */
  if (window.SplitText) (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
    $$("[data-words]").forEach(function (el) {
      var st = SplitText.create(el, { type: "words", wordsClass: "w" });
      gsap.from(st.words, { yPercent: 60, autoAlpha: 0, duration: 0.7, stagger: 0.035, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } });
    });
    ScrollTrigger.refresh();
  });
  gsap.from(".paper", { y: 60, autoAlpha: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".letter", start: "top 80%" } });
  gsap.from("#shopfront", { rotation: 6, y: 80, autoAlpha: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: "#shopfront", start: "top 90%" } });
  var num = $(".num");
  ScrollTrigger.create({ trigger: num, start: "top 90%", once: true, onEnter: function () {
    var o = { v: 0 }; gsap.to(o, { v: 110, duration: 1.6, ease: "power2.out", onUpdate: function () { num.textContent = Math.round(o.v); } });
  } });

  /* ── 3 · INVITATIONS: untie, open the gatefold ── */
  $$(".chap").forEach(function (ch) {
    var tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ch, start: "top top", end: "+=110%", pin: true, scrub: 0.6 } });
    tl.to($$(".seal svg", ch), { scale: 0, rotation: 90, autoAlpha: 0, duration: 0.14, transformOrigin: "50% 50%" }, 0.02)
      .to($$(".seal .rb", ch), { scaleX: 0, duration: 0.14 }, 0.04)
      .to($$(".seal .card", ch), { y: -40, autoAlpha: 0, duration: 0.14 }, 0.1)
      .fromTo($(".door-r", ch), { rotationY: 0, transformPerspective: 1600 }, { rotationY: 104, duration: 0.38, ease: "power1.inOut" }, 0.18)
      .fromTo($(".door-l", ch), { rotationY: 0, transformPerspective: 1600 }, { rotationY: -104, duration: 0.38, ease: "power1.inOut" }, 0.18)
      .to($$(".door", ch), { autoAlpha: 0, duration: 0.06 }, 0.52)
      .fromTo($(".gate-photo img", ch), { scale: 1.18 }, { scale: 1, duration: 0.7 }, 0.18)
      .fromTo($(".gate-mini", ch), { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.18, ease: "power2.out" }, 0.56)
      .fromTo($(".tag", ch), { x: -30, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.16, ease: "power2.out" }, 0.6)
      .fromTo($(".m-quote", ch), { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.14, ease: "power2.out" }, 0.66)
      .to({}, { duration: 0.18 });
    gsap.from($$(".chap-t > *:not(.tag)", ch), { y: 30, autoAlpha: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ch, start: "top 70%" } });
  });
  gsap.from("#invites .sec-head > *", { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: "#invites", start: "top 80%" } });

  /* ── 4 · LOUPES ── */
  $$(".loupe").forEach(function (lp) {
    var tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: lp, start: "top 88%", end: "center 52%", scrub: 0.7 } });
    tl.fromTo($(".lp-img", lp), { clipPath: "circle(16% at 50% 50%)" }, { clipPath: "circle(50% at 50% 50%)", duration: 1 }, 0)
      .fromTo($(".lp-img img", lp), { scale: 1.55 }, { scale: 1, duration: 1 }, 0)
      .fromTo($$(".lp-pearls i", lp), { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.3, stagger: 0.02 }, 0.25)
      .fromTo($(".lp-t", lp), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5 }, 0.3);
  });
  gsap.from("#close .sec-head > *", { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: "#close", start: "top 80%" } });

  /* ── 5 · CLOSET on a string of pearls ── */
  var strand = $("#strand"), hs = $$(".hanger"), pathEl = $("#stringPath"), svg = $("#string");
  function drawString() {
    var sb = strand.getBoundingClientRect(), pts = hs.map(function (h) { var p = $(".pearl", h).getBoundingClientRect(); return [p.left + p.width / 2 - sb.left, p.top + p.height / 2 - sb.top]; });
    pts.sort(function (a, b) { return a[0] - b[0]; });
    var y = pts.length ? pts[0][1] : 0, d = "M 0 " + (y - 14) + " Q " + (pts[0][0] / 2) + " " + (y + 8) + " " + pts[0][0] + " " + y;
    for (var i = 1; i < pts.length; i++) { var mx = (pts[i - 1][0] + pts[i][0]) / 2; d += " Q " + mx + " " + (y + 30) + " " + pts[i][0] + " " + y; }
    d += " Q " + ((pts[pts.length - 1][0] + sb.width) / 2) + " " + (y + 8) + " " + sb.width + " " + (y - 14);
    svg.setAttribute("viewBox", "0 0 " + sb.width + " 80"); svg.style.width = sb.width + "px"; pathEl.setAttribute("d", d);
  }
  var swing = hs.map(function (h) { return gsap.quickTo(h, "rotation", { duration: 0.9, ease: "elastic.out(1, 0.35)" }); });
  var dist = function () { return Math.max(0, strand.scrollWidth - innerWidth); };
  gsap.to(strand, {
    x: function () { return dist(); }, ease: "none",
    scrollTrigger: {
      trigger: "#clPin", start: "top top", end: function () { return "+=" + dist(); }, pin: true, scrub: 0.5, invalidateOnRefresh: true,
      onRefresh: function () { gsap.set(hs, { rotation: 0 }); drawString(); },
      onUpdate: function (s) { var v = gsap.utils.clamp(-6, 6, s.getVelocity() / 320); swing.forEach(function (q, i) { q(v * (0.7 + (i % 3) * 0.15)); }); }
    }
  });
  gsap.from(".cl-head > *", { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: "#closet", start: "top 70%" } });

  ScrollTrigger.create({
    trigger: "#moments", start: "top 140%", end: "bottom -40%",
    onEnter: function () { warm(cur); },
    onToggle: function (s) { if (s.isActive) warm(cur); }
  });
  ScrollTrigger.create({
    trigger: "#mirror", start: "top 85%", end: "bottom 15%",
    onToggle: function (s) {
      inView = s.isActive;
      var v = vids[cur];
      if (inView) { warm(cur); var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
    }
  });

  /* ── 6 · MIRROR ── */
  gsap.from("#mirror", { y: 80, autoAlpha: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: "#moments", start: "top 75%" } });
  gsap.from(".mo-text > *", { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: "#moments", start: "top 75%" } });

  /* ── 7 · PLACE CARDS stand up ── */
  gsap.from(".place", { rotationX: -75, autoAlpha: 0, y: 30, transformOrigin: "50% 100%", duration: 1, stagger: 0.1, ease: "back.out(1.4)", scrollTrigger: { trigger: "#places", start: "top 85%" } });
  gsap.from("#visit .sec-head > *, .visit-more > *", { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: "#visit", start: "top 80%" } });
  gsap.from(".foot-bow", { scale: 0.3, rotation: -20, autoAlpha: 0, duration: 1.2, ease: "elastic.out(1, 0.5)", scrollTrigger: { trigger: ".foot", start: "top 85%" } });

  addEventListener("load", function () { pearlMirror(); ScrollTrigger.refresh(); });
  var rT; addEventListener("resize", function () { clearTimeout(rT); rT = setTimeout(pearlMirror, 150); });
})();
