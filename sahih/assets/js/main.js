/* Sahih Medical — demo by Mada Digital. No network calls: booking + assistant are scripted. */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasG = !!(window.gsap && window.ScrollTrigger);
  if (reduce || !hasG) root.classList.add("no-motion");

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- smooth scroll ---------- */
  var lenis = null;
  if (hasG) gsap.registerPlugin(ScrollTrigger);
  if (hasG && window.MotionPathPlugin) gsap.registerPlugin(MotionPathPlugin);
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
      if (a.hasAttribute("data-book")) presetBooking(a.getAttribute("data-book"), a.getAttribute("data-doc"));
      goTo(t);
    });
  });

  /* ---------- notice ---------- */
  var notice = $("#notice");
  if (window.innerWidth < 761) notice.classList.add("min");
  $("#noticeOk").addEventListener("click", function () { notice.classList.add("min"); });
  $("#noticeMini").addEventListener("click", function () { notice.classList.remove("min"); });

  /* ---------- lazy videos (generated loops): load near viewport, play only while visible ---------- */
  var vids = $$(".lazy-vid");
  if ("IntersectionObserver" in window) {
    var vio = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) {
          if (!v.dataset.ready) { $$("source[data-src]", v).forEach(function (s) { s.src = s.dataset.src; }); v.load(); v.dataset.ready = "1"; }
          if (!reduce) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        } else if (!v.paused) v.pause();
      });
    }, { rootMargin: "200px 0px" });
    vids.forEach(function (v) { vio.observe(v); });
  }

  /* ---------- route illustration (journey panel) ---------- */
  function routeFinal() {
    var dr = $(".door"); if (dr) { dr.setAttribute("x", "82"); dr.setAttribute("width", "6"); }
    var wg = $(".win-glow"); if (wg) wg.setAttribute("opacity", "1");
    var ht = $(".heart"); if (ht) ht.setAttribute("opacity", "1");
    var r = $("#route"), van = $("#van");
    if (r && van) { var pt = r.getPointAtLength(r.getTotalLength()); van.setAttribute("transform", "translate(" + pt.x + " " + pt.y + ")"); }
  }

  /* ---------- motion ---------- */
  if (hasG && !reduce) {
    var tl = gsap.timeline({ delay: 0.1 });
    tl.from(".hm-art img", { scale: 1.08, duration: 2.2, ease: "power2.out" }, 0)
      .from(".hm-t .ln > span", { yPercent: 110, duration: 1, ease: "power3.out", stagger: 0.12 }, 0.2)
      .from(".hm-eye, .hm-ctas", { y: 16, opacity: 0, duration: 0.8, ease: "power2.out", stagger: 0.08 }, 0.5)
      .from(".strip", { x: -24, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.08, clearProps: "transform,opacity" }, 0.35);

    gsap.to(".hm-art img", { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".hero-main", start: "top top", end: "bottom top", scrub: true } });

    $$("[data-rv]").forEach(function (el) {
      gsap.to(el, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true } });
    });

    var route = $("#route");
    if (route) {
      var len = route.getTotalLength();
      gsap.set(route, { strokeDasharray: len, strokeDashoffset: len });
      gsap.set("#van", { opacity: 0 });
      var art = gsap.timeline({ paused: true });
      art.from(".j-art .pin", { scale: 0, transformOrigin: "center", duration: 0.6, ease: "back.out(2)" })
        .to(route, { strokeDashoffset: 0, duration: 2.4, ease: "power1.inOut" }, "+=0.1");
      if (window.MotionPathPlugin) {
        art.to("#van", { opacity: 1, duration: 0.3 }, "<")
           .to("#van", { duration: 2.4, ease: "power1.inOut", motionPath: { path: route, align: route, alignOrigin: [0.5, 0.5], autoRotate: false } }, "<");
      }
      art.to(".door", { attr: { x: 82, width: 6 }, duration: 0.7, ease: "power2.inOut" }, "-=0.1")
        .to(".win-glow", { opacity: 1, duration: 0.6 }, "<")
        .to(".heart", { opacity: 1, y: -6, duration: 0.6, ease: "back.out(3)" }, "<0.2");
      ScrollTrigger.create({ trigger: ".j-art", start: "top 75%", once: true, onEnter: function () { art.play(); } });
    }

    $$(".count").forEach(function (el) {
      var to = parseFloat(el.getAttribute("data-to")), dec = +(el.getAttribute("data-dec") || 0), o = { v: 0 };
      gsap.to(o, { v: to, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%", once: true },
        onUpdate: function () { el.textContent = o.v.toFixed(dec); } });
    });
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  } else {
    routeFinal();
  }

  /* ---------- booking (demo, no network) ---------- */
  var SERVICES = [
    { id: "nurse", t: "تمريض منزلي", d: "حقن، جروح، قسطرة، أكسجين", p: "من 250 ريال" },
    { id: "physio", t: "علاج طبيعي منزلي", d: "جلسة 45–60 دقيقة", p: "" },
    { id: "doctor", t: "زيارة طبيب للمنزل", d: "فحص وتشخيص ووصفة", p: "تبدأ من 300 ريال" },
    { id: "lab", t: "تحاليل منزلية", d: "النتائج على الواتساب", p: "بدون رسوم إضافية داخل الرياض" },
    { id: "elder", t: "رعاية كبار السن", d: "مرافقة ورعاية يومية", p: "" },
    { id: "amb", t: "نقل إسعافي", d: "داخل الرياض، غير طارئ", p: "من 400 ريال" }
  ];
  var DETAILS = {
    nurse: { title: "نوع الزيارة التمريضية", opts: ["زيارة تمريضية محددة (1–2 ساعة)", "ممرضة باليوم (12 ساعة)", "تمريض شامل (24 ساعة بنظام مناوبات)"],
      extra: ["بدون تفضيل", "ممرضة (تمريض نسائي)"], extraT: "تفضيل الكادر",
      info: "أسعار منشورة: حقنة وريدية أو عضل 250 ريال، جلسة أكسجين أو العناية بالجروح أو تركيب القسطرة البولية 300 ريال." },
    physio: { title: "اختر الأخصائي", opts: ["د. سارة خالد · التأهيل العصبي والآلام المزمنة", "د. زهراء الصيادي · العظام والمفاصل والعلاج النسائي", "أول أخصائي متاح"],
      extra: ["تأهيل بعد جلطة", "بعد عملية أو كسر", "آلام الظهر والرقبة", "كبار السن", "تصريف ليمفاوي", "أخرى"], extraT: "سبب الجلسة",
      info: "الأخصائي يجلب الأدوات معه. يُفضّل توفير مساحة هادئة وملابس مريحة." },
    doctor: { title: "الزيارة", opts: ["زيارة طبيب باطنة / طبيب عام"], extra: ["متابعة ضغط أو سكر", "حرارة أو أعراض حادة بسيطة", "بعد عملية", "أخرى"], extraT: "سبب الزيارة",
      info: "تبدأ الزيارة من 300 ريال. يمكنك إرسال التقرير الطبي عبر الواتساب للمراجعة قبل وصول الطبيب." },
    lab: { title: "التحاليل", opts: ["تحاليل دم عامة (CBC وغيرها)", "فيتامينات وغدة درقية", "وظائف الكبد والكلى والدهون", "أخرى / حسب وصفة الطبيب"],
      info: "معظم النتائج خلال 24 ساعة على الواتساب. بعض التحاليل تتطلب صياماً من 8 إلى 12 ساعة وسيتم تنبيهك." },
    elder: { title: "نوع الرعاية", opts: ["رعاية شخصية ومرافقة", "تمريض متخصص", "زيارات طبية"], info: "تتفاوت التكلفة حسب نوع الخدمة ومدتها وحالة كبير السن." },
    amb: { title: "نوع النقل", opts: ["اتجاه واحد داخل الرياض · 400 ريال", "ذهاب وعودة · 700 ريال"], extra: ["على كرسي متحرك", "على نقالة", "يستطيع المشي"], extraT: "حالة الحركة",
      info: "يتطلب النقل تقريراً طبياً، أو يُحدَّد حسب قرار الطبيب المختص لدى صحيح. الانتظار 200 ريال لكل ساعة. للحالات المهددة للحياة اتصل بـ 997." }
  };
  var st = { svc: null, opt: null, extra: null, day: null, slot: null };
  var svcOpts = $("#svcOpts");
  SERVICES.forEach(function (s) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "opt"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false"); b.dataset.id = s.id;
    b.innerHTML = "<b>" + s.t + "</b><small>" + s.d + "</small>" + (s.p ? '<span class="pr">' + s.p + "</span>" : "");
    b.addEventListener("click", function () { pickService(s.id); show(2); });
    svcOpts.appendChild(b);
  });
  function svcById(id) { for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].id === id) return SERVICES[i]; }
  function radios(container, items, key, cls) {
    container.innerHTML = "";
    items.forEach(function (txt, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = cls || "opt"; b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", st[key] === txt ? "true" : "false");
      b.innerHTML = "<b>" + txt + "</b>";
      b.addEventListener("click", function () {
        st[key] = txt; $$('[role="radio"]', container).forEach(function (x) { x.setAttribute("aria-checked", x === b ? "true" : "false"); });
      });
      container.appendChild(b);
    });
  }
  function pickService(id, doc) {
    st.svc = id; st.opt = null; st.extra = null;
    $$(".opt", svcOpts).forEach(function (b) { b.setAttribute("aria-checked", b.dataset.id === id ? "true" : "false"); });
    var d = DETAILS[id], body = $("#p2Body");
    $("#p2T").textContent = d.title;
    body.innerHTML = "";
    var g1 = document.createElement("div"); g1.className = "sub-opts"; g1.setAttribute("role", "radiogroup"); body.appendChild(g1);
    if (doc === "sara") st.opt = d.opts[0];
    if (doc === "zahraa") st.opt = d.opts[1];
    if (!st.opt) st.opt = id === "physio" ? d.opts[2] : d.opts[0];
    radios(g1, d.opts, "opt");
    if (d.extra) {
      var h = document.createElement("p"); h.className = "fld"; h.innerHTML = "<span>" + d.extraT + "</span>"; body.appendChild(h);
      var g2 = document.createElement("div"); g2.className = "sub-opts"; g2.setAttribute("role", "radiogroup"); body.appendChild(g2);
      st.extra = d.extra[0]; radios(g2, d.extra, "extra");
    }
    var inf = document.createElement("p"); inf.className = "info"; inf.textContent = d.info; body.appendChild(inf);
  }
  function show(n) {
    $$(".bk-pane").forEach(function (p) { p.classList.toggle("on", +p.dataset.p === n); });
    $$(".bk-steps li").forEach(function (l) { l.classList.toggle("on", +l.dataset.s <= n); });
    st.step = n;
    if (n === 3 && !st.day) buildDays();
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  function presetBooking(id, doc) {
    if (!id || !DETAILS[id]) { show(1); return; }
    pickService(id, doc); show(2);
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
  var SLOTS = ["9:00 ص", "10:30 ص", "12:00 م", "1:30 م", "4:00 م", "5:30 م", "7:00 م", "8:30 م"];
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
          st.day = (i === 1 ? "غداً، " : fmtDay.format(dt) + "، ") + fmtDate.format(dt); st.slot = null; buildSlots(i);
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
    var name = $("#fName").value.trim(), phone = $("#fPhone").value.replace(/\D/g, "");
    var err = $("#fErr");
    if (name.length < 2) { err.textContent = "اكتب اسم المريض أو اسمك."; return; }
    if (!/^05\d{8}$/.test(phone)) { err.textContent = "اكتب رقم جوال سعودي يبدأ بـ 05 من 10 أرقام."; return; }
    err.textContent = "";
    var s = svcById(st.svc) || SERVICES[0], dist = $("#district").value || "داخل الرياض";
    var rows = [["الخدمة", s.t], ["التفاصيل", st.opt + (st.extra ? " · " + st.extra : "")], ["الموعد", st.day + " · " + st.slot], ["الحي", dist], ["رقم الحجز", "SH-" + (1000 + Math.floor(Math.random() * 9000))]];
    $("#sum").innerHTML = rows.map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("");
    var first = name;
    var wa = $("#fWa").checked;
    $("#waMsg").innerHTML = wa
      ? esc("مرحباً " + first + "،\nنذكّرك بموعد " + s.t + " " + st.day + " الساعة " + st.slot + ".\nسيصلك المختص في حي " + dist + ".\nللتأكيد أو التعديل اختر من الأزرار أدناه.\n— صحيح الطبية") + "<time>قبل الموعد بـ 24 ساعة</time>"
      : esc("لم تطلب تذكيراً. يمكن تفعيله من إعدادات المنصة لكل مريض.");
    var text = "السلام عليكم، أرغب في حجز: " + s.t + " (" + st.opt + ") يوم " + st.day + " الساعة " + st.slot + "، الحي: " + dist + ". الاسم: " + name;
    $("#waReal").href = "https://wa.me/966507150222?text=" + encodeURIComponent(text);
    show(5);
  });
  $("#bkAgain").addEventListener("click", function () {
    st = { svc: null, opt: null, extra: null, day: null, slot: null };
    $("#bkForm").reset(); $("#days").innerHTML = ""; $$(".opt", svcOpts).forEach(function (b) { b.setAttribute("aria-checked", "false"); }); show(1);
  });
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- assistant (scripted, answers only from published facts) ---------- */
  var MAPS = "https://maps.google.com/?q=Sahih+Medical&ftid=0x3e2efffb500ec48b:0xe32474e34bb49a20&hl=ar";
  var A = {
    prices: { q: "الأسعار", a: "الأسعار المنشورة في موقع صحيح:\n• النقل الإسعافي داخل الرياض: اتجاه واحد 400 ريال، ذهاب وعودة 700 ريال، والانتظار 200 ريال لكل ساعة.\n• التمريض: حقنة وريدية أو عضل 250 ريال، جلسة أكسجين أو العناية بالجروح أو تركيب القسطرة 300 ريال.\n• زيارة الطبيب للمنزل تبدأ من 300 ريال.\nأسعار العلاج الطبيعي والتحاليل حسب الحالة ونوع التحليل.", book: "nurse" },
    amb: { q: "النقل الإسعافي", a: "صحيح تقدّم النقل الإسعافي غير الطارئ داخل الرياض: من المنزل للمستشفى وبالعكس وبين المستشفيات.\nالأسعار: 400 ريال اتجاه واحد، 700 ذهاب وعودة، و200 لكل ساعة انتظار. يتطلب تقريراً طبياً أو قرار الطبيب المختص لديهم.\nللحالات المهددة للحياة اتصل بالهلال الأحمر 997.", book: "amb" },
    hours: { q: "ساعات العمل", a: "المقر في العليا مفتوح حتى 10 مساءً حسب خرائط Google، والفريق الطبي وخدمات النقل الإسعافي على مدار الساعة. يُفضَّل الحجز المسبق للحالات غير الطارئة." },
    address: { q: "العنوان", a: "2537 شارع وادي الأوسط، العليا، الرياض 12214 (PM4G+2W).\nالرقم الموحد 920014373، والجوال وواتساب 050 715 0222.", link: MAPS },
    services: { q: "الخدمات", a: "• التمريض المنزلي (زيارة، أو 12 ساعة، أو 24 ساعة)\n• العلاج الطبيعي المنزلي: بعد الجلطات، بعد العمليات والكسور، كبار السن، الظهر والرقبة، التصريف الليمفاوي، الأطفال\n• زيارة طبيب للمنزل\n• تحاليل منزلية\n• رعاية كبار السن\n• النقل الإسعافي، وخدمات الشركات والفعاليات" },
    licence: { q: "هل الكادر مرخص؟", a: "نعم. الأخصائيون والممرضون مرخصون من الهيئة السعودية للتخصصات الصحية، والنقل الإسعافي بترخيص رسمي من وزارة الصحة، حسب ما تنشره صحيح في موقعها." },
    female: { q: "كادر نسائي؟", a: "نعم، تتوفر أخصائيات علاج طبيعي معتمدات، ويمكن طلب تمريض نسائي بخصوصية كاملة.", book: "physio" },
    lab: { q: "التحاليل", a: "يصلك مختص مرخّص لسحب العينة من البيت، وتُسلَّم لمختبر معتمد. معظم النتائج خلال 24 ساعة على الواتساب، والمزارع خلال يومين. لا رسوم إضافية داخل الرياض.", book: "lab" },
    physio: { q: "العلاج الطبيعي", a: "جلسات في بيتك مدتها 45 إلى 60 دقيقة، مع أخصائيين مرخصين وأجهزة محمولة. من الفريق: د. سارة خالد (التأهيل العصبي والآلام المزمنة) ود. زهراء الصيادي (العظام والمفاصل والعلاج النسائي).", book: "physio" },
    book: { q: "احجز موعد", a: "أكيد. اختر الخدمة والمختص والموعد، وسأجهّز لك الحجز.", book: "go" }
  };
  var CHIPS = ["prices", "hours", "address", "services", "licence", "female", "book"];
  var RULES = [
    [/إسعاف|اسعاف|نقل|نقالة|مستشفى/, "amb"], [/سعر|أسعار|اسعار|(?:^|\s)كم(?:\s|؟|$)|تكلف|ريال|بكم/, "prices"], [/تحليل|تحاليل|مختبر|عينة|نتائج/, "lab"],
    [/علاج طبيعي|طبيعي|جلسة|تأهيل|تاهيل|جلطة|ظهر|ركبة/, "physio"], [/ساع|دوام|متى|مفتوح|تفتح|تقفل|يغلق/, "hours"],
    [/عنوان|موقع|وين|فين|مكان|خريطة|خرائط|رقم|جوال|اتصال|واتس/, "address"], [/ترخيص|مرخص|معتمد|هيئة/, "licence"],
    [/نسائي|نساء|ممرضة|أخصائية|اخصائية|سيدات/, "female"], [/حجز|احجز|موعد|زيارة/, "book"], [/خدم|تقدمون/, "services"],
    [/طوارئ|طارئ|حادث|نزيف|قلب/, "emg"]
  ];
  var fab = $("#aiFab"), panel = $("#ai"), log = $("#aiLog"), chips = $("#aiChips"), started = false;
  function openAI(o) {
    panel.hidden = !o; fab.hidden = o; fab.setAttribute("aria-expanded", o);
    if (o && !started) { started = true; bot("أهلاً بك في صحيح الطبية. أنا مساعد آلي أجيب من المعلومات المنشورة عن صحيح: الأسعار، والمواعيد، والعنوان، والخدمات، وأقدر أبدأ لك حجزاً."); }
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
      if (key === "emg") { t.innerHTML = esc("إذا كانت الحالة مهددة للحياة فاتصل فوراً بالهلال الأحمر السعودي 997. صحيح تقدّم النقل الإسعافي غير الطارئ والرعاية المنزلية."); return; }
      var r = A[key];
      if (!r) { t.innerHTML = esc("سؤال جميل، لكن ليست لدي معلومة منشورة عنه. تقدر تتواصل مع فريق صحيح مباشرة على 920014373 أو واتساب 050 715 0222.") + '<br><a class="act" href="https://wa.me/966507150222" target="_blank" rel="noopener">راسلهم على واتساب</a>'; return; }
      var h = esc(r.a);
      if (r.link) h += '<br><a class="act" href="' + r.link + '" target="_blank" rel="noopener">افتح في خرائط Google</a>';
      if (r.book) h += '<br><button class="act" type="button" data-go="' + r.book + '">' + (r.book === "go" ? "ابدأ الحجز" : "احجز هذه الخدمة") + "</button>";
      t.innerHTML = h;
      var go = $("[data-go]", t);
      if (go) go.addEventListener("click", function () { openAI(false); presetBooking(r.book === "go" ? null : r.book); goTo("#book"); });
    }, 650);
  }
  function add(who, html) { var d = document.createElement("div"); d.className = "msg " + who; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
  function bot(t) { add("bot", esc(t)); }
})();
