/* بانا بوتيك — the visit told like a fragrance: top note (the bottle opens into the shop),
   heart (the rail and the blotter strips), base (the perfume and the address that stays).
   Every photo arrives out of a mist that settles as you scroll. GSAP 3.13 (ScrollTrigger, SplitText) + Lenis.
   Techniques after Codrops experiments (MIT): mask-zoom reveal, horizontal pinned track, velocity sway, radial dial. */
(function () {
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var arNum = function (s) { return String(s).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); };
  var IMG = "assets/img/";

  var LOOKS = [
    { f: "sky-1", n: "سماوي ودانتيل", d: "أزرق سماوي هادئ، وأكمام ينتهي طرفها بدانتيل ولمعة.", p: "50% 28%" },
    { f: "linen-1", n: "رمادي مزرق وشراشيب", d: "صدر مشغول بخطوط ذهبية وسوداء تتدلى منها شراشيب.", p: "50% 24%" },
    { f: "velvet-1", n: "مخمل أسود وتطريز", d: "تطريز فضي ينزل من فتحة الرقبة على طول المخمل.", p: "50% 22%" },
    { f: "pearl-3", n: "لؤلؤ على البيج", d: "لؤلؤ متناثر على البيج، مفتوح على أبيض.", p: "50% 30%" },
    { f: "olive-1", n: "زيتي وفضي", d: "ياقة زيتية بورود سوداء بارزة فوق قماش فضي.", p: "50% 26%" },
    { f: "vest-1", n: "صديري كحلي", d: "صديري كحلي بزهور بيضاء فوق قميص أبيض طويل.", p: "50% 26%" },
    { f: "satin-1", n: "ساتان أبيض", d: "ساتان أبيض بخيوط لامعة تنسدل من الصدر.", p: "50% 24%" },
    { f: "chain-1", n: "برونزي وسلاسل", d: "لمعة برونزية، وسلاسل حول الياقة فوق قميص أبيض.", p: "50% 24%" }
  ];
  var DETAILS = [
    { f: "pearl-2", n: "لؤلؤ", p: "50% 40%" },
    { f: "velvet-2", n: "مخمل وتطريز", p: "50% 40%" },
    { f: "lace-2", n: "دانتيل ولمعة", p: "50% 50%" },
    { f: "olive-2", n: "ورود بارزة", p: "40% 40%" },
    { f: "chain-2", n: "سلاسل", p: "50% 35%" },
    { f: "satin-2", n: "خيوط لامعة", p: "50% 40%" },
    { f: "tassel-2", n: "خرز على البني", p: "50% 50%" },
    { f: "blush-1", n: "خرز وردي وشراشيب", p: "50% 50%" }
  ];

  /* ── build the rail ── */
  var track = $("#railTrack");
  track.innerHTML = LOOKS.map(function (l, i) {
    return '<li class="look"><div class="look-hang"><svg viewBox="0 0 120 60"><use href="#hanger"/></svg></div>' +
      '<figure class="look-fig" data-i="' + i + '"><img src="' + IMG + l.f + '.webp" alt="' + l.n + ' — ' + l.d + '" loading="lazy" style="object-position:' + l.p + '"></figure>' +
      '<div class="look-cap"><h3>' + l.n + '</h3><p>' + l.d + "</p></div></li>";
  }).join("");
  $("#railAll").textContent = arNum(LOOKS.length);

  /* ── build the blotter dial ── */
  var dial = $("#dial");
  dial.innerHTML = DETAILS.map(function (d, i) {
    return '<div class="strip" data-i="' + i + '"><div class="strip-in"><div class="strip-img"><img src="' + IMG + d.f + '.webp" alt="تفصيلة: ' + d.n + '" loading="lazy" style="object-position:' + d.p + '"></div>' +
      '<span class="strip-lab">N°' + (i + 1) + "</span></div></div>";
  }).join("");

  /* ── lightbox ── */
  var lb = $("#lb"), lbImg = $("#lbImg"), lbCap = $("#lbCap"), lenis = null;
  function openLB(src, cap) { lbImg.src = src; lbImg.alt = cap; lbCap.textContent = cap; lb.hidden = false; if (lenis) lenis.stop(); }
  function closeLB() { lb.hidden = true; lbImg.removeAttribute("src"); if (lenis) lenis.start(); }
  $("#lbX").addEventListener("click", closeLB);
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLB(); });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLB(); });
  $$(".look-fig").forEach(function (f) { f.addEventListener("click", function () { var l = LOOKS[+f.dataset.i]; openLB(IMG + l.f + ".webp", l.n); }); });
  $$(".strip").forEach(function (s) { s.addEventListener("click", function () { var d = DETAILS[+s.dataset.i]; openLB(IMG + d.f + ".webp", d.n); }); });

  /* ── videos: load when near, play when seen ── */
  var vids = $$("video[data-src]");
  if ("IntersectionObserver" in window) {
    var near = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && !e.target.src) { e.target.preload = "auto"; e.target.src = e.target.dataset.src; } });
    }, { rootMargin: "600px 600px" });
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting && !reduce) { if (!v.src) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else if (!v.paused) v.pause();
      });
    }, { threshold: 0.45 });
    vids.forEach(function (v) { near.observe(v); seen.observe(v); });
  } else vids.forEach(function (v) { v.src = v.dataset.src; });

  var spray = $("#spray");
  if (!window.gsap || !window.ScrollTrigger) {
    if (spray) spray.remove();
    document.documentElement.classList.remove("js");
    document.documentElement.classList.add("nogsap");
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);
  var clamp = gsap.utils.clamp, lerp = gsap.utils.interpolate;

  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: { offset: 0 } });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  var nav = $("#nav");
  ScrollTrigger.create({ start: 40, end: "max", onToggle: function (s) { nav.classList.toggle("solid", s.isActive); } });

  /* ── the spray: a puff of mist from the seal ── */
  function sprayPuff(done) {
    if (!spray || reduce) { if (spray) spray.remove(); done(); return; }
    var cv = $("#mist"), cx = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2);
    var W = cv.width = innerWidth * dpr, H = cv.height = innerHeight * dpr;
    var parts = [], ox = W / 2, oy = H / 2 - 40 * dpr;
    for (var i = 0; i < 90; i++) {
      var a = -Math.PI / 2 + (Math.random() - 0.5) * 2.4, sp = (2 + Math.random() * 7) * dpr;
      parts.push({ x: ox, y: oy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: (10 + Math.random() * 30) * dpr, g: Math.random() < 0.35 });
    }
    var t0 = performance.now(), raf;
    (function frame(now) {
      var t = (now - t0) / 1000;
      cx.clearRect(0, 0, W, H);
      parts.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.vx *= 0.965; p.vy = p.vy * 0.965 - 0.02 * dpr; p.r *= 1.012;
        var al = Math.max(0, 0.32 * (1 - t / 1.6));
        var gr = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        gr.addColorStop(0, p.g ? "rgba(217,176,98," + al + ")" : "rgba(239,211,181," + al * 1.2 + ")");
        gr.addColorStop(1, "rgba(251,246,239,0)");
        cx.fillStyle = gr; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
      });
      if (t < 1.7) raf = requestAnimationFrame(frame);
    })(t0);
    gsap.timeline({ onComplete: function () { cancelAnimationFrame(raf); spray.remove(); done(); } })
      .from(".spray-seal", { scale: 0.7, opacity: 0, duration: 0.5, ease: "back.out(1.6)" })
      .to(".spray-seal", { scale: 1.08, duration: 0.18, ease: "power2.out" }, "+=0.15")
      .to(".spray-seal", { scale: 0.6, opacity: 0, duration: 0.5, ease: "power2.in" }, "+=0.3")
      .to(spray, { opacity: 0, duration: 0.6, ease: "power1.inOut" }, "-=0.25");
  }

  /* ── 1 · TOP NOTE: the bottle mask opens into the photo ── */
  var topPhoto = $("#topPhoto"), topImg = $("#topPhoto img"), outline = $("#topOutline");
  var geo = {};
  function measure() {
    var vw = innerWidth, vh = innerHeight, mob = vw <= 720;
    var H0 = mob ? Math.min(vh * 0.49, vw * 0.68 * 1.6) : Math.min(vh * 0.66, 620);
    geo.vw = vw; geo.vh = vh; geo.W0 = H0 / 1.6;
    geo.cx = vw / 2; geo.cy = mob ? vh * 0.455 : vh * 0.54;
    geo.W1 = Math.max(vw / 0.72, vh / 1.0) * 1.3;
  }
  function setBottle(p) {
    var e = p * p * (3 - 2 * p);
    var W = lerp(geo.W0 * (geo.k || 1), geo.W1, e), H = W * 1.6;
    var x = geo.cx - W / 2, y = geo.cy - H * 0.606;
    var ms = W + "px " + H + "px", mp = x + "px " + y + "px";
    topPhoto.style.webkitMaskSize = ms; topPhoto.style.maskSize = ms;
    topPhoto.style.webkitMaskPosition = mp; topPhoto.style.maskPosition = mp;
    var b = clamp(0, 1, e / 0.75), bw = lerp(W, geo.vw, b), bh = lerp(H, geo.vh, b);
    var bx = lerp(x, 0, b), by = lerp(y, 0, b);
    topImg.style.width = bw + "px"; topImg.style.height = bh + "px";
    topImg.style.transform = "translate(" + bx + "px," + by + "px) scale(" + lerp(1.06, 1, e) + ")";
    outline.style.transform = "translate(" + x + "px," + y + "px) scale(" + (W / 280) + "," + (H / 448) + ")";
    outline.style.transformOrigin = "0 0";
    outline.style.opacity = String(clamp(0, 1, 1 - p * 2.2));
    topPhoto.style.setProperty("--shade", clamp(0, 1, (p - 0.55) / 0.35));
  }
  measure(); setBottle(0);
  var heroTL = gsap.timeline({
    scrollTrigger: { trigger: "#hero", start: "top top", end: "+=140%", pin: true, scrub: reduce ? true : 0.6,
      onUpdate: function (s) { setBottle(s.progress); }, onRefresh: function (s) { measure(); setBottle(s.progress); } }
  });
  heroTL.to("#topCopy", { opacity: 0, y: -30, duration: 0.35, ease: "power1.in" }, 0)
    .to("#topCue", { opacity: 0, duration: 0.15 }, 0)
    .set("#topAfter", { visibility: "visible" }, 0.62)
    .fromTo("#topAfter", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.25 }, 0.62)
    .to({}, { duration: 0.13 });

  function heroIntro() {
    if (reduce) return;
    gsap.from(".t-ar", { yPercent: 40, opacity: 0, duration: 1.1, ease: "power3.out" });
    gsap.from(".t-sub, .t-kick, .t-where", { y: 16, opacity: 0, duration: 0.9, stagger: 0.08, delay: 0.2, ease: "power2.out" });
    gsap.from(".t-three > *", { x: -20, opacity: 0, duration: 0.8, stagger: 0.07, delay: 0.25, ease: "power2.out" });
    gsap.from(outline, { opacity: 0, duration: 1.2, delay: 0.1 });
    geo.k = 0.55;
    gsap.fromTo(topPhoto, { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power1.out" });
    gsap.to(geo, { k: 1, duration: 1.4, ease: "power3.out", onUpdate: function () { setBottle(heroTL.scrollTrigger ? heroTL.scrollTrigger.progress : 0); } });
  }

  /* gauge: the little bottle dries down; the label follows the note */
  var gFill = $("#gFill"), gNote = $("#gNote"), gauge = $("#gauge");
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: function (s) {
    var lvl = 1 - s.progress * 0.88; gFill.setAttribute("y", String(36 + (1 - lvl) * 122));
    gauge.classList.toggle("on", s.scroll() > innerHeight * 0.3);
  } });
  /* ── mist reveal: a tiny copy of the photo is the fog, it lifts as you scroll ── */
  function fogFor(fig, img) {
    var fog = new Image();
    fog.src = img.getAttribute("src").replace(".webp", "_t.webp");
    fog.alt = ""; fog.className = "fog"; fog.setAttribute("aria-hidden", "true");
    fog.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(12px);transform:scale(1.12);pointer-events:none;object-position:" + (img.style.objectPosition || "50% 50%");
    fig.appendChild(fog);
    return fog;
  }
  if (!reduce) {
    $$(".mist").forEach(function (fig) {
      var img = $("img", fig), fog = fogFor(fig, img);
      gsap.timeline({ scrollTrigger: { trigger: fig, start: "top 92%", end: "top 30%", scrub: 0.5 } })
        .fromTo(fog, { opacity: 1 }, { opacity: 0, ease: "power1.in" }, 0)
        .fromTo(img, { scale: 1.14 }, { scale: 1, ease: "none" }, 0);
    });
  }

  /* split headings by words (never by characters: Arabic letters must stay joined) */
  if (window.SplitText && !reduce) {
    gsap.set(".split", { opacity: 0 });
    var doSplit = function () {
      $$(".split").forEach(function (h) {
        var st = new SplitText(h, { type: "words", wordsClass: "w" });
        gsap.set(h, { opacity: 1 });
        gsap.from(st.words, { yPercent: 60, opacity: 0, duration: 0.9, stagger: 0.045, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 85%" } });
      });
      ScrollTrigger.refresh();
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(doSplit); else doSplit();
  }
  gsap.utils.toArray(".bio, .roof-head .lead, .arch-cap, .base-copy .lead, .facts > div, .cta, .hl-row li").forEach(function (el) {
    if (reduce) return;
    gsap.from(el, { y: 26, opacity: 0, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%" } });
  });

  /* the third arch: the bottle line draws in */
  if (!reduce) gsap.from(".scent-wrap", { scale: 0.7, opacity: 0, rotate: -6, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".arch-scent", start: "top 75%" } });

  /* ── 3 · HEART: the veil lifts ── */
  (function veil() {
    var img = $(".veil-img"), fog = new Image();
    fog.src = img.getAttribute("src").replace(".webp", "_t.webp"); fog.alt = ""; fog.className = "veil-img"; fog.setAttribute("aria-hidden", "true");
    fog.style.filter = "blur(14px)"; fog.style.transform = "scale(1.1)";
    img.parentNode.insertBefore(fog, img.nextSibling);
    var tl = gsap.timeline({ scrollTrigger: { trigger: "#heart", start: "top top", end: "+=110%", pin: true, scrub: 0.6 } });
    tl.fromTo(img, { scale: 1.18 }, { scale: 1, ease: "none", duration: 1 }, 0)
      .fromTo(fog, { opacity: 1 }, { opacity: 0, ease: "power1.in", duration: 0.7 }, 0)
      .fromTo(".veil-fog", { opacity: 1 }, { opacity: 0.35, duration: 0.7 }, 0)
      .from(".veil-copy > *", { y: 40, opacity: 0, stagger: 0.08, duration: 0.4 }, 0.3);
  })();

  /* ── RAIL: pinned horizontal track, clothes sway with your speed ── */
  (function rail() {
    var looks = $$(".look"), now = $("#railNow");
    var sway = looks.map(function (l) { return gsap.quickTo(l, "rotation", { duration: 1.4, ease: "elastic.out(1, 0.28)" }); });
    var still;
    function dist() { return Math.max(0, track.scrollWidth - innerWidth); }
    var tw = gsap.to(track, {
      x: function () { return dist(); }, ease: "none",
      scrollTrigger: {
        trigger: "#rail", start: "top top", end: function () { return "+=" + Math.max(innerHeight * 0.8, dist()); },
        pin: true, scrub: 0.4, invalidateOnRefresh: true,
        snap: reduce ? false : { snapTo: function (v) {
          var d = dist() || 1, Wt = track.scrollWidth, best = v, bd = 9;
          if (v < 0.02 || v > 0.98) return v;
          looks.forEach(function (l) {
            var pr = clamp(0, 1, (Wt - (l.offsetLeft + l.offsetWidth / 2) - innerWidth / 2) / d);
            if (Math.abs(pr - v) < bd) { bd = Math.abs(pr - v); best = pr; }
          });
          return best;
        }, duration: { min: 0.2, max: 0.6 }, delay: 0.1, ease: "power2.inOut" },
        onUpdate: function (s) {
          var i = Math.round(s.progress * (looks.length - 1));
          now.textContent = arNum(i + 1);
          if (reduce) return;
          var v = clamp(-9, 9, s.getVelocity() / 260);
          sway.forEach(function (q, k) { q(v * (0.85 + (k % 3) * 0.12)); });
          clearTimeout(still); still = setTimeout(function () { sway.forEach(function (q) { q(0); }); }, 90);
        }
      }
    });
    if (!reduce) gsap.from(looks, { y: -40, opacity: 0, rotation: 6, stagger: 0.06, duration: 1.2, ease: "elastic.out(1, 0.5)", scrollTrigger: { trigger: "#rail", start: "top 70%" } });
    return tw;
  })();

  /* ── STRIPS: the blotter dial ── */
  (function strips() {
    var ss = $$(".strip"), N = ss.length, name = $("#stripName");
    var cur = -1;
    function size() {
      var mob = innerWidth <= 720;
      var sw = mob ? Math.min(innerWidth * 0.56, innerHeight * 0.28) : Math.min(innerWidth * 0.2, 290);
      var sh = mob ? Math.min(innerHeight * 0.5, sw * 2.3) : Math.min(innerHeight * 0.58, 520);
      dial.style.setProperty("--sw", sw + "px"); dial.style.setProperty("--sh", sh + "px");
      return mob ? 14 : 12;
    }
    var step = size();
    function render(spread, active) {
      ss.forEach(function (s, i) {
        var d = i - active, ad = Math.abs(d);
        gsap.set(s, { rotation: -d * step * spread, scale: 1 - Math.min(ad, 3) * 0.07 * spread, zIndex: 100 - Math.round(ad * 10), opacity: ad > 3.2 ? 0 : 1 });
        s.firstChild.style.filter = "brightness(" + (1 - Math.min(ad, 2) * 0.08 * spread) + ")";
        s.querySelector(".strip-lab").style.opacity = ad < 0.5 ? "1" : "0";
      });
      var k = Math.round(active);
      if (k !== cur) { cur = k; name.textContent = DETAILS[k].n; if (!reduce) gsap.fromTo(name, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, overwrite: true }); }
    }
    render(0, 0);
    ScrollTrigger.create({
      trigger: "#strips", start: "top top", end: function () { return "+=" + innerHeight * 0.5 * N; }, pin: true, scrub: true,
      snap: reduce ? false : { snapTo: function (v) { var f = 0.12, n = N - 1; if (v < f) return v < f / 2 ? 0 : f; return f + Math.round((v - f) / (1 - f) * n) / n * (1 - f); }, duration: { min: 0.2, max: 0.5 }, delay: 0.08, ease: "power2.inOut" },
      onUpdate: function (s) {
        var p = s.progress, f = 0.12;
        var spread = clamp(0, 1, p / f), active = clamp(0, N - 1, (p - f) / (1 - f) * (N - 1));
        render(gsap.parseEase("power2.out")(spread), active);
      },
      onRefresh: function (s) { step = size(); var p = s.progress, f = 0.12; render(clamp(0, 1, p / f), clamp(0, N - 1, (p - f) / (1 - f) * (N - 1))); }
    });
    if (!reduce) gsap.from(dial, { y: 80, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: "#strips", start: "top 60%" } });
  })();

  /* ── film frames rise ── */
  if (!reduce) gsap.from(".clip", { y: 60, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".film-row", start: "top 85%" } });

  /* ── BASE: the bottle draws itself and fills ── */
  (function base() {
    var lines = $$("#bLines > *"), liq = $("#bLiquid"), word = $("#bWord");
    lines.forEach(function (l) { l.style.strokeDasharray = "1"; l.style.strokeDashoffset = reduce ? "0" : "1"; });
    if (reduce) { liq.setAttribute("y", "58"); return; }
    var o = { y: 160 };
    gsap.timeline({ scrollTrigger: { trigger: "#bigBottle", start: "top 85%", end: "bottom 45%", scrub: 0.6 } })
      .to(lines, { strokeDashoffset: 0, duration: 0.5, stagger: 0.08, ease: "none" }, 0)
      .to(o, { y: 58, duration: 0.6, ease: "power1.out", onUpdate: function () { liq.setAttribute("y", o.y.toFixed(2)); } }, 0.3)
      .fromTo(word, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.7);
    gsap.from("#mPin", { y: -30, opacity: 0, duration: 0.9, ease: "bounce.out", scrollTrigger: { trigger: ".map", start: "top 75%" } });
    gsap.fromTo("#mWalk", { strokeDashoffset: 120 }, { strokeDashoffset: 0, duration: 3, ease: "none", repeat: -1 });
  })();

  /* notes are created last so they measure after every pin spacer exists */
  $$("[data-note]").forEach(function (sec) {
    ScrollTrigger.create({ trigger: sec, start: "top 55%", end: "bottom 55%", onToggle: function (s) { if (s.isActive) gNote.textContent = sec.dataset.note; } });
  });


  /* refresh once fonts and lazy images settle the layout */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  addEventListener("load", function () { ScrollTrigger.refresh(); });

  sprayPuff(heroIntro);
})();
