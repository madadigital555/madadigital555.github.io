/* LARS — botanical proposal demo by Mada Digital.
   Written from scratch for this demo. Every product fact comes from larsperfume.com (checked 2026-12-15).
   Nothing here sends data anywhere: the cart lives in localStorage and checkout / newsletter are mock-ups. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const IMG = "assets/img/";
  const fmt = (n) => n.toLocaleString("en-US");
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ramp = (v, a, b) => clamp((v - a) / (b - a), 0, 1); // 0..1 as v goes a→b
  const ease = (t) => t * t * (3 - 2 * t);

  /* ---------- products (their own words) ---------- */
  const P = {
    sign: {
      ar: "ساين لارس", en: "Sign Lars", gender: "رجالي", fam: "عنبري خشبي · Amber Woody", price: 290, img: "b-sign",
      desc: "عطر يجسد الفخامة الهادئة والحضور الواثق. يبدأ بنفحات العنبر الأبيض الناعمة التي تمنح إحساسًا بالنقاء والدفء، تتناغم مع زهور البرتقال بلمستها الزهرية المشرقة، بينما تضفي الأخشاب عمقًا ورقيًا على التركيبة، ويأتي بلسم البيرو ليمنحها لمسة بلسمية دافئة وغنية. ليس مجرد عطر… بل توقيع يحمل هوية ساين لارس.",
      notesH: "المكونات العطرية", notes: [["العنبر الأبيض", "نقاء ودفء ناعم"], ["زهور البرتقال", "لمسة زهرية مشرقة"], ["الأخشاب", "عمق ورقي"], ["بلسم البيرو", "لمسة بلسمية دافئة"]],
      who: "مناسب للمناسبات والإطلالات الرسمية، وهدية فاخرة."
    },
    beauty: {
      ar: "بيوتي لارس", en: "Beauty Lars", gender: "نسائي", fam: "زهري فانيلي · Floral Vanilla", price: 290, img: "b-beauty",
      desc: "عطر أنثوي ناعم يجمع بين رقة الأزهار ودفء الفانيليا. يفتتح بنفحات الفاوانيا وزنابق الوادي، ثم يتكشف قلب عطري غني بالورد والخوخ بلمسة فاكهية مخملية، وتستقر الرائحة على قاعدة دافئة من الفانيليا والمسك والتونكا لتترك أثرًا ناعمًا وفاخرًا يدوم في الذاكرة.",
      notesH: "الهرم العطري", notes: [["المقدمة", "الفاوانيا وزنبق الوادي"], ["القلب", "الورد والخوخ"], ["القاعدة", "الفانيليا والمسك والتونكا"]],
      who: "خيار أنثوي راقٍ للإطلالات اليومية والمناسبات."
    },
    sweet: {
      ar: "سويت لارس", en: "Sweet Lars", gender: "للجنسين", fam: "فاكهي زهري · Fruity Floral", price: 290, img: "b-sweet",
      desc: "عطر يجمع بين حلاوة الفواكه ورقي الأزهار ودفء الأخشاب. يبدأ بنفحات الجريب فروت بافتتاحية منعشة، ثم يكشف عن قلب زهري أنيق من الياقوتية والياسمين، وتستقر الرائحة على قاعدة من المسك وخشب الأرز الفرجيني لتترك أثرًا دافئًا ومخمليًا.",
      notesH: "الهرم العطري", notes: [["المقدمة", "الجريب فروت"], ["القلب", "الياقوتية والياسمين"], ["القاعدة", "المسك وخشب الأرز الفرجيني"]],
      who: ""
    },
    dream: {
      ar: "دريم لارس", en: "Dream Lars", gender: "للجنسين", fam: "عسل وكراميل · Honey Caramel", price: 290, img: "b-dream",
      desc: "رحلة عطرية تبدأ بانتعاش الحمضيات، وتغمرها حلاوة العسل والزهور، لتنتهي بدفء الكراميل والباتشولي في توقيع عطري آسر يجمع بين الأنوثة والفخامة والحضور.",
      notesH: "الهرم العطري", notes: [["المقدمة", "الحمضيات"], ["القلب", "العسل والزهور"], ["القاعدة", "الكراميل والباتشولي"]],
      who: "خيار فاخر للمناسبات والأمسيات، وهدية عطرية مميزة."
    },
    box: {
      ar: "بوكس العطور الفاخرة", en: "Lars Luxury Perfume Gift Set", gender: "المجموعات والهدايا", fam: "4 عطور · أو دو بارفيوم 100 مل لكل عطر", price: 1150, img: "box-open",
      desc: "أربعة عطور.. توقيع واحد. يجمع عطور لارس الأربعة: سويت لارس، ساين لارس، بيوتي لارس ودريم لارس، كل عطر بتركيز أو دو بارفيوم وحجم 100 مل.",
      notesH: "محتويات البوكس", notes: [["سويت لارس", "الجريب فروت والياسمين والمسك وخشب الأرز"], ["ساين لارس", "العنبر الأبيض وزهور البرتقال وبلسم البيرو"], ["بيوتي لارس", "الفاوانيا والورد والخوخ والمسك"], ["دريم لارس", "الحمضيات والعسل والكراميل والباتشولي"]],
      who: "مجموع العطور الأربعة منفردة: 4 × 290 = 1,160 ر.س"
    }
  };

  /* ---------- info panels (store policies, as published) ---------- */
  const INFO = {
    about: ["من نحن", "لارس هو براند عطور سعودي يسعى إلى بناء هوية عطرية معاصرة تجمع بين جودة المكونات، ودقة التصميم، وفن صناعة العطور، لتقديم منتجات تواكب ذوق الجيل الجديد وتنافس في أسواق العطور العالمية.", [["عملاء", "+500"], ["تقييم المتجر", "5 / 5"], ["مكونات طبيعية", "+100"]]],
    ship: ["الشحن والتوصيل", "مدة التوصيل كما يعلنها متجر لارس:", [["داخل الرياض", "من يوم إلى 7 أيام عمل"], ["خارج الرياض", "من يومين إلى 9 أيام عمل"]]],
    ret: ["الاستبدال والاسترجاع", "يشترط أن يكون المنتج بحالته الأصلية ولم يُفتح.", [["الاسترجاع", "خلال 3 أيام"], ["الاستبدال", "خلال 7 أيام"]]],
    pay: ["طرق الدفع", "ادفع بالطريقة التي تناسبك.", [["البطاقات", "مدى · Visa · Mastercard"], ["المحافظ", "Apple Pay · STC Pay · Samsung Pay"], ["التقسيط", "تابي · تمارا"], ["أخرى", "التحويل البنكي"]]]
  };

  /* ---------- toast ---------- */
  const toast = (t) => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 2600); };

  /* ---------- cart ---------- */
  const KEY = "lars-botanical-cart";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
  cart = Array.isArray(cart) ? cart.filter((c) => c && P[c.id] && c.qty > 0) : [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { /* private mode */ } };
  const total = () => cart.reduce((s, c) => s + P[c.id].price * c.qty, 0);
  const count = () => cart.reduce((s, c) => s + c.qty, 0);
  function add(id, q = 1) {
    const it = cart.find((c) => c.id === id);
    if (it) it.qty += q; else cart.push({ id, qty: q });
    save(); renderCart();
    const n = $("#cartN"); n.classList.remove("bump"); void n.offsetWidth; n.classList.add("bump");
    toast(`أضيف ${P[id].ar} إلى السلة`);
  }
  function setQty(id, q) {
    const it = cart.find((c) => c.id === id); if (!it) return;
    it.qty = Math.max(0, q); cart = cart.filter((c) => c.qty > 0); save(); renderCart();
  }
  function renderCart() {
    $("#cartN").textContent = count();
    const list = $("#drList"), dr = $("#drawer");
    dr.classList.toggle("empty", !cart.length);
    list.innerHTML = !cart.length
      ? `<div class="dr-empty"><img src="${IMG}mono.png" alt="">سلتك فارغة.<br>ابدأ بأحد التواقيع الأربعة.</div>`
      : cart.map((c) => {
        const p = P[c.id];
        return `<div class="ci" data-id="${c.id}">
          <div class="ci-img"><img src="${IMG + p.img}.webp" alt=""></div>
          <div><p class="ci-n">${p.ar}</p><p class="ci-s">${c.id === "box" ? "4 عطور × 100 مل" : "أو دو بارفيوم · 100 مل"}</p>
          <div class="qty"><button type="button" data-q="1" aria-label="زيادة">+</button><span>${c.qty}</span><button type="button" data-q="-1" aria-label="إنقاص">−</button></div></div>
          <div class="ci-r"><p class="ci-p"><span class="lat">${fmt(p.price * c.qty)}</span> ر.س</p><button type="button" class="ci-x" data-rm>إزالة</button></div></div>`;
      }).join("");
    $("#drSum").innerHTML = `<span class="lat">${fmt(total())}</span> ر.س`;
  }
  $("#drList").addEventListener("click", (e) => {
    const row = e.target.closest(".ci"); if (!row) return;
    const id = row.dataset.id, it = cart.find((c) => c.id === id);
    const q = e.target.closest("[data-q]");
    if (q) setQty(id, it.qty + Number(q.dataset.q));
    if (e.target.closest("[data-rm]")) setQty(id, 0);
  });
  renderCart();

  /* ---------- overlays ---------- */
  let lenis = null;
  const veil = $("#veil");
  const lock = (on) => { if (lenis) { if (on) lenis.stop(); else lenis.start(); } document.documentElement.style.overflow = on ? "hidden" : ""; };
  function closeAll() {
    document.body.classList.remove("ovl");
    ["#sheet", "#drawer", "#co"].forEach((s) => { const el = $(s); el.classList.remove("on"); el.setAttribute("aria-hidden", "true"); });
    veil.classList.remove("on"); lock(false);
  }
  function openEl(s) {
    closeAll(); document.body.classList.add("ovl");
    const el = $(s); el.classList.add("on"); el.setAttribute("aria-hidden", "false");
    if (s !== "#co") veil.classList.add("on");
    lock(true);
  }
  veil.addEventListener("click", closeAll);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });
  $$("[data-close]").forEach((b) => b.addEventListener("click", closeAll));
  $("#co").addEventListener("click", (e) => { if (e.target.id === "co") closeAll(); });
  $("#cartBtn").addEventListener("click", () => openEl("#drawer"));
  $("#demoX").addEventListener("click", () => $("#demoNote").classList.add("off"));

  function openSheet(id) {
    const p = P[id]; let qty = 1;
    $("#sheetIn").innerHTML = `<div class="sh">
      <div class="sh-vis"><img src="${IMG + p.img}.webp" alt="${p.ar}"></div>
      <div>
        <p class="sh-k">${p.gender} · <span class="lat">${p.en}</span></p>
        <h3>${p.ar}</h3>
        <p class="sh-d"><b>${p.fam}</b><br>${p.desc}</p>
        <p class="sh-h">${p.notesH}</p>
        <div class="sh-notes">${p.notes.map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`).join("")}</div>
        ${p.who ? `<p class="sh-d" style="margin-top:16px">${p.who}</p>` : ""}
        <div class="sh-buy"><span class="it-p"><b class="lat">${fmt(p.price)}</b> ر.س</span>
          <div class="qty" style="margin:0"><button type="button" data-sq="1" aria-label="زيادة">+</button><span id="shQ">1</span><button type="button" data-sq="-1" aria-label="إنقاص">−</button></div>
          <button type="button" class="pill dark" id="shAdd"><span>أضف للسلة</span><i aria-hidden="true">+</i></button></div>
      </div></div>`;
    $$("[data-sq]").forEach((b) => b.addEventListener("click", () => { qty = Math.max(1, qty + Number(b.dataset.sq)); $("#shQ").textContent = qty; }));
    $("#shAdd").addEventListener("click", () => { add(id, qty); closeAll(); });
    $("#sheet").scrollTop = 0;
    openEl("#sheet");
  }
  function openInfo(k) {
    const [h, t, rows] = INFO[k];
    $("#sheetIn").innerHTML = `<div class="sh" style="grid-template-columns:1fr;max-width:720px">
      <div><p class="sh-k">لارس للعطور الفاخرة</p><h3>${h}</h3><p class="sh-d">${t}</p>
      <div class="sh-notes">${rows.map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join("")}</div>
      <p class="sh-d" style="margin-top:18px">للتواصل: واتساب <span class="lat">+966 53 826 8533</span> · <span class="lat">larsperfume@gmail.com</span></p></div></div>`;
    $("#sheet").scrollTop = 0;
    openEl("#sheet");
  }

  /* one delegated listener for every action button */
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-add]"); if (a) { add(a.dataset.add); return; }
    const o = e.target.closest("[data-open]"); if (o) { openSheet(o.dataset.open); return; }
    const inf = e.target.closest("[data-info]"); if (inf) { openInfo(inf.dataset.info); return; }
    const n = e.target.closest("[data-news]");
    if (n) {
      const inp = n.parentElement.querySelector("input");
      const v = (inp.value || "").trim();
      toast(v && /.+@.+\..+/.test(v) ? "شكرًا! هذا نموذج تجريبي ولم يُرسل بريدك إلى أي جهة" : "اكتب بريدك الإلكتروني — هذا نموذج تجريبي ولن يُرسل");
      return;
    }
  });
  $$(".nl input").forEach((i) => i.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); i.parentElement.querySelector("[data-news]").click(); } }));

  /* checkout mock */
  $("#toCheckout").addEventListener("click", () => {
    $("#coList").innerHTML = cart.map((c) => `<div class="co-li"><span>${P[c.id].ar} × ${c.qty}</span><span><span class="lat">${fmt(P[c.id].price * c.qty)}</span> ر.س</span></div>`).join("");
    $("#coSum").innerHTML = `<span class="lat">${fmt(total())}</span> ر.س`;
    $$(".co-step").forEach((s) => s.classList.toggle("is-on", s.dataset.s === "1"));
    openEl("#co");
  });
  $$("#coPay button").forEach((b) => b.addEventListener("click", () => { $$("#coPay button").forEach((x) => x.classList.remove("on")); b.classList.add("on"); }));
  $("#coGo").addEventListener("click", () => $$(".co-step").forEach((s) => s.classList.toggle("is-on", s.dataset.s === "2")));

  /* ---------- orbit ring ---------- */
  const RING = ["b-sign", "box-closed", "b-beauty", "b-sweet", "box-angle", "b-dream"];
  const ring = $("#ring");
  ring.innerHTML = RING.map((f) => `<div class="ob"><img src="${IMG + f}.webp" alt="" loading="eager"></div>`).join("");
  const obs = $$(".ob", ring);

  const stage = $("#stage"), hero = $("#hero"), top = $("#top");
  const items = $$("#depth .it");
  const orbitH = $(".orbit-h"), corners = $$(".corner");
  let W = innerWidth, H = innerHeight, mobile = W < 761;

  function placeRing(rot, spread = 1, blur = 0, alpha = 1) {
    const n = obs.length;
    const rx = (mobile ? .4 : .33) * W * spread, ry = (mobile ? .21 : .3) * H * spread;
    const tilt = -10 * Math.PI / 180, ct = Math.cos(tilt), sn = Math.sin(tilt);
    obs.forEach((el, i) => {
      const a = rot + i * Math.PI * 2 / n;
      const ex = Math.cos(a) * rx, ey = Math.sin(a) * ry;
      const x = ex * ct - ey * sn, y = ex * sn + ey * ct + H * .01;
      const depth = (Math.sin(a) + 1) / 2;               // 0 = back, 1 = front
      const s = (.82 + depth * .3) * spread;
      el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(3)})`;
      el.style.zIndex = String(Math.round(depth * 10));
      const b = blur + (1 - depth) * .6;
      el.style.filter = b > .35 ? `blur(${b.toFixed(1)}px)` : "none";
      el.style.opacity = String(alpha);
    });
  }

  /* static / reduced motion: everything readable in normal flow */
  function staticMode() {
    document.body.classList.remove("motion");
    placeRing(-Math.PI / 2 + .3);
    const onS = () => {
      const y = scrollY, h = innerHeight;
      top.classList.toggle("t-light", y > h * .6 && y < stage.offsetTop + stage.offsetHeight - h * .5);
      top.classList.toggle("t-mid", y >= stage.offsetTop + stage.offsetHeight - h * .5);
    };
    addEventListener("scroll", onS, { passive: true }); onS();
    const go = (i) => { const el = $("#ch-" + i); if (el) el.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "center" }); };
    bindNav(go);
  }

  function bindNav(go) {
    $("#shopPill").addEventListener("click", (e) => { e.preventDefault(); go(0); });
    $$("[data-ch]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); go(Number(a.dataset.ch)); }));
  }

  if (RM || !window.gsap || !window.ScrollTrigger) { staticMode(); return; }

  /* ---------- motion ---------- */
  gsap.registerPlugin(ScrollTrigger);
  document.body.classList.add("motion");

  /* the stage timeline, in "screens" of scroll (1 = one viewport height) */
  const S = { hole: .34, ringIn: [.08, .55], cornersIn: [.32, .62], ringOut: [.9, 1.55], d0: .95, d1: 6.3, t0: -1.25, t1: 5.0, back: [5.95, 6.85], end: 7.25 };
  const OFF = {
    d: [[.13, -.12], [-.13, .12], [.12, .13], [-.12, -.12], [0, .01]],
    m: [[.02, -.13], [-.02, .12], [.02, .13], [-.02, -.12], [0, 0]]
  };
  const camOf = (t) => t - .82 * Math.sin(2 * Math.PI * t) / (2 * Math.PI); // lingers on each chapter
  const sOfChapter = (i) => S.d0 + (i - S.t0) / (S.t1 - S.t0) * (S.d1 - S.d0);

  let spin = 0, lastS = 0;
  function layout() {
    W = innerWidth; H = innerHeight; mobile = W < 761;
    stage.style.height = `${Math.round(H * (1 + S.end))}px`;
  }
  layout();

  const holePath = (e) => {
    const cx = W * .5, cy = H * .54, diag = Math.hypot(W, H);
    const rx = Math.max(1, diag * .62 * e), ry = Math.max(1, diag * .4 * e), rot = -16;
    const r = rot * Math.PI / 180, dx = Math.cos(r) * rx, dy = Math.sin(r) * rx;
    const f = (v) => v.toFixed(1);
    return `path(evenodd, "M0 0H${W}V${H}H0Z M${f(cx + dx)} ${f(cy + dy)} A${f(rx)} ${f(ry)} ${rot} 1 0 ${f(cx - dx)} ${f(cy - dy)} A${f(rx)} ${f(ry)} ${rot} 1 0 ${f(cx + dx)} ${f(cy + dy)} Z")`;
  };

  function render(s) {
    lastS = s;
    /* 1 · hero → white portal */
    const hp = ramp(s, 0, S.hole);
    if (hp <= 0) { hero.style.clipPath = ""; hero.style.visibility = ""; }
    else if (hp >= 1) { hero.style.visibility = "hidden"; }
    else { hero.style.visibility = ""; hero.style.clipPath = holePath(Math.pow(hp, 1.25)); }
    const hb = $("#heroBottle");
    hb.style.transform = `translate3d(0,${(-hp * 4).toFixed(2)}%,0) scale(${(1 + hp * .06).toFixed(4)})`;
    $(".hero-h").style.opacity = String(1 - ramp(s, .04, .3));

    /* 2 · orbit in, hold, fly through, come back */
    const inP = ease(ramp(s, S.ringIn[0], S.ringIn[1]));
    const outP = ease(ramp(s, S.ringOut[0], S.ringOut[1]));
    const backP = ease(ramp(s, S.back[0], S.back[1]));
    const away = s < S.back[0] ? outP : 1 - backP;           // 0 = orbit in place, 1 = flown past
    const spread = (1.25 - .25 * inP) * (1 + away * 1.8);
    const rBlur = (1 - inP) * 9 + away * 16;
    const rAlpha = inP * (1 - away);
    placeRing(spin + s * .55, spread, rBlur, rAlpha);
    const cIn = ramp(s, S.cornersIn[0], S.cornersIn[1]) * (1 - ramp(s, S.ringOut[0], S.ringOut[0] + .3)) + ramp(s, S.back[1] - .35, S.back[1]);
    corners.forEach((c) => { c.style.opacity = String(clamp(cIn, 0, 1)); c.style.pointerEvents = cIn > .6 ? "auto" : "none"; });
    const hIn = ramp(s, .18, .45) * (1 - away);
    orbitH.style.opacity = String(hIn);
    orbitH.style.filter = away > .02 || hIn < .98 ? `blur(${((1 - ramp(s, .18, .45)) * 8 + away * 14).toFixed(1)}px)` : "none";
    orbitH.style.transform = `translate(-50%,-50%) scale(${(1 + away * 1.4).toFixed(3)})`;

    /* 3 · depth field */
    const t = lerp(S.t0, S.t1, ramp(s, S.d0, S.d1));
    const cam = camOf(t);
    const off = mobile ? OFF.m : OFF.d;
    items.forEach((el, i) => {
      const rel = cam - i;
      if (rel < -2.7 || rel > .95 || s < S.d0 - .25 || s > S.d1 + .1) { if (el._v !== 0) { el.style.opacity = "0"; el.style.visibility = "hidden"; el.classList.remove("live"); el._v = 0; } return; }
      el._v = 1; el.style.visibility = "";
      const sc = Math.pow(2.5, rel);
      const x = off[i][0] * W * sc, y = off[i][1] * H * sc;
      const o = ramp(s, S.ringOut[0], S.ringOut[0] + .35) * ( rel < 0 ? Math.pow(clamp((rel + 2.6) / 2.3, 0, 1), 1.5) : clamp(1 - (rel - .25) / .55, 0, 1));
      const b = rel < 0 ? Math.min(12, Math.max(0, -rel - .16) * 7) : Math.max(0, rel - .1) * 26;
      el.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${sc.toFixed(4)})`;
      el.style.opacity = o.toFixed(3);
      el.style.filter = b > .3 ? `blur(${b.toFixed(1)}px)` : "none";
      el.style.zIndex = String(Math.round(50 + rel * 20));
      el.classList.toggle("live", Math.abs(rel) < .22);
    });

    /* header tone */
    top.classList.toggle("t-light", s > .16 && s < S.end + .5);
  }

  /* slow idle drift of the ring, so it feels alive while the page rests */
  gsap.ticker.add((time, dt) => {
    if (document.hidden) return;
    spin += dt * .00012;
    const inRing = lastS > .05 && lastS < S.ringOut[1] + .1 || lastS > S.back[0] - .1;
    if (inRing) render(lastS);
  });

  const st = ScrollTrigger.create({
    trigger: stage, start: "top top", end: "bottom bottom",
    onUpdate: (self) => render((self.scroll() - self.start) / H)
  });
  ScrollTrigger.create({ trigger: "#outro", start: "top 60%", onToggle: (self) => top.classList.toggle("t-mid", self.isActive), end: "max" });

  /* outro: huge headline comes into focus */
  gsap.fromTo(".big-l", { filter: "blur(16px)", opacity: .15, y: 60 }, { filter: "blur(0px)", opacity: 1, y: 0, ease: "none", scrollTrigger: { trigger: "#big", start: "top 95%", end: "top 45%", scrub: true } });
  gsap.fromTo(".big-b", { filter: "blur(10px)", opacity: 0, y: 40 }, { filter: "blur(0px)", opacity: 1, y: 0, ease: "none", scrollTrigger: { trigger: "#big", start: "top 88%", end: "top 55%", scrub: true } });
  gsap.fromTo(".news", { opacity: 0, y: 30 }, { opacity: 1, y: 0, ease: "none", scrollTrigger: { trigger: ".news", start: "top 95%", end: "top 70%", scrub: true } });
  gsap.fromTo(".final img", { yPercent: 8, scale: 1.04 }, { yPercent: 0, scale: 1, ease: "none", scrollTrigger: { trigger: "#final", start: "top bottom", end: "bottom bottom", scrub: true } });

  /* smooth scroll */
  if (window.Lenis) {
    lenis = new Lenis({ lerp: .085, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((tm) => lenis.raf(tm * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const goTo = (y) => { if (lenis) lenis.scrollTo(y, { duration: 1.8 }); else scrollTo({ top: y, behavior: "smooth" }); };
  bindNav((i) => goTo(stage.offsetTop + H * sOfChapter(i) + 2));

  /* keyboard users: focusing a chapter brings it into view */
  items.forEach((el, i) => el.addEventListener("focusin", () => { if (!el.classList.contains("live")) goTo(stage.offsetTop + H * sOfChapter(i) + 2); }));

  /* resize: ignore mobile URL-bar height jitter */
  let rw = W, rh = H;
  addEventListener("resize", () => {
    if (innerWidth === rw && Math.abs(innerHeight - rh) < 140) return;
    rw = innerWidth; rh = innerHeight; layout(); ScrollTrigger.refresh();
  });

  /* intro once fonts are in (never wait longer than 2.5 s) */
  const intro = () => {
    render(Math.max(0, (scrollY - stage.offsetTop) / H));
    if (scrollY > 40) return;
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".hero-bg img", { scale: 1.06, transformOrigin: "50% 70%", duration: 2.4, ease: "power2.out", clearProps: "transform" }, 0)
      .from("#heroBottle", { opacity: 0, duration: 1.6 }, .2)
      .from(".hero-h span", { yPercent: 60, opacity: 0, filter: "blur(8px)", duration: 1.3, stagger: .14, clearProps: "filter,transform" }, .45)
      .from(".top", { opacity: 0, y: -10, duration: 1, clearProps: "all" }, .8);
  };
  Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 2500))]).then(() => { ScrollTrigger.refresh(); intro(); });
  render(0);
  void st;
})();
