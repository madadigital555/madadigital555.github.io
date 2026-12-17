/* Dar Al Hekmah Medical Complex (Dammam) — demo by Mada Digital.
   No network calls: booking, corporate request and assistant are scripted; WhatsApp links only open a prefilled chat. */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasG = !!(window.gsap && window.ScrollTrigger);
  if (reduce || !hasG) root.classList.add("no-motion");

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var TEL = "\u2066059\u00a0099\u00a07088\u2069", WA = "966590997088";
  var MAPS = "https://goo.gl/maps/GKtLJZDYa2XmfzKJ6";
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function waLink(text) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); }

  /* ---------- smooth scroll ---------- */
  var lenis = null;
  if (hasG) gsap.registerPlugin(ScrollTrigger);
  if (!reduce && hasG && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  function goTo(sel) {
    var el = typeof sel === "string" ? $(sel) : sel;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -90 });
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  /* ---------- header / nav ---------- */
  var hdr = $("#hdr"), nav = $("#nav"), burger = $("#burger"), dd = $(".dd"), ddBtn = $(".dd-btn");
  function onScroll() { hdr.classList.toggle("solid", window.scrollY > 20); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  function closeNav() { burger.setAttribute("aria-expanded", "false"); nav.classList.remove("open"); dd.classList.remove("open"); ddBtn.setAttribute("aria-expanded", "false"); }
  burger.addEventListener("click", function () {
    var open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", open); nav.classList.toggle("open", open);
  });
  ddBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    var o = !dd.classList.contains("open"); dd.classList.toggle("open", o); ddBtn.setAttribute("aria-expanded", o);
  });
  document.addEventListener("click", function (e) { if (!dd.contains(e.target)) { dd.classList.remove("open"); ddBtn.setAttribute("aria-expanded", "false"); } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeNav(); if (!panel.hidden) openAI(false); } });
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var t = $(id); if (!t) return;
      e.preventDefault(); closeNav();
      if (a.hasAttribute("data-book")) presetBooking(a.getAttribute("data-book"));
      goTo(t);
    });
  });

  /* ---------- notice ---------- */
  var notice = $("#notice");
  if (window.innerWidth < 761) notice.classList.add("min");
  $("#noticeOk").addEventListener("click", function () { notice.classList.add("min"); });
  $("#noticeMini").addEventListener("click", function () { notice.classList.remove("min"); });

  /* ---------- motion (Arabic is never split into letters: whole lines only) ---------- */
  function drawPath(p) { var L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; return L; }
  if (hasG && !reduce) {
    var arc = $(".hm-arc path"); if (arc) drawPath(arc);
    var tl = gsap.timeline({ delay: 0.1 });
    tl.from(".hm-art img", { scale: 1.08, duration: 2.2, ease: "power2.out" }, 0)
      .from(".hm-t .ln > span", { yPercent: 110, duration: 1, ease: "power3.out", stagger: 0.12 }, 0.2)
      .from(".hm-eye, .hm-ctas", { y: 16, opacity: 0, duration: 0.8, ease: "power2.out", stagger: 0.08 }, 0.5)
      .from(".strip", { x: -24, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.08, clearProps: "transform,opacity" }, 0.35);
    if (arc) tl.to(arc, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" }, 0.3);

    gsap.to(".hm-art img", { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".hero-main", start: "top top", end: "bottom top", scrub: true } });
    gsap.fromTo(".b-film img", { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".b-film", start: "top bottom", end: "bottom top", scrub: true } });
    $$(".cp-photo img, .ab-photo img, .dx-art img").forEach(function (img) {
      gsap.fromTo(img, { yPercent: -4, scale: 1.1 }, { yPercent: 4, scale: 1.1, ease: "none", scrollTrigger: { trigger: img.parentNode, start: "top bottom", end: "bottom top", scrub: true } });
    });
    /* crescent strokes draw in as their section arrives */
    $$(".cp-arc path, .band-arc path").forEach(function (p) {
      drawPath(p);
      gsap.to(p, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: p.closest("section"), start: "top 85%", end: "top 20%", scrub: true } });
    });
    var jl = $(".j-line path");
    if (jl) gsap.fromTo(jl, { opacity: 0 }, { opacity: 0.55, duration: 1.2, scrollTrigger: { trigger: ".j-rail", start: "top 85%", once: true } });

    $$("[data-rv]").forEach(function (el) {
      gsap.to(el, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
    });
    $$(".count").forEach(function (el) {
      var to = parseFloat(el.getAttribute("data-to")), o = { v: 0 };
      gsap.to(o, { v: to, duration: 1.4, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%", once: true },
        onUpdate: function () { el.textContent = Math.round(o.v); } });
    });
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  }

  /* ---------- corporate request (demo → prefilled WhatsApp) ---------- */
  var cForm = $("#corpForm"), cCount = $("#cCount");
  function clampCount(v) { v = parseInt(v, 10); if (isNaN(v) || v < 1) v = 1; if (v > 500) v = 500; return v; }
  $("#cMinus").addEventListener("click", function () { cCount.value = clampCount(+cCount.value - 1); });
  $("#cPlus").addEventListener("click", function () { cCount.value = clampCount(+cCount.value + 1); });
  cCount.addEventListener("change", function () { cCount.value = clampCount(cCount.value); });
  function seg(id) {
    var box = $(id);
    $$("button", box).forEach(function (b) {
      b.addEventListener("click", function () { $$("button", box).forEach(function (x) { x.setAttribute("aria-checked", x === b ? "true" : "false"); }); });
    });
    return function () { var s = $('[aria-checked="true"]', box); return s ? s.textContent : ""; };
  }
  var getType = seg("#cType"), getWhen = seg("#cWhen");
  cForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var co = $("#cCo").value.trim(), nm = $("#cName").value.trim(), ph = $("#cPhone").value.replace(/\D/g, ""), n = clampCount(cCount.value), note = $("#cNote").value.trim();
    var err = $("#cErr");
    if (co.length < 2) { err.textContent = "اكتب اسم الشركة أو المؤسسة."; return; }
    if (nm.length < 2) { err.textContent = "اكتب اسم منسق الشركة."; return; }
    if (!/^05\d{8}$/.test(ph)) { err.textContent = "اكتب رقم جوال سعودي يبدأ بـ 05 من 10 أرقام."; return; }
    err.textContent = "";
    var no = "CO-" + (100 + Math.floor(Math.random() * 900));
    $("#orNo").textContent = "#" + no;
    var rows = [["الشركة", co], ["المنسق", nm + " · " + ph], ["عدد العمال", String(n)], ["نوع الفحص", getType()], ["الموعد المفضل", getWhen()]];
    if (note) rows.push(["ملاحظات", note]);
    $("#cSum").innerHTML = rows.map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("");
    var text = "السلام عليكم، طلب فحص للشركات (" + no + ")\n" + rows.map(function (r) { return "• " + r[0] + ": " + r[1]; }).join("\n") + "\nنرجو التواصل لتأكيد المواعيد والتكلفة.";
    $("#cWa").href = waLink(text);
    $("#orBody").hidden = true; $("#orDone").hidden = false;
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
  $("#cEdit").addEventListener("click", function () { $("#orDone").hidden = true; $("#orBody").hidden = false; $("#orNo").textContent = "#—"; if (window.ScrollTrigger) ScrollTrigger.refresh(); });

  /* ---------- booking (demo, no network) ---------- */
  var GEN = ["كشف جديد", "مراجعة / متابعة", "استشارة"];
  var SERVICES = [
    { id: "gen", t: "طب عام", d: "الكشف العام والاستشارة", opts: GEN },
    { id: "int", t: "الباطنية", d: "الضغط والسكر والمزمنة", opts: ["كشف جديد", "متابعة ضغط أو سكر", "مراجعة نتائج تحاليل"] },
    { id: "den", t: "الأسنان", d: "كشف وخطة علاج", opts: ["كشف أسنان", "مراجعة علاج سابق", "استشارة"] },
    { id: "kid", t: "الأطفال", d: "كشف ومتابعة", opts: ["كشف جديد", "مراجعة / متابعة", "استشارة للأم"] },
    { id: "wom", t: "النساء والولادة", d: "صحة المرأة ومتابعة الحمل", opts: ["كشف نسائي", "متابعة حمل", "استشارة"] },
    { id: "lab", t: "المختبر", d: "تحاليل بطلب الطبيب", opts: ["تحاليل بطلب من طبيب", "إعادة تحليل", "استفسار عن تحليل"], noDoc: true },
    { id: "rad", t: "الأشعة", d: "أشعة بطلب الطبيب", opts: ["أشعة بطلب من طبيب", "استفسار عن نوع الأشعة"], noDoc: true }
  ];
  var st = { svc: null, opt: null, day: null, slot: null };
  var svcOpts = $("#svcOpts");
  SERVICES.forEach(function (s) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "opt"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false"); b.dataset.id = s.id;
    b.innerHTML = "<b>" + s.t + "</b><small>" + s.d + "</small>";
    b.addEventListener("click", function () { pickService(s.id); show(2); });
    svcOpts.appendChild(b);
  });
  function svcById(id) { for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].id === id) return SERVICES[i]; }
  function radios(container, items, key) {
    container.innerHTML = "";
    items.forEach(function (txt) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "opt"; b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", st[key] === txt ? "true" : "false");
      b.innerHTML = "<b>" + txt + "</b>";
      b.addEventListener("click", function () {
        st[key] = txt; $$('[role="radio"]', container).forEach(function (x) { x.setAttribute("aria-checked", x === b ? "true" : "false"); });
      });
      container.appendChild(b);
    });
  }
  function pickService(id) {
    var s = svcById(id); if (!s) return;
    st.svc = id; st.opt = s.opts[0];
    $$(".opt", svcOpts).forEach(function (b) { b.setAttribute("aria-checked", b.dataset.id === id ? "true" : "false"); });
    $("#p2T").textContent = "نوع الزيارة · " + s.t;
    var body = $("#p2Body"); body.innerHTML = "";
    var g1 = document.createElement("div"); g1.className = "sub-opts"; g1.setAttribute("role", "radiogroup"); body.appendChild(g1);
    radios(g1, s.opts, "opt");
    var inf = document.createElement("p"); inf.className = "info";
    inf.textContent = s.noDoc
      ? "أحضر طلب الطبيب إن وُجد. قائمة " + (s.id === "lab" ? "التحاليل" : "أنواع الأشعة") + " المتاحة تضيفها إدارة المجمع في المنصة."
      : "الطبيب: أول طبيب متاح في قسم " + s.t + ". في المنصة يظهر هنا أطباء القسم وجداولهم كما تضيفها الإدارة.";
    body.appendChild(inf);
  }
  function show(n) {
    $$(".bk-pane").forEach(function (p) { p.classList.toggle("on", +p.dataset.p === n); });
    $$(".bk-steps li").forEach(function (l) { l.classList.toggle("on", +l.dataset.s <= n); });
    st.step = n;
    if (n === 3 && !st.day) buildDays();
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  function presetBooking(id) {
    if (!id || !svcById(id)) { show(1); return; }
    pickService(id); show(2);
  }
  $$("[data-next]").forEach(function (b) {
    b.addEventListener("click", function () {
      var n = +b.dataset.next;
      if (n === 4 && !st.slot) { flash($("#slots")); return; }
      show(n);
    });
  });
  $$("[data-back]").forEach(function (b) { b.addEventListener("click", function () { show(Math.max(1, (st.step || 2) - 1)); }); });
  function flash(el) { el.animate([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], { duration: 300 }); }

  var fmtDay = new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-latn", { weekday: "long" });
  var fmtDate = new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-latn", { day: "numeric", month: "long" });
  /* hours are not published: slots are illustrative only (stated in the UI) */
  var SLOTS = ["9:00 ص", "10:30 ص", "12:00 م", "4:00 م", "5:30 م", "7:00 م", "8:30 م", "9:30 م"];
  function buildDays() {
    var box = $("#days"); box.innerHTML = "";
    var base = new Date(); base.setHours(12, 0, 0, 0);
    for (var i = 1; i <= 7; i++) {
      (function (i) {
        var dt = new Date(base.getTime() + i * 864e5);
        var lbl = i === 1 ? "غداً" : fmtDay.format(dt);
        var b = document.createElement("button");
        b.type = "button"; b.className = "day"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false");
        b.innerHTML = "<small>" + lbl + "</small><b>" + fmtDate.format(dt) + "</b>";
        b.addEventListener("click", function () {
          $$(".day", box).forEach(function (x) { x.setAttribute("aria-checked", x === b ? "true" : "false"); });
          st.day = lbl + "، " + fmtDate.format(dt); st.slot = null; buildSlots(i);
        });
        box.appendChild(b);
        if (i === 1) b.click();
      })(i);
    }
  }
  function buildSlots(seed) {
    var box = $("#slots"); box.innerHTML = "";
    SLOTS.forEach(function (s, k) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "slot"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false"); b.textContent = s;
      if ((k * 3 + seed) % 5 === 0) b.disabled = true;
      b.addEventListener("click", function () {
        $$(".slot", box).forEach(function (x) { x.setAttribute("aria-checked", x === b ? "true" : "false"); }); st.slot = s;
      });
      box.appendChild(b);
    });
  }
  $("#bkForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("#fName").value.trim(), phone = $("#fPhone").value.replace(/\D/g, ""), note = $("#fNote").value.trim();
    var err = $("#fErr");
    if (name.length < 2) { err.textContent = "اكتب اسم المراجع أو اسمك."; return; }
    if (!/^05\d{8}$/.test(phone)) { err.textContent = "اكتب رقم جوال سعودي يبدأ بـ 05 من 10 أرقام."; return; }
    err.textContent = "";
    var s = svcById(st.svc) || SERVICES[0], pay = $("#pay").value || "يُحدد في الاستقبال", visit = st.opt || s.opts[0];
    var rows = [["القسم", s.t], ["الزيارة", visit], ["الموعد", st.day + " · " + st.slot], ["الدفع", pay], ["رقم الطلب", "DH-" + (1000 + Math.floor(Math.random() * 9000))]];
    $("#sum").innerHTML = rows.map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("");
    $("#waMsg").innerHTML = $("#fWa").checked
      ? esc("مرحباً " + name + "،\nنذكّرك بموعدك في " + (s.noDoc ? "" : "قسم ") + s.t + " " + st.day + " الساعة " + st.slot + ".\nأحضر الهوية وأي تقارير أو تحاليل سابقة.\nللتأكيد أو التعديل اختر من الأزرار أدناه.\n— مجمع دار الحكمة الطبي") + "<time>قبل الموعد بـ 24 ساعة</time>"
      : esc("لم تطلب تذكيراً. يمكن تفعيله من إعدادات المنصة لكل مراجع.");
    var text = "السلام عليكم، أرغب في حجز موعد:\n• القسم: " + s.t + "\n• الزيارة: " + visit + "\n• الموعد المقترح: " + st.day + " الساعة " + st.slot + "\n• الدفع: " + pay + "\n• الاسم: " + name + "\n• الجوال: " + phone + (note ? "\n• ملاحظة: " + note : "");
    $("#waReal").href = waLink(text);
    show(5);
  });
  $("#bkAgain").addEventListener("click", function () {
    st = { svc: null, opt: null, day: null, slot: null };
    $("#bkForm").reset(); $("#pay").value = ""; $("#days").innerHTML = ""; $$(".opt", svcOpts).forEach(function (b) { b.setAttribute("aria-checked", "false"); }); show(1);
  });

  /* ---------- assistant (scripted, answers only from published facts) ---------- */
  var A = {
    depts: { q: "الأقسام", a: "أقسام المجمع:\n• طب عام\n• الباطنية\n• الأسنان\n• الأطفال\n• النساء والولادة\n• المختبر\n• الأشعة\nوإلى جانبها مركز لفحص العمالة واللياقة الطبية للشركات.", book: "go" },
    corp: { q: "فحص العمالة للشركات", a: "نعم، في المجمع مركز لفحص العمالة واللياقة الطبية للشركات. عبّئ «طلب فحص للشركات» (اسم الشركة وعدد العمال ونوع الفحص)، ويصل للمجمع برسالة واتساب جاهزة. الأسعار ومدة النتائج يؤكدها المجمع حسب الطلب.", corp: true },
    address: { q: "الموقع", a: "المجمع في الدمام بالمنطقة الشرقية، قرب طريق الأمير محمد بن فهد حسب إحداثيات الخريطة.\nواتساب وهاتف: " + TEL + ".", link: MAPS },
    hours: { q: "ساعات العمل", a: "ساعات العمل لم تُنشر على صفحة عامة بعد. راسل المجمع على الواتساب " + TEL + " للتأكد من مواعيد القسم الذي تحتاجه.", wa: true },
    labrad: { q: "المختبر والأشعة", a: "المختبر والأشعة من خدمات المجمع المعلنة. إذا طلب الطبيب تحليلاً أو أشعة تتم ضمن خدمات المجمع. قائمة التحاليل وأنواع الأشعة تضيفها الإدارة.", book: "lab" },
    ins: { q: "التأمين", a: "قائمة شركات التأمين المعتمدة لم تُنشر بعد. أرسل صورة بطاقتك على الواتساب ليتأكد الاستقبال من التغطية قبل زيارتك.", wa: true },
    doctors: { q: "الأطباء", a: "أسماء الأطباء لم تُنشر بعد على صفحة عامة. عند الحجز تختار القسم، وفي المنصة تظهر بطاقات الأطباء كما تضيفها الإدارة.", book: "go" },
    book: { q: "احجز موعد", a: "أكيد. اختر القسم ونوع الزيارة والموعد، وأجهّز لك رسالة الحجز على الواتساب.", book: "go" }
  };
  var CHIPS = ["depts", "corp", "address", "hours", "labrad", "book"];
  var RULES = [
    [/طوارئ|طارئ|حادث|نزيف|إسعاف|اسعاف/, "emg"],
    [/عمال|عماله|عمالة|شرك|مؤسس|لياق|إقام|اقام|موظف/, "corp"],
    [/تأمين|تامين|بوبا|التعاونية|ميدغلف/, "ins"],
    [/ساع|دوام|متى|مفتوح|تفتح|تقفل|يغلق|الجمعة/, "hours"],
    [/عنوان|موقع|وين|فين|مكان|خريطة|خرائط|رقم|جوال|اتصال|هاتف|واتس/, "address"],
    [/مختبر|تحليل|تحاليل|أشعة|اشعة|سونار/, "labrad"],
    [/دكتور|طبيب|أطباء|اطباء|دكاترة|دكتورة/, "doctors"],
    [/قسم|أقسام|اقسام|تخصص|عيادة|عيادات|أسنان|اسنان|أطفال|اطفال|نساء|ولادة|حمل|باطن|عام/, "depts"],
    [/حجز|احجز|موعد/, "book"],
    [/سعر|أسعار|اسعار|(?:^|\s)كم(?:\s|؟|$)|تكلف|ريال|بكم/, "price"]
  ];
  var fab = $("#aiFab"), panel = $("#ai"), log = $("#aiLog"), chips = $("#aiChips"), started = false;
  function openAI(o) {
    panel.hidden = !o; fab.hidden = o; fab.setAttribute("aria-expanded", o);
    if (o && !started) { started = true; bot("أهلاً بك في مجمع دار الحكمة الطبي. أنا مساعد آلي أجيب من المعلومات المنشورة عن المجمع: الأقسام، وفحص العمالة للشركات، والموقع، وأقدر أجهّز لك رسالة حجز."); }
    if (o) setTimeout(function () { $("#aiQ").focus({ preventScroll: true }); }, 50);
  }
  fab.addEventListener("click", function () { openAI(true); });
  /* keep the assistant pill off the hero (both bento screens); fade in after */
  var heroSec = $(".hero");
  function fabCheck() { if (heroSec) fab.classList.toggle("away", heroSec.getBoundingClientRect().bottom > window.innerHeight - 90); }
  window.addEventListener("scroll", fabCheck, { passive: true }); window.addEventListener("resize", fabCheck); fabCheck();
  $("#aiX").addEventListener("click", function () { openAI(false); });
  CHIPS.forEach(function (k) {
    var b = document.createElement("button"); b.type = "button"; b.textContent = A[k].q;
    b.addEventListener("click", function () { ask(A[k].q, k); }); chips.appendChild(b);
  });
  $("#aiForm").addEventListener("submit", function (e) {
    e.preventDefault(); var q = $("#aiQ").value.trim(); if (!q) return; $("#aiQ").value = ""; ask(q);
  });
  var waBtn = '<br><a class="act" href="https://wa.me/' + WA + '" target="_blank" rel="noopener">راسل المجمع على واتساب</a>';
  function ask(q, key) {
    add("me", esc(q));
    if (!key) { for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(q)) { key = RULES[i][1]; break; } }
    var t = add("bot", '<span class="typing"><i></i><i></i><i></i></span>');
    setTimeout(function () {
      if (key === "emg") { t.innerHTML = esc("إذا كانت الحالة مهددة للحياة فاتصل فوراً بالهلال الأحمر السعودي 997 أو توجّه إلى أقرب قسم طوارئ."); log.scrollTop = log.scrollHeight; return; }
      if (key === "price") { t.innerHTML = esc("الأسعار لم تُنشر على صفحة عامة، وتختلف حسب القسم ونوع الزيارة. راسل المجمع على " + TEL + " وسيفيدك الاستقبال.") + waBtn; log.scrollTop = log.scrollHeight; return; }
      var r = A[key];
      if (!r) { t.innerHTML = esc("سؤال جميل، لكن ليست لدي معلومة منشورة عنه. تقدر تراسل المجمع مباشرة على " + TEL + ".") + waBtn; log.scrollTop = log.scrollHeight; return; }
      var h = esc(r.a);
      if (r.link) h += '<br><a class="act" href="' + r.link + '" target="_blank" rel="noopener">افتح في خرائط Google</a>';
      if (r.wa) h += waBtn;
      if (r.corp) h += '<br><button class="act" type="button" data-corp>افتح طلب الشركات</button>';
      if (r.book) h += '<br><button class="act" type="button" data-go="' + r.book + '">ابدأ الحجز</button>';
      t.innerHTML = h;
      var go = $("[data-go]", t);
      if (go) go.addEventListener("click", function () { openAI(false); presetBooking(go.getAttribute("data-go") === "go" ? null : go.getAttribute("data-go")); goTo("#book"); });
      var cp = $("[data-corp]", t);
      if (cp) cp.addEventListener("click", function () { openAI(false); goTo("#corp"); });
      log.scrollTop = log.scrollHeight;
    }, 650);
  }
  function add(who, html) { var d = document.createElement("div"); d.className = "msg " + who; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
  function bot(t) { add("bot", esc(t)); }
})();
