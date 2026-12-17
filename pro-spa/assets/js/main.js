/* برو | Pro — home spa demo by Mada Digital.
   No network calls: membership checkout, coupon, booking and assistant are scripted.
   WhatsApp links only open a prefilled chat; nothing is sent from this page. */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasG = !!(window.gsap && window.ScrollTrigger);
  if (reduce || !hasG) root.classList.add("no-motion");
  var motion = hasG && !reduce;

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var WA = "966538666108", TEL = "⁦053 866 6103⁩", WATXT = "⁦053 866 6108⁩";
  var MAPS = "https://maps.app.goo.gl/pm4Qve6npk4HJJyC9";
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function waLink(text) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); }
  var LOC = "ar-SA-u-nu-latn-ca-gregory";
  function fmt(d, o) { try { return new Intl.DateTimeFormat(LOC, o).format(d); } catch (e) { return d.toDateString(); } }
  function addDays(n) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; }

  /* ---------- data (illustrative) ---------- */
  var SERVICES = [
    { id: "relax", t: "مساج الاسترخاء", s: "ضغط خفيف ومتوسط" },
    { id: "deep", t: "مساج الأنسجة العميقة", s: "ضغط أعمق" },
    { id: "neck", t: "مساج الظهر والرقبة", s: "جلسة مركّزة" },
    { id: "hammam", t: "الحمام المغربي", s: "تقشير وترطيب" },
    { id: "stone", t: "مساج الأحجار الدافئة", s: "أحجار دافئة" },
    { id: "aroma", t: "مساج بالزيوت العطرية", s: "زيوت تختارها" }
  ];
  var PLANS = {
    calm: { t: "هدوء", n: 2, ses: "جلستان" },
    balance: { t: "توازن", n: 4, ses: "4 جلسات" },
    home: { t: "بيت", n: 6, ses: "6 جلسات" }
  };
  var TYPES = [
    { id: "single", t: "جلسة مفردة", s: "السعر يحدده المركز" },
    { id: "calm", t: "من باقة هدوء", s: "جلستان شهرياً · مثال" },
    { id: "balance", t: "من باقة توازن", s: "4 جلسات شهرياً · مثال" },
    { id: "home", t: "من باقة بيت", s: "6 جلسات للمنزل · مثال" }
  ];
  var AREAS = ["العليا", "الملقا", "النرجس", "الياسمين", "حطين", "الصحافة", "العقيق", "الربيع", "الورود", "السليمانية", "المروج", "الغدير", "قرطبة", "الروضة", "الملز", "الحمراء", "النخيل", "الرحمانية", "الوادي", "الندى", "حي آخر"];
  var SLOTS = ["10:00 ص", "11:30 ص", "1:00 م", "2:30 م", "4:00 م", "5:30 م", "7:00 م", "8:30 م"];
  var st = { svc: null, type: null, area: null, day: null, slot: null, plan: "balance", term: "m", auto: true, coupon: null, booked: false };
  function svcT(id) { for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].id === id) return SERVICES[i].t; return ""; }
  function typeT(id) { for (var i = 0; i < TYPES.length; i++) if (TYPES[i].id === id) return TYPES[i].t; return ""; }

  /* ---------- smooth scroll ---------- */
  var lenis = null;
  if (hasG) gsap.registerPlugin(ScrollTrigger);
  if (motion && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  function goTo(sel, off) {
    var el = typeof sel === "string" ? $(sel) : sel;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: off == null ? -84 : off });
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  /* ---------- toast ---------- */
  var toastEl = $("#toast"), toastT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 3200); }

  /* ---------- header / nav ---------- */
  var hdr = $("#hdr"), nav = $("#nav"), burger = $("#burger"), fab = $("#aiFab");
  function onScroll() {
    var y = window.scrollY;
    hdr.classList.toggle("solid", y > 20);
    fab.classList.toggle("away", y < window.innerHeight * 0.5 && panel.hidden);
  }
  function closeNav() { burger.setAttribute("aria-expanded", "false"); nav.classList.remove("open"); }
  burger.addEventListener("click", function () {
    var open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", open); nav.classList.toggle("open", open);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeNav(); if (!panel.hidden) openAI(false); } });
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var t = $(id); if (!t) return;
      e.preventDefault(); closeNav(); goTo(t);
    });
  });

  /* ---------- notice ---------- */
  var notice = $("#notice");
  function setNotice(min) { notice.classList.toggle("min", min); document.body.classList.toggle("notice-open", !min); }
  setNotice(false);
  $("#noticeOk").addEventListener("click", function () { setNotice(true); });
  $("#noticeMini").addEventListener("click", function () { setNotice(false); });

  /* ---------- word splitting (never split Arabic into letters) ---------- */
  function splitWords(el, cls) {
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var parts = n.textContent.split(/(\s+)/), frag = document.createDocumentFragment();
          parts.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) frag.appendChild(document.createTextNode(p));
            else { var s = document.createElement("span"); s.className = cls; s.textContent = p; frag.appendChild(s); }
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1 && !n.classList.contains(cls)) walk(n);
      });
    };
    walk(el);
    return $$("." + cls, el);
  }

  /* ---------- motion ---------- */
  if (motion) {
    // hero intro
    var heroWords = $$(".h-hero > span");
    var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".eyebrow", { y: 16, opacity: 0, duration: .8 })
      .from(heroWords, { yPercent: 60, opacity: 0, duration: 1.1, stagger: .12 }, "-=.5")
      .from(".hero-arch", { clipPath: "inset(30% 20% 0% 20% round 999px 999px 26px 26px)", duration: 1.6, ease: "expo.out" }, "-=1.1")
      .from(".hero-arch img", { scale: 1.25, duration: 2, ease: "expo.out" }, "<")
      .from(".lead, .hero .cta-row, .hero-facts li", { y: 18, opacity: 0, duration: .8, stagger: .07 }, "-=1.5")
      .from(".float-card", { y: 30, opacity: 0, duration: 1 }, "-=.9");
    gsap.to(".hero-arch img", { yPercent: 8, scale: 1.08, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".float-card", { y: -50, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".ripples", { rotate: 25, scale: 1.1, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    // manifesto: words light up as you read
    var mw = splitWords($(".manifesto"), "w");
    gsap.fromTo(mw, { opacity: .14 }, { opacity: 1, stagger: .05, ease: "none", scrollTrigger: { trigger: ".manifesto", start: "top 80%", end: "bottom 45%", scrub: true } });
    gsap.from(".intro-pills span", { y: 20, opacity: 0, stagger: .08, duration: .8, ease: "power3.out", scrollTrigger: { trigger: ".intro-pills", start: "top 90%" } });

    // section headings: word rise
    $$("h2[data-split]").forEach(function (h) {
      var w = splitWords(h, "wd");
      gsap.from(w, { yPercent: 70, opacity: 0, duration: 1, stagger: .07, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 88%" } });
    });
    $$(".sec-head .kicker, .sec-head .sec-sub, .sec-head .label-demo").forEach(function (el) {
      gsap.from(el, { y: 16, opacity: 0, duration: .8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 92%" } });
    });
    ScrollTrigger.batch(".svc, .plan, .faq-list details, .app-list li", {
      start: "top 92%",
      onEnter: function (b) { gsap.from(b, { y: 40, opacity: 0, duration: .9, stagger: .09, ease: "power3.out", clearProps: "transform,opacity" }); },
      once: true
    });
    [".checkout", ".bk", ".dash", ".ct"].forEach(function (s) { gsap.from(s, { y: 40, opacity: 0, duration: 1, ease: "power3.out", immediateRender: false, scrollTrigger: { trigger: s, start: "top 92%" } }); });
    gsap.from(".phone", { rotate: -6, y: 80, opacity: 0, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: ".phone-wrap", start: "top 85%" } });
    gsap.to(".phone", { y: -30, ease: "none", scrollTrigger: { trigger: ".app", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(".map-lbl", { y: 20, opacity: 0, duration: .8, scrollTrigger: { trigger: ".map", start: "top 80%" } });
  }

  /* ---------- journey ---------- */
  var jrLis = $$("#jrSteps li"), jrImgs = $$(".jr-img"), jrBar = $("#jrBar"), jrIdx = 0;
  function setJr(i) {
    if (i === jrIdx) return; jrIdx = i;
    jrLis.forEach(function (l, k) { l.classList.toggle("on", k === i); });
    jrImgs.forEach(function (im, k) { im.classList.toggle("on", k === i); });
  }
  var mm = hasG ? gsap.matchMedia() : null;
  var jrTimer = null;
  function jrAuto() { jrTimer = setInterval(function () { setJr((jrIdx + 1) % 4); }, 3200); }
  if (mm && motion) {
    mm.add("(min-width: 900px)", function () {
      var stt = ScrollTrigger.create({
        trigger: ".journey", start: "top top", end: "+=2200", pin: true, scrub: true,
        onUpdate: function (s) { setJr(Math.min(3, Math.floor(s.progress * 4))); jrBar.style.width = (s.progress * 100) + "%"; }
      });
      return function () { stt.kill(); };
    });
    mm.add("(max-width: 899px)", function () { jrAuto(); return function () { clearInterval(jrTimer); }; });
  } else jrAuto();

  /* ---------- plans + checkout ---------- */
  var coName = $("#coName"), coMeta = $("#coMeta");
  function termT() { return st.term === "m" ? "اشتراك شهري" : "اشتراك كل 3 أشهر"; }
  function renderCheckout() {
    var p = PLANS[st.plan];
    coName.textContent = "باقة " + p.t;
    coMeta.textContent = p.ses + " منزلية شهرياً · " + termT() + (st.auto ? " · تجديد تلقائي" : " · بدون تجديد تلقائي");
    $$(".plan").forEach(function (el) { el.classList.toggle("sel", el.getAttribute("data-plan") === st.plan); });
  }
  $$("#termSeg button").forEach(function (b) {
    b.addEventListener("click", function () {
      st.term = b.getAttribute("data-term");
      $$("#termSeg button").forEach(function (x) { x.setAttribute("aria-selected", x === b); });
      $$("[data-per]").forEach(function (p) { p.textContent = st.term === "m" ? "/ شهرياً" : "/ كل 3 أشهر"; });
      renderCheckout();
    });
  });
  $$("[data-choose]").forEach(function (b) {
    b.addEventListener("click", function () {
      st.plan = b.getAttribute("data-choose"); renderCheckout(); renderDash();
      goTo("#checkout", -110);
    });
  });
  $("#couponForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var v = $("#coupon").value.trim().toUpperCase(), msg = $("#couponMsg");
    msg.className = "coupon-msg";
    if (!v) { msg.classList.add("bad"); msg.innerHTML = "اكتب الكوبون أولاً — جرّب <b dir=\"ltr\">WELCOME</b>"; return; }
    if (v === "WELCOME") {
      st.coupon = v; msg.classList.add("ok");
      msg.textContent = "✓ كوبون تجريبي مقبول. نوع الخصم وقيمته ومدة صلاحيته يحددها المركز من لوحة التحكم.";
      $("#coCouponRow").hidden = false; $("#coCouponTxt").textContent = "WELCOME · يحدده المركز";
    } else {
      st.coupon = null; msg.classList.add("bad");
      msg.innerHTML = "الكوبون غير معروف في هذا النموذج — جرّب <b dir=\"ltr\">WELCOME</b>";
      $("#coCouponRow").hidden = true;
    }
  });
  function setAuto(v) {
    st.auto = v;
    $("#autoRenew").setAttribute("aria-checked", v); $("#dAuto").setAttribute("aria-checked", v);
    renderCheckout();
  }
  $("#autoRenew").addEventListener("click", function () { setAuto(!st.auto); });
  $("#dAuto").addEventListener("click", function () { setAuto(!st.auto); toast(st.auto ? "تم تفعيل التجديد التلقائي (تجريبي)" : "تم إيقاف التجديد التلقائي (تجريبي)"); });
  $("#payBtn").addEventListener("click", function () {
    var n = $("#payNote");
    n.classList.add("ok");
    n.textContent = "✓ تمت محاكاة الاشتراك في باقة " + PLANS[st.plan].t + " — لم يتم أي دفع. اختر الآن موعد أول زيارة.";
    toast("محاكاة فقط: لا يوجد دفع حقيقي في هذا النموذج");
    renderDash();
    pickType(st.plan);
    setTimeout(function () { goTo("#book"); }, 900);
  });

  /* ---------- booking ---------- */
  var cur = 1, MAX = 6;
  var panes = $$(".bk-pane"), stepsLi = $$("#bkSteps li");
  function radio(container, items, key, cls, onPick) {
    container.innerHTML = "";
    items.forEach(function (it) {
      var b = document.createElement("button");
      b.type = "button"; b.className = cls; b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", "false"); b.setAttribute("data-id", it.id);
      b.innerHTML = it.html;
      if (it.disabled) b.disabled = true;
      b.addEventListener("click", function () {
        st[key] = it.id;
        $$("[role=radio]", container).forEach(function (x) { x.setAttribute("aria-checked", x === b); });
        if (onPick) onPick(it.id);
      });
      container.appendChild(b);
    });
  }
  function mark(container, id) { $$("[role=radio]", container).forEach(function (x) { x.setAttribute("aria-checked", x.getAttribute("data-id") === id); }); }
  radio($("#svcOpts"), SERVICES.map(function (s) { return { id: s.id, html: "<b>" + esc(s.t) + "</b><small>" + esc(s.s) + "</small>" }; }).concat([{ id: "consult", html: "<b>غير متأكد</b><small>أريد اقتراحاً من الفريق</small>" }]), "svc", "opt");
  radio($("#typeOpts"), TYPES.map(function (t) { return { id: t.id, html: "<b>" + esc(t.t) + "</b><small>" + esc(t.s) + "</small>" }; }), "type", "opt");
  radio($("#areaChips"), AREAS.map(function (a) { return { id: a, html: esc(a) }; }), "area", "chip");
  $("#areaQ").addEventListener("input", function () {
    var q = this.value.trim();
    $$("#areaChips .chip").forEach(function (c) { c.hidden = q && c.textContent.indexOf(q) < 0 && c.textContent !== "حي آخر"; });
  });
  var DAYS = [];
  for (var i = 1; i <= 10; i++) DAYS.push(addDays(i));
  radio($("#days"), DAYS.map(function (d, k) { return { id: String(k), html: "<small>" + fmt(d, { weekday: "short" }) + "</small><b>" + fmt(d, { day: "numeric" }) + "</b><small>" + fmt(d, { month: "short" }) + "</small>" }; }), "day", "day", function (k) { renderSlots(+k); });
  function renderSlots(k) {
    st.slot = null;
    radio($("#slots"), SLOTS.map(function (s, j) { return { id: s, html: esc(s), disabled: ((k * 3 + j * 5) % 7) === 0 }; }), "slot", "slot");
  }
  renderSlots(0);
  function dayLabel() { return st.day == null ? "" : fmt(DAYS[+st.day], { weekday: "long", day: "numeric", month: "long" }); }

  function pickType(id) { st.type = id; mark($("#typeOpts"), id); }
  $$("[data-pick]").forEach(function (b) {
    b.addEventListener("click", function () {
      var id = b.getAttribute("data-pick");
      st.svc = id; mark($("#svcOpts"), id);
      show(2); goTo("#book");
    });
  });

  var bkErr = $("#bkErr");
  function err(m) { bkErr.textContent = m; bkErr.hidden = !m; }
  function validate(n) {
    if (n === 1 && !st.svc) return "اختر نوع الجلسة";
    if (n === 2 && !st.type) return "اختر جلسة مفردة أو باقة";
    if (n === 3 && !st.area) return "اختر الحي";
    if (n === 4 && (st.day == null || !st.slot)) return "اختر اليوم والوقت";
    if (n === 5) {
      var nm = $("#fName"), ph = $("#fPhone"), p = ph.value.replace(/[\s-]/g, "");
      nm.classList.toggle("bad", nm.value.trim().length < 2);
      var okP = /^(05\d{8}|9665\d{8}|\+9665\d{8})$/.test(p);
      ph.classList.toggle("bad", !okP);
      if (nm.value.trim().length < 2) return "اكتب الاسم";
      if (!okP) return "رقم الجوال غير صحيح — مثال: 0501234567";
    }
    return "";
  }
  function buildSummary() {
    var rows = [
      ["الجلسة", st.svc === "consult" ? "غير متأكد — أريد اقتراحاً" : svcT(st.svc)],
      ["نوع الحجز", typeT(st.type)],
      ["الحي", st.area],
      ["الموعد", dayLabel() + " · " + st.slot],
      ["الاسم", $("#fName").value.trim()],
      ["الجوال", $("#fPhone").value.trim()]
    ];
    var ad = $("#fAddr").value.trim(), nt = $("#fNote").value.trim();
    if (ad) rows.push(["العنوان", ad]);
    if (nt) rows.push(["ملاحظات", nt]);
    $("#sum").innerHTML = rows.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd" + (r[0] === "الجوال" ? ' dir="ltr"' : "") + ">" + esc(r[1]) + "</dd></div>"; }).join("");
    var txt = "مرحباً برو، أرغب بحجز زيارة منزلية:\n" + rows.map(function (r) { return "• " + r[0] + ": " + r[1]; }).join("\n") + "\n(طلب من نموذج الموقع)";
    $("#waGo").href = waLink(txt);
    st.booked = true; renderDash();
  }
  function show(n) {
    cur = n; err("");
    panes.forEach(function (p) { p.classList.toggle("on", +p.getAttribute("data-p") === n); });
    stepsLi.forEach(function (l, k) { l.classList.toggle("on", k === n - 1); l.classList.toggle("done", k < n - 1); });
    var act = stepsLi[n - 1], box = $("#bkSteps");
    if (box.scrollWidth > box.clientWidth + 2) {
      var a = act.getBoundingClientRect(), c = box.getBoundingClientRect();
      box.scrollBy({ left: (a.left + a.width / 2) - (c.left + c.width / 2), behavior: reduce ? "auto" : "smooth" });
    }
    $("#bkCount").textContent = n + " / " + MAX;
    $("#bkBack").disabled = n === 1;
    var nx = $("#bkNext");
    nx.hidden = n === MAX;
    nx.textContent = n === 5 ? "اعرض الملخص" : "التالي";
    if (n === MAX) buildSummary();
    if (hasG) ScrollTrigger.refresh();
  }
  function next() {
    var e = validate(cur);
    if (e) { err(e); return; }
    if (cur < MAX) show(cur + 1);
  }
  $("#bkNext").addEventListener("click", next);
  $("#bkBack").addEventListener("click", function () { if (cur > 1) show(cur - 1); });
  $("#bkForm").addEventListener("submit", function (e) { e.preventDefault(); next(); });
  $("#useSaved").addEventListener("click", function () {
    $("#fAddr").value = "حي " + (st.area && st.area !== "حي آخر" ? st.area : "الملقا") + " — المنزل (عنوان محفوظ، مثال)";
    this.classList.add("used");
  });

  /* ---------- dashboard ---------- */
  var ringFg = $("#ringFg"), C = 314.16, ringShown = false;
  function renderDash() {
    var p = PLANS[st.plan], left = p.n - 1;
    $("#dPlan").textContent = "عضوية " + p.t;
    $("#dLeft").textContent = left; $("#dTotal").textContent = p.n;
    var nd = st.booked && st.day != null ? DAYS[+st.day] : addDays(2);
    var nSlot = st.booked && st.slot ? st.slot : "6:00 م";
    $("#dNext").textContent = fmt(nd, { weekday: "long", day: "numeric", month: "long" }) + " · " + nSlot;
    $("#dNextSvc").textContent = (st.booked && st.svc && st.svc !== "consult" ? svcT(st.svc) : "مساج الاسترخاء") + " · " + (st.booked && st.area ? "حي " + st.area : "المنزل");
    $("#dRenew").textContent = fmt(addDays(12), { day: "numeric", month: "long", year: "numeric" });
    if (ringShown) ringFg.style.strokeDashoffset = C * (1 - left / p.n);
    var bks = [
      { d: nd, s: nSlot, svc: $("#dNextSvc").textContent, tag: "قادمة", up: true },
      { d: addDays(-9), s: "7:00 م", svc: "مساج الظهر والرقبة · المنزل", tag: "مكتملة" },
      { d: addDays(-23), s: "5:30 م", svc: "مساج الاسترخاء · المنزل", tag: "مكتملة" }
    ];
    $("#dBookings").innerHTML = bks.map(function (b) {
      return '<li><svg><use href="#i-cal"/></svg><div><b>' + esc(fmt(b.d, { weekday: "long", day: "numeric", month: "long" })) + " · " + esc(b.s) + "</b><small>" + esc(b.svc) + '</small></div><span class="tag' + (b.up ? " up" : "") + '">' + b.tag + "</span></li>";
    }).join("");
    var inv = [0, 1, 2].map(function (k) { var d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - k); return d; });
    $("#dInv").innerHTML = inv.map(function (d, k) {
      return "<tr><td>INV-00" + (3 - k) + "</td><td>" + esc(fmt(d, { month: "long", year: "numeric" })) + "</td><td>" + esc(p.t) + "</td><td>— ر.س</td><td><span class=\"tag\">مدفوعة (مثال)</span></td></tr>";
    }).join("");
  }
  renderDash(); renderCheckout();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en, ob) {
      en.forEach(function (e) { if (e.isIntersecting) { ringShown = true; renderDash(); ob.disconnect(); } });
    }, { threshold: .3 }).observe($("#dash"));
  } else { ringShown = true; renderDash(); }
  $$("#dashTabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = b.getAttribute("data-tab");
      $$("#dashTabs button").forEach(function (x) { x.setAttribute("aria-selected", x === b); });
      $$(".dpanel").forEach(function (p) { var on = p.getAttribute("data-panel") === t; p.hidden = !on; p.classList.toggle("on", on); });
    });
  });

  /* ---------- assistant (scripted) ---------- */
  var panel = $("#ai"), log = $("#aiLog");
  var KB = [
    { k: ["احجز", "حجز", "موعد", "زيارة"], q: "كيف أحجز؟", a: "اختر الجلسة والحي والموعد من قسم <a href=\"#book\" data-go>«احجز زيارة»</a>، ويُفتح ملخص طلبك في واتساب الحجز " + WATXT + " لتأكيده مع فريق برو." },
    { k: ["وين", "موقع", "عنوان", "مقر", "العليا"], q: "وين مقركم؟", a: "مقر برو في العليا، 3202 طريق الأمير محمد بن عبدالعزيز (التحلية)، الرياض 12241. والخدمة منزلية: الفريق يصلك في البيت. <a href=\"" + MAPS + "\" target=\"_blank\" rel=\"noopener\">الموقع على خرائط Google</a>" },
    { k: ["سعر", "اسعار", "أسعار", "كم", "تكلفة"], q: "كم الأسعار؟", a: "الأسعار يحددها المركز، ولم نجدها منشورة. الباقات في هذه الصفحة مثال لطريقة العرض. اسأل الفريق على واتساب " + WATXT + "." },
    { k: ["باقة", "باقات", "اشتراك", "عضوية", "تجديد"], q: "كيف تعمل الباقات؟", a: "تشترك في باقة بعدد جلسات شهرياً، ويتجدد الاشتراك تلقائياً مع تذكير قبل التجديد، وتحجز من رصيدك بلمستين. تقدر توقف التجديد من «حسابي». (الباقات هنا مثال توضيحي.)" },
    { k: ["دوام", "اوقات", "أوقات", "ساعات", "مفتوح"], q: "أوقات العمل؟", a: "على خرائط Google يظهر يوم الخميس من 10 صباحاً إلى 10 مساءً. بقية الأيام تُؤكد مع المركز." },
    { k: ["رقم", "اتصال", "تلفون", "هاتف", "جوال"], q: "رقم التواصل؟", a: "الهاتف " + TEL + "، وواتساب الحجز " + WATXT + "." },
    { k: ["حي", "احياء", "أحياء", "تغطية", "توصلون"], q: "توصلون حيّي؟", a: "نطاق التغطية داخل الرياض يُؤكد مع المركز عند الحجز. اختر حيّك في خطوة «الحي» وسيظهر في ملخص الطلب." }
  ];
  function say(html, who) {
    var m = document.createElement("div"); m.className = "msg " + who; m.innerHTML = html; log.appendChild(m);
    log.scrollTop = log.scrollHeight;
    $$("[data-go]", m).forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); openAI(false); goTo(a.getAttribute("href")); }); });
    return m;
  }
  function answer(q) {
    say(esc(q), "me");
    var hit = null, best = 0;
    KB.forEach(function (k) { var s = 0; k.k.forEach(function (w) { if (q.indexOf(w) >= 0) s++; }); if (s > best) { best = s; hit = k; } });
    var t = say("…", "bot typing");
    setTimeout(function () {
      t.classList.remove("typing");
      t.innerHTML = hit ? hit.a : "ما عندي معلومة منشورة عن هذا. الأفضل تسأل فريق برو مباشرة على واتساب " + WATXT + ".";
      log.scrollTop = log.scrollHeight;
    }, 650);
  }
  var greeted = false;
  function openAI(open) {
    panel.hidden = !open; fab.setAttribute("aria-expanded", open);
    fab.classList.toggle("away", open);
    if (open && !greeted) {
      greeted = true;
      say("أهلاً 🌿 أنا مساعد برو (نموذج عرض). أجيب من المعلومات المنشورة عن برو. وش تحب تعرف؟", "bot");
      $("#aiChips").innerHTML = KB.slice(0, 5).map(function (k, i) { return '<button type="button" data-i="' + i + '">' + k.q + "</button>"; }).join("");
      $$("#aiChips button").forEach(function (b) { b.addEventListener("click", function () { answer(KB[+b.getAttribute("data-i")].q); }); });
    }
    if (open) setTimeout(function () { $("#aiQ").focus({ preventScroll: true }); }, 50);
    if (!open) onScroll();
  }
  fab.addEventListener("click", function () { openAI(true); });
  $("#aiX").addEventListener("click", function () { openAI(false); });
  $("#aiForm").addEventListener("submit", function (e) {
    e.preventDefault(); var q = $("#aiQ").value.trim(); if (!q) return; $("#aiQ").value = ""; answer(q);
  });

  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  window.addEventListener("load", function () { if (hasG) ScrollTrigger.refresh(); });
})();
