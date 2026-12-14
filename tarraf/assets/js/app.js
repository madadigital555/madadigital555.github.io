/* ترف — the evening at the boutique, from the doors opening at 4:15 to closing at 10:45.
   The sky (sun, moon, stars) and the clock follow your scroll. GSAP (ScrollTrigger, SplitText) + Lenis.
   Ideas adapted from Codrops experiments (MIT): ColumnScroll, DepthScrollEffects (corridor), LookbookHoverEffects. */
(function () {
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(pointer: fine)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var pad2 = function (n) { return (n < 10 ? "0" : "") + n; };
  var arNum = function (s) { return String(s).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); };

  if (!window.gsap || !window.ScrollTrigger) { var c0 = $("#curtain"); if (c0) c0.remove(); return; }
  gsap.registerPlugin(ScrollTrigger, SplitText);
  var clamp = gsap.utils.clamp, lerp = gsap.utils.interpolate;

  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  var IG = "https://ig.me/m/tarraf.boutique";
  var LOOKS = [
    { f: "velvet-1", n: "مخمل وساتان", d: "صدر مخمل أسود بلا أكتاف وتنورة ساتان بقصّة حورية." },
    { f: "cape-1", n: "ترتر بحري بكاب", d: "ترتر بلون البحر مع كاب شيفون ينساب من الكتفين." },
    { f: "blush-1", n: "وردي لامع", d: "كورسيه وردي وتنورة منفوشة بترتر ناعم." },
    { f: "lace-1", n: "دانتيل الليل", d: "دانتيل كحلي بقصّة حورية وفتحة صدر ناعمة." },
    { f: "glitter-1", n: "مخمل ولمعة", d: "صدر مخمل كحلي وتنورة واسعة بلمعة زرقاء." },
    { f: "ruby-1", n: "ياقوتي", d: "ترتر أحمر بأكمام طويلة وقصّة حورية." },
    { f: "floral-1", n: "ساتان وورد", d: "ساتان كحلي مكشوف الأكتاف وتنورة مطرّزة بالورد." },
    { f: "velvet-2", n: "مخمل بذيل واسع", d: "مخمل أسود وتنورة ساتان تدور مع كل خطوة." },
    { f: "cape-2", n: "كاب الشيفون", d: "حركة الكاب من الكتف إلى الأرض." },
    { f: "lace-2", n: "دانتيل بفتحة V", d: "دانتيل كحلي مطرّز بقصّة مستقيمة." }
  ];
  var MORE = [
    { f: "blush-2", n: "وردي منفوش", d: "الوردي نفسه — بحركة." },
    { f: "glitter-2", n: "لمعة زرقاء", d: "تنورة واسعة تلمع تحت الضوء." },
    { f: "floral-3", n: "ورد على الساتان", d: "تطريز ورد على تنورة كحلي." },
    { f: "velvet-3", n: "مخمل ودوران", d: "تنورة ساتان تأخذ الضوء." },
    { f: "floral-2", n: "كتف مكشوف", d: "ساتان كحلي وفيونكة على الصدر." }
  ];

  /* ── the hour: sky colour, sun, moon, stars and the clock follow the scroll ── */
  var root = document.documentElement, clockT = $("#clockT"), sun = $("#sun"), shade = $("#shade");
  var skySun = $("#skySun"), skyMoon = $("#skyMoon"), skyStars = $("#skyStars");
  var SKY = ["#f7efe3", "#f7ebdc", "#f8e2c6", "#f5dbd2", "#efdfe6", "#e8e2ef", "#e4e1f0"];
  var HOR = ["#fbf3e6", "#fbe9d2", "#f9d9b6", "#f6d0c6", "#f1d5df", "#e9dcee", "#e3dcf0"];
  var MIN = [975, 1020, 1110, 1140, 1230, 1335, 1365];
  var stopsY = [];
  (function stars() {
    var s = 7, h = "";
    function rnd() { s = (s * 16807) % 2147483647; return s / 2147483647; }
    for (var i = 0; i < 46; i++) {
      var z = 0.5 + rnd() * 0.9;
      h += '<i style="left:' + (rnd() * 100).toFixed(2) + "%;top:" + (Math.pow(rnd(), 1.4) * 70).toFixed(2) + "%;transform:scale(" + z.toFixed(2) + ");animation-delay:" + (-rnd() * 4).toFixed(2) + 's"></i>';
    }
    skyStars.innerHTML = h;
  })();
  function topOf(el) { return el.getBoundingClientRect().top + scrollY; }
  function measureStops() {
    var max = ScrollTrigger.maxScroll(window), corr = $("#corr"), vh = innerHeight;
    stopsY = [0, topOf(corr), topOf(corr) + corr.offsetHeight - vh, topOf($("#studio")), topOf($("#look")), topOf($("#visit")) - vh * 0.3, max];
  }
  var lastMin = -1;
  function paintHour() {
    var y = scrollY, i = 0;
    while (i < stopsY.length - 2 && y > stopsY[i + 1]) i++;
    var t = clamp(0, 1, (y - stopsY[i]) / Math.max(1, stopsY[i + 1] - stopsY[i]));
    root.style.setProperty("--sky", lerp(SKY[i], SKY[i + 1], t));
    root.style.setProperty("--hor", lerp(HOR[i], HOR[i + 1], t));
    var mf = MIN[i] + (MIN[i + 1] - MIN[i]) * t, k = clamp(0, 1, (mf - 975) / 390), vw = innerWidth, vh = innerHeight;
    // the sun crosses the roof of the corridor and sets just before seven
    var s1 = clamp(0, 1, k / 0.42);
    skySun.style.transform = "translate3d(" + (vw * (0.66 - 0.2 * s1)).toFixed(1) + "px," + (vh * (0.13 + 0.8 * Math.pow(s1, 1.7))).toFixed(1) + "px,0)";
    skySun.style.opacity = (1 - clamp(0, 1, (s1 - 0.82) / 0.18)).toFixed(3);
    skySun.style.setProperty("--sunc", lerp("#f6dc9a", "#f3b39c", s1));
    // the moon rises over the lookbook and stands high by closing time
    var u = clamp(0, 1, (k - 0.4) / 0.6), e = 1 - Math.pow(1 - u, 2);
    var mx = vw <= 900 ? 1.04 - 0.22 * e : 1.04 - 0.34 * e, my = vw <= 900 ? 0.5 - 0.3 * e : 0.42 - 0.28 * e;
    skyMoon.style.transform = "translate3d(" + (vw * mx).toFixed(1) + "px," + (vh * my).toFixed(1) + "px,0)";
    skyMoon.style.opacity = clamp(0, 1, u / 0.15).toFixed(3);
    skyStars.style.opacity = (clamp(0, 1, (k - 0.55) / 0.3) * 0.95).toFixed(3);
    var m = Math.round(mf);
    if (m !== lastMin) {
      lastMin = m;
      var h = Math.floor(m / 60) % 12 || 12, mm = m % 60;
      clockT.textContent = arNum(h + ":" + pad2(mm)) + " م";
      sun.style.fill = lerp("#e0b560", "#b7a6d8", k);
      shade.setAttribute("cx", (29 - k * 12).toFixed(2));
    }
  }
  ScrollTrigger.addEventListener("refresh", function () { measureStops(); paintHour(); });
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: paintHour });

  var nav = $("#nav");
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: function () { nav.classList.toggle("solid", scrollY > 40); } });

  /* ── 4:15 HERO: columns of dresses stream past behind the door; then you step through into the corridor ── */
  var cols = $("#cols"), door = $("#door"), doorIn = $("#doorIn");
  var ALL = LOOKS.concat(MORE);
  function buildCols() {
    var n = innerWidth <= 900 ? 3 : 5, html = "";
    for (var c = 0; c < n; c++) {
      html += '<div class="col">';
      for (var k = 0; k < 6; k++) { var l = ALL[(c * 3 + k * 2) % ALL.length]; html += '<figure><img src="assets/img/' + l.f + '_s.webp" alt="" loading="' + (k < 3 ? "eager" : "lazy") + '" decoding="async"></figure>'; }
      html += "</div>";
    }
    cols.innerHTML = html;
    return $$(".col", cols);
  }
  var colEls = buildCols();
  // the smallest scale at which the arched door covers the whole screen, plus a margin
  function doorScale() {
    var w = door.offsetWidth, h = door.offsetHeight, vw = innerWidth, vh = innerHeight, cx = vw / 2, cy = vh * 0.52, s = 1;
    for (; s < 30; s += 0.05) {
      var hw = w / 2 * s, top = cy - h / 2 * s, ac = top + hw;
      if (hw < cx || cy + h / 2 * s < vh) continue;
      if (ac > 0 && Math.hypot(cx, ac) > hw) continue;
      break;
    }
    return s * 1.25;
  }
  var heroTl = gsap.timeline({ scrollTrigger: { trigger: "#hrStage", pin: true, start: "top top", end: "+=170%", scrub: 1, invalidateOnRefresh: true } });
  colEls.forEach(function (c, i) { heroTl.fromTo(c, { yPercent: i % 2 ? -14 : 4 }, { yPercent: i % 2 ? 6 : -22, ease: "none", duration: 1 }, 0); });
  heroTl.to(".hr-cue", { opacity: 0, duration: 0.08 }, 0)
        .to(doorIn, { opacity: 0, scale: 0.9, ease: "power1.in", duration: 0.24 }, 0.28)
        .to("#doorVista", { opacity: 1, ease: "none", duration: 0.22 }, 0.3)
        .to(door, { scale: doorScale, ease: "power2.in", duration: 0.5 }, 0.32)
        .to("#doorVista", { opacity: 0, ease: "none", duration: 0.12 }, 0.68)
        .fromTo("#hrNext", { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: "power2.out", duration: 0.14 }, 0.74)
        .set({}, {}, 1);

  function intro() {
    var cur = $("#curtain");
    if (reduce) { if (cur) cur.remove(); return; }
    gsap.from(colEls, { yPercent: function (i) { return i % 2 ? -30 : 30; }, opacity: 0, duration: 1.8, ease: "expo.out", stagger: 0.08, delay: reduce ? 0 : 1.1 });
    gsap.from(door, { y: 40, opacity: 0, duration: 1.6, ease: "expo.out", delay: reduce ? 0 : 1.3 });
    gsap.from(doorIn.children, { y: 24, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.1, delay: reduce ? 0 : 1.6 });
    if (!cur) return;
    if (reduce) { cur.remove(); return; }
    if (lenis) lenis.stop();
    gsap.timeline({ delay: 0.6, onComplete: function () { cur.remove(); if (lenis) lenis.start(); } })
      .to(".ct-mid", { opacity: 0, y: -16, duration: 0.6, ease: "power2.in" })
      .to(".ct-l", { xPercent: -100, duration: 1.5, ease: "expo.inOut" }, 0.4)
      .to(".ct-r", { xPercent: 100, duration: 1.5, ease: "expo.inOut" }, 0.4);
    setTimeout(function () { if (cur.isConnected) { cur.remove(); if (lenis) lenis.start(); } }, 5000);
  }

  /* ── 5:00 CORRIDOR: a lit gallery under a glass roof — frames on both walls, scroll walks you to the mirror ── */
  var view = $("#crView"), world = $("#crWorld"), plN = $("#plN"), plT = $("#plT"), plD = $("#plD"), plK = $("#plK"), plA = $("#plA"), plac = $("#crPlac"), crBar = $("#crBar");
  var N = LOOKS.length, G = {}, frames = [], cam = { z: 0 }, shownPl = -1;
  $("#plOf").textContent = "/ " + pad2(N);
  function buildCorr() {
    var vw = innerWidth, vh = innerHeight, small = vw <= 900;
    G.small = small;
    G.P = small ? 560 : 900;
    view.style.perspective = G.P + "px";
    G.fw = small ? Math.min(vw * 0.5, vh * 0.28) : Math.min(vh * 0.42, vw * 0.23);
    G.fh = G.fw * 1.25;
    G.W = small ? vw * 1.16 : Math.min(vw * 0.94, 1600);
    G.gap = small ? vh * 0.5 : vh * 0.72;
    G.ang = small ? 44 : 56;
    G.D = G.gap * (N + 2);
    var cy = small ? -vh * 0.015 : -vh * 0.02;
    var floorY = cy + G.fh / 2 + vh * (small ? 0.1 : 0.16), ceilY = cy - G.fh / 2 - vh * (small ? 0.16 : 0.3);
    var wh = floorY - ceilY, inset = G.fw * 0.42, wainH = wh * (small ? 0.2 : 0.17), mould = Math.max(6, G.fw * 0.035);
    var reflect = 2 * (floorY - (cy + G.fh / 2)), rod = (cy - G.fh / 2) - ceilY, Z0 = G.P * 1.3, DL = G.D + Z0;
    G.look = small ? 7 : 5;
    var html = "";

    function wall(side) {
      var tf = side < 0 ? "translate3d(" + (-G.W / 2) + "px," + ceilY + "px," + Z0 + "px) rotateY(90deg)" : "translate3d(" + (G.W / 2) + "px," + ceilY + "px," + (-G.D) + "px) rotateY(-90deg)";
      var at = function (d) { return side < 0 ? d + Z0 : G.D - d; };
      var h = '<div class="cr-wall" style="width:' + DL + "px;height:" + wh + "px;transform:" + tf + '">';
      h += '<i class="w-crown"></i><i class="w-rail" style="top:' + (wh * 0.11).toFixed(1) + 'px"></i>';
      LOOKS.forEach(function (l, i) {
        var d = G.gap * (i + 1), pw = G.gap * 1.15;
        if ((i % 2 ? 1 : -1) === side) h += '<i class="w-pool" style="left:' + (at(d) - pw / 2).toFixed(1) + "px;width:" + pw.toFixed(1) + "px;height:" + (wh * 0.96).toFixed(1) + 'px"></i>';
        else h += '<i class="w-sc" style="--s:' + (G.fh * 0.1).toFixed(1) + "px;left:" + at(d).toFixed(1) + "px;top:" + (cy - ceilY - G.fh * 0.12).toFixed(1) + 'px"><b></b></i>';
      });
      h += '<i class="w-wain" style="--pw:' + (G.gap / 2).toFixed(1) + "px;height:" + wainH.toFixed(1) + 'px"></i>';
      return h + "</div>";
    }
    html += wall(-1) + wall(1);
    // floor + runner + light pools under each frame
    var fl = '<div class="cr-floor" style="--tile:' + (G.gap / 4).toFixed(1) + "px;width:" + G.W + "px;height:" + DL + "px;transform:translate3d(" + (-G.W / 2) + "px," + floorY + "px," + Z0 + 'px) rotateX(-90deg)">';
    var rw = G.W * (small ? 0.34 : 0.28);
    fl += '<i class="f-run" style="left:' + ((G.W - rw) / 2).toFixed(1) + "px;width:" + rw.toFixed(1) + 'px"></i>';
    LOOKS.forEach(function (l, i) {
      var side = i % 2 ? 1 : -1, x = side < 0 ? inset : G.W - inset, pw = G.fw * 1.9, ph = G.gap * 0.7;
      fl += '<i class="f-pool" style="left:' + (x - pw / 2).toFixed(1) + "px;top:" + (Z0 + G.gap * (i + 1) - ph / 2).toFixed(1) + "px;width:" + pw.toFixed(1) + "px;height:" + ph.toFixed(1) + 'px"></i>';
    });
    html += fl + "</div>";
    // the glass roof
    html += '<div class="cr-ceil" style="--rib:' + (G.gap / 2).toFixed(1) + "px;width:" + G.W + "px;height:" + DL + "px;transform:translate3d(" + (-G.W / 2) + "px," + ceilY + "px," + Z0 + 'px) rotateX(-90deg)"></div>';
    // the frames
    LOOKS.forEach(function (l, i) {
      var side = i % 2 ? 1 : -1, cx = side * (G.W / 2 - inset), z = -G.gap * (i + 1);
      html += '<figure class="cr-frame" data-n="' + pad2(i + 1) + '" data-full="assets/img/' + l.f + '.webp" data-cursor="شوفي" data-z="' + z + '" data-side="' + side + '" style="--mould:' + mould.toFixed(1) + "px;--rod:" + rod.toFixed(1) + "px;width:" + G.fw + "px;height:" + G.fh +
        "px;-webkit-box-reflect:below " + reflect.toFixed(1) + "px linear-gradient(transparent 52%, rgba(255,255,255,.26));transform:translate3d(" + (cx - G.fw / 2) + "px," + (cy - G.fh / 2) + "px," + z + "px) rotateY(" + (side * -G.ang) + 'deg)">' +
        '<i class="fr-rod"></i><i class="fr-rod r"></i><i class="fr-lamp"></i>' +
        '<div class="fr-mat"><img src="assets/img/' + l.f + '_s.webp" srcset="assets/img/' + l.f + "_s.webp 640w, assets/img/" + l.f + '.webp 1200w" sizes="30vw" alt="' + l.n + ' — فستان سهرة من ترف" loading="lazy" decoding="async"></div>' +
        '<span class="fr-n ltr">' + pad2(i + 1) + "</span></figure>";
    });
    // the end wall: a gilded mirror — the last look is yours
    var mh = (wh - wainH) * 0.84, mw = mh * (small ? 0.66 : 0.6), mgap = wainH * 0.55;
    html += '<div class="cr-end" style="width:' + G.W + "px;height:" + wh + "px;transform:translate3d(" + (-G.W / 2) + "px," + ceilY + "px," + (-G.D) + 'px)">' +
      '<i class="e-pool"></i><i class="w-crown"></i><i class="w-wain" style="height:' + wainH.toFixed(1) + 'px"></i>' +
      [-1, 1].map(function (sd) { return '<i class="w-sc" style="--s:' + (G.fh * 0.1).toFixed(1) + "px;left:" + (G.W / 2 + sd * mw * 0.95).toFixed(1) + "px;top:" + (wh - wainH - mgap - mh * 0.62).toFixed(1) + 'px"><b></b></i>'; }).join("") +
      '<div class="cr-mirror" style="width:' + mw.toFixed(1) + "px;height:" + mh.toFixed(1) + "px;margin-bottom:" + mgap.toFixed(1) + "px;--in:" + (mw * 0.07).toFixed(1) + "px;padding:" + (mw * 0.12).toFixed(1) + "px;-webkit-box-reflect:below " + (2 * mgap).toFixed(1) + 'px linear-gradient(transparent 60%, rgba(255,255,255,.22))">' +
      '<b style="font-size:' + (mh * 0.24).toFixed(1) + 'px">ترف</b><span style="font-size:' + (mh * 0.058).toFixed(1) + 'px">والإطلالة الأخيرة… لكِ</span><small class="ltr" style="font-size:' + (mh * 0.03).toFixed(1) + 'px">TARAF · OLAYA</small></div></div>';
    world.innerHTML = html;
    frames = $$(".cr-frame", world).map(function (f) { return { el: f, z: parseFloat(f.dataset.z), side: +f.dataset.side }; });
    G.end = G.D - G.gap * 1.05;
    renderCorr();
  }
  function setPlac(i) {
    if (i === shownPl) return;
    shownPl = i;
    var end = i < 0;
    plac.classList.toggle("end", end);
    $("#plOf").style.visibility = end ? "hidden" : "";
    if (end) {
      plN.textContent = "✦"; plK.textContent = "نهاية الممر"; plT.textContent = "والإطلالة الأخيرة… لكِ";
      plD.textContent = "جرّبي فستانك في البوتيك — يومياً من ٤:١٥ إلى ١٠:٤٥ مساءً."; plA.textContent = "احجزي موعد قياس";
    } else {
      plN.textContent = pad2(i + 1); plK.textContent = frames[i].side < 0 ? "على يسارك" : "على يمينك";
      plT.textContent = LOOKS[i].n; plD.textContent = LOOKS[i].d; plA.textContent = "اسألي عنه";
    }
    plA.setAttribute("aria-label", end ? "احجزي موعد قياس عبر إنستغرام" : "اسألي عن فستان " + LOOKS[i].n + " عبر إنستغرام");
    if (!reduce) gsap.fromTo(".pl-idx, .pl-txt", { y: 8, opacity: 0.2 }, { y: 0, opacity: 1, duration: 0.6, ease: "expo.out", stagger: 0.05, overwrite: true });
  }
  function renderCorr() {
    var best = 0, bd = 1e9, look = 0;
    frames.forEach(function (fr, i) {
      var ze = fr.z + cam.z, o = 1;
      if (ze > 120) o = clamp(0, 1, 1 - (ze - 120) / 320);
      else if (ze < -G.gap * 4.5) o = clamp(0, 1, 1 - (-ze - G.gap * 4.5) / (G.gap * 2));
      fr.el.style.opacity = o.toFixed(3);
      fr.el.style.visibility = o < 0.01 ? "hidden" : "";
      var d = Math.abs(ze + G.gap * 0.75);
      if (d < bd) { bd = d; best = i; }
      var w = (ze + G.gap * 0.9) / (G.gap * 0.55);
      look += fr.side * G.look * Math.exp(-w * w);
    });
    if (reduce) look = 0;
    world.style.transform = "translateZ(" + G.P + "px) rotateY(" + look.toFixed(3) + "deg) translateZ(" + (-G.P) + "px) translateZ(" + cam.z.toFixed(1) + "px)";
    setPlac(cam.z > G.end - G.gap * 0.55 ? -1 : best);
  }
  buildCorr();
  gsap.timeline({ scrollTrigger: { trigger: "#crStage", pin: true, start: "top top", end: "+=" + N * 70 + "%", scrub: 1, invalidateOnRefresh: true,
      onUpdate: function (s) { crBar.style.transform = "scaleX(" + s.progress.toFixed(4) + ")"; } } })
    .fromTo(cam, { z: 0 }, { z: function () { return G.end; }, ease: "none", onUpdate: renderCorr });
  // arriving from the chapter card: the gallery surfaces out of the cream instead of sliding in with a hard edge
  gsap.fromTo("#crVeil", { opacity: 1 }, { opacity: 0, ease: "power3.in", scrollTrigger: { trigger: "#corr", start: "top bottom", end: "top top", scrub: true } });
  gsap.fromTo(view, { scale: 0.92 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "#corr", start: "top bottom", end: "top top", scrub: true } });
  gsap.from(".cr-head", { opacity: 0, y: 30, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: "#corr", start: "top 60%" } });
  if (fine && !reduce) {
    var po = { x: 50, y: 46 };
    addEventListener("mousemove", function (e) {
      gsap.to(po, { x: 50 + (e.clientX / innerWidth - 0.5) * -16, y: 46 + (e.clientY / innerHeight - 0.5) * -10, duration: 1.2, ease: "power3.out", overwrite: true,
        onUpdate: function () { view.style.perspectiveOrigin = po.x.toFixed(2) + "% " + po.y.toFixed(2) + "%"; } });
    });
  }

  /* ── 7:00 STUDIO: the film opens like a spotlight, then settles into a mat like a print; the numbers count up ── */
  /* a reel of takes: each clip plays ~6s, then cross-fades into the next; tap the frame to cut early */
  var clips = Array.prototype.slice.call(document.querySelectorAll(".st-clip")), stCur = 0, stOn = false, TAKE = 6.2;
  var stTc = $("#stTc"), stTake = $("#stTake"), stBar = $("#stBar"), small = innerWidth <= 900, cnt = { v: 0 }, cEl = $("[data-count]");
  stBar.innerHTML = clips.map(function () { return "<s><span></span></s>"; }).join("");
  var bars = Array.prototype.slice.call(stBar.querySelectorAll("span"));
  function warm(i) { var v = clips[i]; if (v.preload !== "auto") { v.preload = "auto"; v.load(); } }
  function playCur() { var v = clips[stCur]; warm(stCur); warm((stCur + 1) % clips.length); v.play().catch(function () {}); }
  function cut(to) {
    var prev = clips[stCur]; stCur = (to == null ? stCur + 1 : to) % clips.length;
    var v = clips[stCur]; v.currentTime = 0;
    clips.forEach(function (c) { c.classList.toggle("on", c === v); });
    bars.forEach(function (b, i) { b.style.transform = "scaleX(" + (i < stCur ? 1 : 0) + ")"; });
    stTake.textContent = "TAKE " + pad2(stCur + 1) + "/" + pad2(clips.length);
    if (stOn) playCur();
    setTimeout(function () { if (prev !== clips[stCur]) prev.pause(); }, 950);
  }
  clips.forEach(function (c) { c.addEventListener("ended", function () { if (c === clips[stCur]) cut(); }); });
  $("#stReel").addEventListener("click", function () { cut(); });
  $("#stReel").addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); cut(); } });
  var stTl = gsap.timeline({ scrollTrigger: { trigger: "#stStage", pin: true, start: "top top", end: "+=140%", scrub: 1,
      onToggle: function (s) { stOn = s.isActive && !reduce; if (stOn) playCur(); else clips.forEach(function (c) { c.pause(); }); } } });
  stTl.fromTo("#stFilm", { clipPath: "circle(9% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", ease: "power2.inOut", duration: 1 }, 0)
      .fromTo("#stReel", { scale: 1.25 }, { scale: 1, ease: "none", duration: 1 }, 0)
      .fromTo("#stGlow", { opacity: 0 }, { opacity: 1, ease: "none", duration: 0.6 }, 0)
      .to("#stW1", small ? { yPercent: -50, opacity: 0, duration: 0.55 } : { xPercent: 25, opacity: 0, duration: 0.55 }, 0)
      .to("#stW2", small ? { yPercent: 50, opacity: 0, duration: 0.55 } : { xPercent: -25, opacity: 0, duration: 0.55 }, 0)
      .fromTo("#stMat", { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, ease: "power2.out", duration: 0.3 }, 0.68)
      .to(".st-vf", { opacity: 1, duration: 0.2 }, 0.72)
      .from(".st-copy > *", { y: 30, opacity: 0, stagger: 0.08, duration: 0.4 }, 0.45)
      .from(".st-facts li", { y: 30, opacity: 0, stagger: 0.08, duration: 0.4 }, 0.5)
      .to(cnt, { v: 127, duration: 0.5, ease: "power2.out", onUpdate: function () { cEl.textContent = Math.round(cnt.v); } }, 0.5);
  gsap.ticker.add(function () {
    var v = clips[stCur];
    if (v.paused) return;
    var t = v.currentTime || 0, len = Math.min(TAKE, (v.duration || TAKE) - 0.15);
    bars[stCur].style.transform = "scaleX(" + Math.min(1, t / len) + ")";
    if (t >= len) { cut(); return; }
    stTc.textContent = "00:00:" + pad2(Math.floor(t) % 60) + ":" + pad2(Math.floor((t % 1) * 25));
  });

  /* ── 8:30 LOOKBOOK: columns drift at their own pace; hover answers ── */
  var lkGrid = $("#lkGrid"), lkTweens = [];
  var LK = LOOKS.slice(0, 7).concat(MORE).concat(LOOKS.slice(7));
  function buildLook() {
    lkTweens.forEach(function (t) { t.scrollTrigger && t.scrollTrigger.kill(); t.kill(); }); lkTweens = [];
    var n = innerWidth <= 900 ? 2 : 4, colsH = [];
    for (var c = 0; c < n; c++) colsH.push([]);
    LK.forEach(function (l, i) { colsH[i % n].push('<figure class="lk" data-full="assets/img/' + l.f + '.webp" data-cursor="كبّري" tabindex="0" aria-label="' + l.n + ' — كبّري الصورة"><span class="lk-ph"><img src="assets/img/' + l.f + '_s.webp" alt="' + l.n + ' — ترف" loading="lazy" decoding="async"></span><figcaption class="lk-info"><b class="ltr">' + pad2(i + 1) + "</b><h3>" + l.n + "</h3><p>" + l.d + '</p><a href="' + IG + '" target="_blank" rel="noopener">اسألي عن هذا الفستان ←</a></figcaption></figure>'); });
    lkGrid.innerHTML = colsH.map(function (c) { return '<div class="lk-col">' + c.join("") + "</div>"; }).join("");
    var lags = [-8, 10, -14, 6];
    $$(".lk-col", lkGrid).forEach(function (col, i) {
      lkTweens.push(gsap.fromTo(col, { yPercent: -lags[i] / 2 }, { yPercent: lags[i] / 2, ease: "none", scrollTrigger: { trigger: lkGrid, start: "top bottom", end: "bottom top", scrub: true } }));
    });
    $$(".lk", lkGrid).forEach(function (f) {
      lkTweens.push(gsap.from(f, { clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: f, start: "top 92%" } }));
      if (fine && !reduce) {
        var rx = gsap.quickTo(f, "rotationX", { duration: 0.8, ease: "power3" }), ry = gsap.quickTo(f, "rotationY", { duration: 0.8, ease: "power3" });
        gsap.set(f, { transformPerspective: 900 });
        f.addEventListener("mousemove", function (e) { var r = f.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 7); rx(((e.clientY - r.top) / r.height - 0.5) * -7); });
        f.addEventListener("mouseleave", function () { rx(0); ry(0); });
      }
    });
  }
  buildLook();

  /* ── reveals for headings (lines keep Arabic words whole) ── */
  document.fonts.ready.then(function () {
    $$(".split").forEach(function (el) {
      var s = SplitText.create(el, { type: "lines", mask: "lines" });
      gsap.from(s.lines, { yPercent: 105, duration: 1.3, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: el, start: "top 86%" } });
    });
    fit(); ScrollTrigger.refresh();
  });
  gsap.from(".vs-card", { y: 60, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".visit", start: "top 75%" } });
  gsap.from(".vs-clock", { scale: 0.85, opacity: 0, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: ".visit", start: "top 75%" } });
  gsap.from(".vs-city", { yPercent: 30, opacity: 0, duration: 2, ease: "expo.out", scrollTrigger: { trigger: ".visit", start: "top 60%" } });

  /* ── 10:45: is the boutique open right now? (Riyadh time, daily 4:15–10:45 PM) ── */
  function status() {
    var now = new Date(), m = ((now.getUTCHours() + 3) % 24) * 60 + now.getUTCMinutes(), open = 975, close = 1365, el = $("#status"), t = $("#statusT");
    function unit(n, one, two, few, many) { return n === 1 ? one : n === 2 ? two : arNum(n) + " " + (n <= 10 ? few : many); }
    function dur(x) { var h = Math.floor(x / 60), mm = x % 60, a = [];
      if (h) a.push(unit(h, "ساعة", "ساعتين", "ساعات", "ساعة")); if (mm) a.push(unit(mm, "دقيقة", "دقيقتين", "دقائق", "دقيقة")); return a.join(" و"); }
    if (m >= open && m < close) { el.classList.add("open"); t.textContent = "مفتوح الآن — نسكّر بعد " + dur(close - m); }
    else { el.classList.remove("open"); t.textContent = "مغلق الآن — نفتح الساعة ٤:١٥ م (بعد " + dur((open - m + 1440) % 1440) + ")"; }
  }
  status(); setInterval(status, 30000);

  /* ── wordmark that fits ── */
  var fm = $("#fitMark");
  function fit() { fm.style.fontSize = "100px"; var w = fm.offsetWidth, avail = fm.parentElement.clientWidth; if (w) fm.style.fontSize = (100 * avail / w * 0.62).toFixed(1) + "px"; }
  fit();

  /* ── cursor + magnets ── */
  if (fine) {
    var cur = $("#cur"), curT = $("#curT");
    var cx = gsap.quickTo(cur, "x", { duration: 0.35, ease: "power3" }), cy = gsap.quickTo(cur, "y", { duration: 0.35, ease: "power3" });
    addEventListener("mousemove", function (e) { cx(e.clientX); cy(e.clientY); });
    document.addEventListener("mouseover", function (e) { var t = e.target.closest("[data-cursor]"); cur.classList.toggle("big", !!t && !e.target.closest("a")); curT.textContent = t ? t.getAttribute("data-cursor") : ""; });
    $$("[data-magnet]").forEach(function (b) {
      b.addEventListener("mousemove", function (e) { var r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.4, duration: 0.4, ease: "power3" }); });
      b.addEventListener("mouseleave", function () { gsap.to(b, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1,.4)" }); });
    });
  }

  /* ── lightbox (click, or Enter/Space on a focused photo) ── */
  var lb = $("#lb"), lbImg = $("#lbImg"), lastFocus = null;
  function openLb(src, alt) { lastFocus = document.activeElement; lbImg.src = src; lbImg.alt = alt || ""; lb.hidden = false; requestAnimationFrame(function () { lb.classList.add("open"); }); if (lenis) lenis.stop(); $("#lbX").focus(); }
  function closeLb() { lb.classList.remove("open"); if (lenis) lenis.start(); setTimeout(function () { lb.hidden = true; lbImg.removeAttribute("src"); }, 450); if (lastFocus) lastFocus.focus(); }
  document.addEventListener("click", function (e) {
    if (e.target.closest("a")) return;
    var f = e.target.closest("[data-full]");
    if (f) openLb(f.getAttribute("data-full"), ($("img", f) || {}).alt);
  });
  lb.addEventListener("click", closeLb);
  addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !lb.hidden) { closeLb(); return; }
    if (!lb.hidden && e.key === "Tab") { e.preventDefault(); $("#lbX").focus(); return; }
    var f = document.activeElement;
    if ((e.key === "Enter" || e.key === " ") && f && f.matches && f.matches("[data-full][tabindex]")) { e.preventDefault(); openLb(f.getAttribute("data-full"), ($("img", f) || {}).alt); }
  });

  var lastW = innerWidth, rt;
  addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () { if (Math.abs(innerWidth - lastW) < 40) return; lastW = innerWidth; buildCorr(); buildLook(); fit(); ScrollTrigger.refresh(); }, 200);
  });

  intro();
})();
