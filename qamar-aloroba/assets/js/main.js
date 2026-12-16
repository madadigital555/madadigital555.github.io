/* Qamar Aloroba Medical Complex — demo by Mada Digital. No network calls: booking + assistant are scripted. */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasG = !!(window.gsap && window.ScrollTrigger);
  if (reduce || !hasG) root.classList.add("no-motion");

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var TEL = "011 446 6011";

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

  /* ---------- motion (Arabic is never split into letters: lines only) ---------- */
  if (hasG && !reduce) {
    var tl = gsap.timeline({ delay: 0.1 });
    tl.from(".hm-art img", { scale: 1.08, duration: 2.2, ease: "power2.out" }, 0)
      .from(".hm-t .ln > span", { yPercent: 110, duration: 1, ease: "power3.out", stagger: 0.12 }, 0.2)
      .from(".hm-eye, .hm-ctas", { y: 16, opacity: 0, duration: 0.8, ease: "power2.out", stagger: 0.08 }, 0.5)
      .from(".strip", { x: -24, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.08, clearProps: "transform,opacity" }, 0.35);

    gsap.to(".hm-art img", { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".hero-main", start: "top top", end: "bottom top", scrub: true } });
    gsap.fromTo(".b-film img", { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".b-film", start: "top bottom", end: "bottom top", scrub: true } });
    $$(".eq-photo img, .g-big img, .j-photo img").forEach(function (img) {
      gsap.fromTo(img, { yPercent: -4, scale: 1.1 }, { yPercent: 4, scale: 1.1, ease: "none", scrollTrigger: { trigger: img.parentNode, start: "top bottom", end: "bottom top", scrub: true } });
    });

    $$("[data-rv]").forEach(function (el) {
      gsap.to(el, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true } });
    });

    var fmtN = new Intl.NumberFormat("en-US");
    $$(".count").forEach(function (el) {
      var to = parseFloat(el.getAttribute("data-to")), dec = +(el.getAttribute("data-dec") || 0), sep = el.hasAttribute("data-sep"), o = { v: 0 };
      gsap.to(o, { v: to, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%", once: true },
        onUpdate: function () { el.textContent = sep ? fmtN.format(Math.round(o.v)) : o.v.toFixed(dec); } });
    });
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  }

  /* ---------- booking (demo, no network) ---------- */
  var GEN = ["كشف جديد", "مراجعة / متابعة", "استشارة"];
  var SERVICES = [
    { id: "int", t: "الباطنة", d: "الضغط والسكر والفحص العام", opts: ["كشف جديد", "متابعة ضغط أو سكر", "مراجعة نتائج"] },
    { id: "wom", t: "النساء والتوليد", d: "صحة المرأة ومتابعة الحمل", opts: ["كشف نسائي", "متابعة حمل", "استشارة"] },
    { id: "den", t: "الأسنان", d: "كشف وخطة علاج", opts: ["كشف أسنان", "مراجعة علاج سابق", "استشارة"] },
    { id: "eye", t: "العيون", d: "فحص واستشارة", opts: GEN },
    { id: "kid", t: "الأطفال", d: "كشف ومتابعة", opts: ["كشف جديد", "مراجعة / متابعة", "استشارة للأم"] },
    { id: "ort", t: "العظام", d: "المفاصل والظهر والإصابات", opts: GEN },
    { id: "che", t: "الصدرية", d: "الجهاز التنفسي", opts: GEN },
    { id: "sur", t: "الجراحة", d: "استشارة ومتابعة", opts: ["استشارة جراحية", "متابعة بعد إجراء"] },
    { id: "ent", t: "الأنف والأذن والحنجرة", d: "الجيوب والأذن واللوزتين", opts: GEN }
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
    inf.textContent = "الطبيب: أول طبيب متاح في قسم " + s.t + ". في المنصة يظهر هنا أطباء القسم وجداولهم كما تضيفها الإدارة.";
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
  /* published hours: Sat–Thu 8:00 AM – 4:00 AM; Fri 3:00 PM – 4:00 AM */
  var SLOTS = ["9:00 ص", "11:00 ص", "1:00 م", "4:00 م", "6:00 م", "8:00 م", "10:00 م", "12:00 ص"];
  var SLOTS_FRI = ["3:30 م", "5:00 م", "7:00 م", "9:00 م", "11:00 م", "1:00 ص"];
  function buildDays() {
    var box = $("#days"); box.innerHTML = "";
    var base = new Date(); base.setHours(12, 0, 0, 0);
    for (var i = 1; i <= 7; i++) {
      (function (i) {
        var dt = new Date(base.getTime() + i * 864e5);
        var b = document.createElement("button");
        b.type = "button"; b.className = "day"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false");
        b.innerHTML = "<small>" + (i === 1 ? "غداً" : fmtDay.format(dt)) + "</small><b>" + fmtDate.format(dt) + "</b>";
        b.addEventListener("click", function () {
          $$(".day", box).forEach(function (x) { x.setAttribute("aria-checked", x === b ? "true" : "false"); });
          st.day = (i === 1 ? "غداً، " : fmtDay.format(dt) + "، ") + fmtDate.format(dt); st.slot = null; buildSlots(i, dt.getDay() === 5);
        });
        box.appendChild(b);
        if (i === 1) b.click();
      })(i);
    }
  }
  function buildSlots(seed, fri) {
    var box = $("#slots"); box.innerHTML = "";
    (fri ? SLOTS_FRI : SLOTS).forEach(function (s, k) {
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
    var name = $("#fName").value.trim(), phone = $("#fPhone").value.replace(/\D/g, "");
    var err = $("#fErr");
    if (name.length < 2) { err.textContent = "اكتب اسم المراجع أو اسمك."; return; }
    if (!/^05\d{8}$/.test(phone)) { err.textContent = "اكتب رقم جوال سعودي يبدأ بـ 05 من 10 أرقام."; return; }
    err.textContent = "";
    var s = svcById(st.svc) || SERVICES[0], pay = $("#pay").value || "يُحدد في الاستقبال";
    var rows = [["القسم", s.t], ["الزيارة", st.opt || s.opts[0]], ["الموعد", st.day + " · " + st.slot], ["الدفع", pay], ["رقم الحجز", "QA-" + (1000 + Math.floor(Math.random() * 9000))]];
    $("#sum").innerHTML = rows.map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("");
    $("#waMsg").innerHTML = $("#fWa").checked
      ? esc("مرحباً " + name + "،\nنذكّرك بموعدك في قسم " + s.t + " " + st.day + " الساعة " + st.slot + ".\nالمجمع على شارع بشر بن صفوان، حي الشفا.\nأحضر الهوية وبطاقة التأمين إن وُجدت.\n— مجمع قمر العروبة الطبي") + "<time>قبل الموعد بـ 24 ساعة</time>"
      : esc("لم تطلب تذكيراً. يمكن تفعيله من إعدادات المنصة لكل مراجع.");
    show(5);
  });
  $("#bkAgain").addEventListener("click", function () {
    st = { svc: null, opt: null, day: null, slot: null };
    $("#bkForm").reset(); $("#pay").value = ""; $("#days").innerHTML = ""; $$(".opt", svcOpts).forEach(function (b) { b.setAttribute("aria-checked", "false"); }); show(1);
  });
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- assistant (scripted, answers only from published facts) ---------- */
  var MAPS = "https://maps.google.com/?q=%D9%85%D8%AC%D9%85%D8%B9+%D9%82%D9%85%D8%B1+%D8%A7%D9%84%D8%B9%D8%B1%D9%88%D8%A8%D8%A9+%D8%A7%D9%84%D8%B7%D8%A8%D9%8A&ftid=0x3e2f0fac49d7380d:0xd649c41a42b5093a&hl=ar";
  var A = {
    hours: { q: "ساعات العمل", a: "حسب خرائط Google:\n• السبت إلى الخميس: من 8 صباحاً حتى 4 فجراً\n• الجمعة: من 3 عصراً حتى 4 فجراً\nقد تختلف مواعيد كل عيادة داخل هذه الساعات." },
    address: { q: "الموقع", a: "شارع بشر بن صفوان، حي الشفا، الرياض 14713 (HP82+QR).\nالهاتف " + TEL + ".", link: MAPS },
    depts: { q: "الأقسام", a: "تسعة أقسام:\n• الباطنة\n• النساء والتوليد\n• الأسنان\n• العيون\n• الأطفال\n• العظام\n• الصدرية\n• الجراحة\n• الأنف والأذن والحنجرة", book: "go" },
    ins: { q: "التأمين", a: "في المجمع قسم للتأمين يتابع الموافقات مع المراجعين. قائمة الشركات المعتمدة لم تُنشر بعد، فاتصل على " + TEL + " للتأكد من شركتك وفئة بطاقتك." },
    access: { q: "المواقف والوصول", a: "حسب خرائط Google: مواقف في الموقع ومواقف مجانية على الشارع، والمدخل والمقاعد ودورة المياه مهيأة للكراسي المتحركة." },
    pay: { q: "طرق الدفع", a: "حسب خرائط Google: بطاقات الائتمان والخصم، والدفع اللاتلامسي من الجوال (NFC)، إضافة إلى التأمين الصحي عبر قسم التأمين." },
    doctors: { q: "الأطباء", a: "أسماء الأطباء لم تُنشر بعد على صفحة عامة. عند الحجز تختار القسم، ويُعرض لك أول طبيب متاح، وفي المنصة تظهر بطاقات الأطباء كما تضيفها الإدارة.", book: "go" },
    book: { q: "احجز موعد", a: "أكيد. اختر القسم ونوع الزيارة والموعد، وسأجهّز لك الحجز.", book: "go" }
  };
  var CHIPS = ["hours", "address", "depts", "ins", "access", "book"];
  var RULES = [
    [/طوارئ|طارئ|حادث|نزيف|إسعاف|اسعاف/, "emg"],
    [/تأمين|تامين|بوبا|التعاونية|ميدغلف|موافقة/, "ins"], [/دفع|بطاق|مدى|كاش|نقد/, "pay"],
    [/ساع|دوام|متى|مفتوح|تفتح|تقفل|يغلق|الجمعة|الليل|فجر/, "hours"],
    [/عنوان|موقع|وين|فين|مكان|خريطة|خرائط|رقم|جوال|اتصال|هاتف/, "address"],
    [/موقف|مواقف|كرسي|إعاقة|اعاقة|كبار السن/, "access"],
    [/دكتور|طبيب|أطباء|اطباء|دكاترة/, "doctors"],
    [/قسم|أقسام|اقسام|تخصص|عيادة|عيادات|أسنان|اسنان|عيون|أطفال|اطفال|نساء|ولادة|عظام|باطن|صدر|جراح|أنف|انف|أذن|اذن/, "depts"],
    [/حجز|احجز|موعد/, "book"],
    [/سعر|أسعار|اسعار|(?:^|\s)كم(?:\s|؟|$)|تكلف|ريال|بكم/, "price"]
  ];
  var fab = $("#aiFab"), panel = $("#ai"), log = $("#aiLog"), chips = $("#aiChips"), started = false;
  function openAI(o) {
    panel.hidden = !o; fab.hidden = o; fab.setAttribute("aria-expanded", o);
    if (o && !started) { started = true; bot("أهلاً بك في مجمع قمر العروبة الطبي. أنا مساعد آلي أجيب من المعلومات المنشورة عن المجمع: الساعات، والموقع، والأقسام، والتأمين، وأقدر أبدأ لك حجزاً."); }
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
  function ask(q, key) {
    add("me", esc(q));
    if (!key) { for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(q)) { key = RULES[i][1]; break; } }
    var t = add("bot", '<span class="typing"><i></i><i></i><i></i></span>');
    setTimeout(function () {
      if (key === "emg") { t.innerHTML = esc("إذا كانت الحالة مهددة للحياة فاتصل فوراً بالهلال الأحمر السعودي 997 أو توجّه إلى أقرب قسم طوارئ."); return; }
      if (key === "price") { t.innerHTML = esc("أسعار الكشف لم تُنشر على صفحة عامة، وتختلف حسب القسم والتأمين. اتصل على " + TEL + " وسيفيدك الاستقبال.") + '<br><a class="act" href="tel:0114466011">اتصل بالمجمع</a>'; return; }
      var r = A[key];
      if (!r) { t.innerHTML = esc("سؤال جميل، لكن ليست لدي معلومة منشورة عنه. تقدر تتصل بالمجمع مباشرة على " + TEL + ".") + '<br><a class="act" href="tel:0114466011">اتصل بالمجمع</a>'; return; }
      var h = esc(r.a);
      if (r.link) h += '<br><a class="act" href="' + r.link + '" target="_blank" rel="noopener">افتح في خرائط Google</a>';
      if (r.book) h += '<br><button class="act" type="button" data-go="' + r.book + '">ابدأ الحجز</button>';
      t.innerHTML = h;
      var go = $("[data-go]", t);
      if (go) go.addEventListener("click", function () { openAI(false); presetBooking(null); goTo("#book"); });
    }, 650);
  }
  function add(who, html) { var d = document.createElement("div"); d.className = "msg " + who; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
  function bot(t) { add("bot", esc(t)); }
})();
