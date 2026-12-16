/* مجمع عيادات النموذجي الطبي (TMC) — demo by Mada Digital. No network calls: booking + assistant are scripted. */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasG = !!(window.gsap && window.ScrollTrigger);
  if (reduce || !hasG) root.classList.add("no-motion");

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var WA = "966566964005", TEL = "011 245 4444";
  var MAPS = "https://maps.google.com/?q=%D9%85%D8%AC%D9%85%D8%B9+%D8%B9%D9%8A%D8%A7%D8%AF%D8%A7%D8%AA+%D8%A7%D9%84%D9%86%D9%85%D9%88%D8%B0%D8%AC%D9%8A+%D8%A7%D9%84%D8%B7%D8%A8%D9%8A&ftid=0x3e2fab5c36d2a021:0x4e9e9857500c5902&hl=ar";

  /* ---------- departments (as listed in the clinic's Instagram bio) ---------- */
  var DEPTS = [
    { id: "er", t: "الطوارئ", tab: "الطوارئ 24 ساعة", ic: "i-er", img: "er", book: false,
      p: "يستقبل قسم الطوارئ الحالات ليلاً ونهاراً طوال أيام الأسبوع، دون موعد مسبق. ويعمل إلى جانبه المختبر داخل المجمع، وصيدلية على مدار الساعة في المبنى نفسه.",
      tags: ["24 ساعة، 7 أيام", "دون موعد", "مختبر وصيدلية في المبنى"] },
    { id: "internal", t: "الباطنية", tab: "الباطنية", ic: "i-steth", img: "consult",
      p: "كشف ومتابعة لأمراض البالغين الشائعة والمزمنة، مثل الضغط والسكر، مع طلب الفحوصات اللازمة من مختبر المجمع.",
      tags: ["كشف جديد", "متابعة الحالات المزمنة", "فحوصات المختبر"] },
    { id: "women", t: "النساء والولادة", tab: "النساء والولادة", ic: "i-women", img: "women",
      p: "عيادة لصحة المرأة ومتابعة الحمل، في غرف كشف تحفظ الخصوصية.",
      tags: ["صحة المرأة", "متابعة الحمل"] },
    { id: "peds", t: "الأطفال", tab: "الأطفال", ic: "i-child", img: "peds",
      p: "كشف ومتابعة لصحة الأطفال ونموّهم وللحالات الحادة الشائعة. وهي من أكثر العيادات التي يذكرها الأهالي في تقييماتهم على Google.",
      tags: ["كشف ومتابعة", "الحالات الحادة الشائعة"] },
    { id: "eye", t: "العيون", tab: "العيون", ic: "i-eye", img: "eye",
      p: "فحص النظر، وتشخيص أمراض العيون الشائعة ومتابعتها.",
      tags: ["فحص النظر", "أمراض العيون الشائعة"] },
    { id: "ent", t: "الأنف والأذن والحنجرة", tab: "الأنف والأذن والحنجرة", ic: "i-ear", img: "consult",
      p: "تشخيص ومتابعة مشكلات الأنف والأذن والحنجرة للكبار والصغار.",
      tags: ["للكبار والأطفال"] },
    { id: "ortho", t: "العظام", tab: "العظام", ic: "i-bone", img: "ortho",
      p: "تشخيص آلام العظام والمفاصل والإصابات ومتابعتها.",
      tags: ["آلام المفاصل", "الإصابات"] },
    { id: "uro", t: "المسالك البولية", tab: "المسالك البولية", ic: "i-kid", img: "consult",
      p: "تشخيص ومتابعة مشكلات المسالك البولية، مع فحوصات المختبر داخل المجمع.",
      tags: ["كشف ومتابعة", "فحوصات المختبر"] },
    { id: "dental", t: "الأسنان", tab: "الأسنان", ic: "i-tooth", img: "dental",
      p: "الكشف وتنظيف الأسنان والعلاجات العامة، بمواعيد مرنة لأن المجمع يعمل على مدار الساعة.",
      tags: ["كشف", "تنظيف الأسنان", "علاجات عامة"] },
    { id: "derm", t: "الجلدية والتجميل والليزر", tab: "الجلدية والتجميل والليزر", ic: "i-spark", img: "derm",
      p: "عيادة للأمراض الجلدية، وجلسات العناية بالبشرة والليزر في جناح TMC Beauty داخل المجمع.",
      tags: ["الأمراض الجلدية", "تنظيف البشرة", "الليزر", "TMC Beauty"] },
    { id: "lab", t: "المختبر", tab: "المختبر", ic: "i-lab", img: "lab",
      p: "سحب العينات والتحاليل المخبرية التي يطلبها أطباء العيادات والطوارئ، داخل المجمع نفسه.",
      tags: ["سحب العينات", "تحاليل مخبرية"] }
  ];
  function deptById(id) { for (var i = 0; i < DEPTS.length; i++) if (DEPTS[i].id === id) return DEPTS[i]; }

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

  /* ---------- departments explorer (tabs) ---------- */
  var tabs = $("#dxTabs"), panel = $("#dxPanel");
  DEPTS.forEach(function (d) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "dx-tab"; b.setAttribute("role", "tab"); b.id = "tab-" + d.id;
    b.setAttribute("aria-selected", "false"); b.setAttribute("aria-controls", "dxPanel"); b.dataset.id = d.id;
    b.innerHTML = '<svg><use href="#' + d.ic + '"/></svg>' + esc(d.tab);
    b.addEventListener("click", function () { showDept(d.id, true); });
    tabs.appendChild(b);
  });
  tabs.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    var all = $$(".dx-tab", tabs), i = all.indexOf(document.activeElement); if (i < 0) return;
    var n = all[(i + (e.key === "ArrowLeft" ? 1 : -1) + all.length) % all.length]; n.focus(); n.click(); e.preventDefault();
  });
  function showDept(id, anim) {
    var d = deptById(id) || DEPTS[0];
    $$(".dx-tab", tabs).forEach(function (b) {
      var on = b.dataset.id === d.id; b.setAttribute("aria-selected", on ? "true" : "false"); b.tabIndex = on ? 0 : -1;
      if (on && anim && tabs.scrollWidth > tabs.clientWidth) { var l = b.offsetLeft - (tabs.clientWidth - b.offsetWidth) / 2; tabs.scrollTo({ left: l, behavior: reduce ? "auto" : "smooth" }); }
    });
    panel.setAttribute("aria-labelledby", "tab-" + d.id);
    var cta = d.book === false
      ? '<a class="pill pill-dark" href="tel:+966112454444"><svg><use href="#i-tel"/></svg>اتصل بالطوارئ <span dir="ltr">' + TEL + "</span></a>"
      : '<button class="pill pill-dark" type="button" data-bookdept="' + d.id + '"><svg><use href="#i-wa"/></svg>احجز في ' + esc(d.t) + "</button>";
    panel.innerHTML =
      '<div class="dx-art"><img src="assets/img/gen/' + d.img + '.jpg?v=1" alt="' + esc(d.t) + ' (صورة توضيحية)" width="1200" height="896"><span class="art-note">صورة توضيحية</span></div>' +
      '<div class="dx-copy"><svg class="dx-ic"><use href="#' + d.ic + '"/></svg><h3>' + esc(d.t) + "</h3><p>" + esc(d.p) + "</p>" +
      '<ul class="dx-tags">' + d.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
      '<div class="ctas">' + cta + '<a class="pill pill-line" href="https://wa.me/' + WA + '" target="_blank" rel="noopener">اسأل على واتساب</a></div>' +
      '<p class="dx-src">تفاصيل الخدمات والأسعار والأطباء تُضاف من المجمع.</p></div>';
    var bb = $("[data-bookdept]", panel);
    if (bb) bb.addEventListener("click", function () { presetBooking(bb.dataset.bookdept); goTo("#book"); });
    if (anim) { panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap"); }
  }
  showDept("er", false);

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
      if (a.hasAttribute("data-dept")) showDept(a.getAttribute("data-dept"), true);
      if (a.hasAttribute("data-book")) presetBooking(a.getAttribute("data-book"));
      goTo(t);
    });
  });

  /* ---------- notice ---------- */
  var notice = $("#notice");
  if (window.innerWidth < 761) notice.classList.add("min");
  $("#noticeOk").addEventListener("click", function () { notice.classList.add("min"); });
  $("#noticeMini").addEventListener("click", function () { notice.classList.remove("min"); });

  /* ---------- motion ---------- */
  function fmt(v, dec, sep) { return sep ? Math.round(v).toLocaleString("en-US") : v.toFixed(dec); }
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

    $$(".count").forEach(function (el) {
      var to = parseFloat(el.getAttribute("data-to")), dec = +(el.getAttribute("data-dec") || 0), sep = el.hasAttribute("data-sep"), o = { v: 0 };
      el.textContent = fmt(0, dec, sep);
      gsap.to(o, { v: to, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%", once: true },
        onUpdate: function () { el.textContent = fmt(o.v, dec, sep); },
        onComplete: function () { el.textContent = fmt(to, dec, sep); } });
    });
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  }

  /* ---------- booking (demo, no network) ---------- */
  var BOOKABLE = DEPTS.filter(function (d) { return d.book !== false; });
  var SHORT = { internal: "بالغون، حالات مزمنة", women: "صحة المرأة والحمل", peds: "كشف ومتابعة", eye: "فحص النظر", ent: "كبار وأطفال", ortho: "مفاصل وإصابات", uro: "كشف ومتابعة", dental: "كشف وتنظيف", derm: "TMC Beauty", lab: "سحب عينة" };
  var st = { svc: null, visit: null, pay: null, doc: null, day: null, slot: null };
  var svcOpts = $("#svcOpts");
  BOOKABLE.forEach(function (s) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "opt"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false"); b.dataset.id = s.id;
    b.innerHTML = "<b>" + esc(s.t) + "</b><small>" + esc(SHORT[s.id] || "") + "</small>";
    b.addEventListener("click", function () { pickService(s.id); show(2); });
    svcOpts.appendChild(b);
  });
  function radios(container, items, key) {
    container.innerHTML = "";
    items.forEach(function (txt) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "opt"; b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", st[key] === txt ? "true" : "false");
      b.innerHTML = "<b>" + esc(txt) + "</b>";
      b.addEventListener("click", function () {
        st[key] = txt; $$('[role="radio"]', container).forEach(function (x) { x.setAttribute("aria-checked", x === b ? "true" : "false"); });
      });
      container.appendChild(b);
    });
  }
  function group(body, label, items, key) {
    var h = document.createElement("p"); h.className = "fld"; h.innerHTML = "<span>" + label + "</span>"; body.appendChild(h);
    var g = document.createElement("div"); g.className = "sub-opts"; g.setAttribute("role", "radiogroup"); g.setAttribute("aria-label", label); body.appendChild(g);
    st[key] = items[0]; radios(g, items, key);
  }
  function pickService(id) {
    st.svc = id;
    $$(".opt", svcOpts).forEach(function (b) { b.setAttribute("aria-checked", b.dataset.id === id ? "true" : "false"); });
    var d = deptById(id), body = $("#p2Body");
    $("#p2T").textContent = "تفاصيل موعد " + d.t;
    body.innerHTML = "";
    group(body, "نوع الزيارة", id === "lab" ? ["سحب عينة بطلب طبيب", "تحاليل بدون طلب طبيب"] : ["كشف جديد", "مراجعة / متابعة"], "visit");
    group(body, "طريقة الدفع", ["تأمين طبي", "دفع مباشر"], "pay");
    if (id !== "lab") group(body, "الطبيب", ["أول طبيب متاح", "طبيب محدد (يُختار من قائمة أطباء القسم)"], "doc");
    else st.doc = null;
    var inf = document.createElement("p"); inf.className = "info";
    inf.textContent = "عند اختيار التأمين، يتحقق الاستقبال من تغطية بطاقتك قبل الموعد، ويصلك الرد على الواتساب." + (id === "lab" ? " بعض التحاليل تحتاج صياماً، وسيتم تنبيهك مسبقاً." : "");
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
    if (!id || !deptById(id) || deptById(id).book === false) { show(1); return; }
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
  var SLOTS = ["9:00 ص", "10:30 ص", "12:00 م", "4:00 م", "5:30 م", "7:00 م", "8:30 م", "10:00 م"];
  function buildDays() {
    var box = $("#days"); box.innerHTML = "";
    var base = new Date(); base.setHours(12, 0, 0, 0);
    for (var i = 0; i < 7; i++) {
      (function (i) {
        var dt = new Date(base.getTime() + i * 864e5);
        var b = document.createElement("button");
        b.type = "button"; b.className = "day"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false");
        var lbl = i === 0 ? "اليوم" : i === 1 ? "غداً" : fmtDay.format(dt);
        b.innerHTML = "<small>" + lbl + "</small><b>" + fmtDate.format(dt) + "</b>";
        b.addEventListener("click", function () {
          $$(".day", box).forEach(function (x) { x.setAttribute("aria-checked", x === b ? "true" : "false"); });
          st.day = lbl + "، " + fmtDate.format(dt); st.slot = null; buildSlots(i + 1);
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
    if (name.length < 2) { err.textContent = "اكتب اسم المراجع أو اسمك."; return; }
    if (!/^05\d{8}$/.test(phone)) { err.textContent = "اكتب رقم جوال سعودي يبدأ بـ 05 من 10 أرقام."; return; }
    err.textContent = "";
    var d = deptById(st.svc) || BOOKABLE[0];
    var det = [st.visit, st.pay, st.doc].filter(Boolean).join(" · ");
    var rows = [["القسم", d.t], ["التفاصيل", det], ["الموعد", st.day + " · " + st.slot], ["رقم الحجز", "TMC-" + (1000 + Math.floor(Math.random() * 9000))]];
    $("#sum").innerHTML = rows.map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("");
    $("#waMsg").innerHTML = $("#fWa").checked
      ? esc("مرحباً " + name + "،\nنذكّرك بموعدك في عيادة " + d.t + " " + st.day + " الساعة " + st.slot + ".\n" + (st.pay === "تأمين طبي" ? "يرجى إحضار بطاقة التأمين والهوية.\n" : "") + "للتأكيد أو التعديل اختر من الأزرار أدناه.\n— مجمع عيادات النموذجي الطبي") + "<time>قبل الموعد بـ 24 ساعة</time>"
      : esc("لم تطلب تذكيراً. يمكن تفعيله من إعدادات المنصة لكل مراجع.");
    var text = "السلام عليكم، أرغب في حجز موعد: " + d.t + " (" + det + ") يوم " + st.day + " الساعة " + st.slot + ". الاسم: " + name;
    $("#waReal").href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
    show(5);
  });
  $("#bkAgain").addEventListener("click", function () {
    st = { svc: null, visit: null, pay: null, doc: null, day: null, slot: null };
    $("#bkForm").reset(); $("#days").innerHTML = ""; $$(".opt", svcOpts).forEach(function (b) { b.setAttribute("aria-checked", "false"); }); show(1);
  });

  /* ---------- assistant (scripted, answers only from published facts) ---------- */
  var A = {
    hours: { q: "ساعات العمل", a: "المجمع يعمل على مدار 24 ساعة طوال أيام الأسبوع، وقسم الطوارئ يستقبل الحالات دون موعد. أوقات بعض العيادات التخصصية قد تختلف، فيُفضّل الحجز المسبق." },
    depts: { q: "الأقسام", a: "أقسام المجمع:\n• الطوارئ (24 ساعة)\n• الباطنية • النساء والولادة • الأطفال\n• العيون • الأنف والأذن والحنجرة • العظام\n• المسالك البولية • الأسنان\n• الجلدية والتجميل والليزر (TMC Beauty)\n• المختبر" },
    insurance: { q: "هل تقبلون التأمين؟", a: "يتعامل المجمع مع شركات تأمين طبي. ولأن الشبكات تتغير، أرسل صورة بطاقتك على الواتساب ليتأكد الاستقبال من التغطية قبل زيارتك.", wa: true },
    address: { q: "الموقع", a: "حي الندوة، شرق الرياض (RV5W+3VH، الرمز البريدي 14813).\nالهاتف 011 245 4444، وواتساب 056 696 4005.", link: MAPS },
    pharmacy: { q: "صيدلية؟", a: "نعم، تعمل في المبنى نفسه صيدلية على مدار 24 ساعة." },
    emg: { q: "طوارئ", a: "قسم الطوارئ في المجمع يعمل 24 ساعة ويستقبلك دون موعد. اتصل على 011 245 4444.\nإذا كانت الحالة مهددة للحياة فاتصل فوراً بالهلال الأحمر السعودي 997." },
    derm: { q: "الجلدية والليزر", a: "قسم الجلدية والتجميل والليزر يعمل في جناح TMC Beauty داخل المجمع، ويشمل جلسات العناية بالبشرة والليزر. الأسعار والعروض تُؤكَّد من المجمع.", book: "derm" },
    peds: { q: "الأطفال", a: "عيادات الأطفال من أكثر ما يذكره المراجعون في تقييماتهم. تقدر تحجز كشفاً جديداً أو مراجعة.", book: "peds" },
    pay: { q: "طرق الدفع", a: "بطاقات السحب الآلي، والبطاقات الائتمانية، والدفع بالجوال عبر NFC، حسب بيانات المجمع على خرائط Google." },
    book: { q: "احجز موعد", a: "أكيد. اختر القسم والموعد، وسأجهّز لك الحجز.", book: "go" }
  };
  var CHIPS = ["hours", "depts", "insurance", "address", "pharmacy", "book"];
  var RULES = [
    [/طوارئ|طارئ|اسعاف|إسعاف|حادث|نزيف|ضيق تنفس/, "emg"], [/تأمين|تامين|بطاقة|شركة/, "insurance"], [/صيدلي|دواء|علاج من الصيدلية/, "pharmacy"],
    [/ليزر|بشرة|جلدية|تجميل|بيوتي|beauty/i, "derm"], [/طفل|أطفال|اطفال|ولدي|بنتي/, "peds"], [/دفع|مدى|فيزا|بطاقات|كاش/, "pay"],
    [/ساع|دوام|متى|مفتوح|تفتح|تقفل|يغلق|24/, "hours"], [/عنوان|موقع|وين|فين|مكان|خريطة|خرائط|رقم|جوال|اتصال|واتس/, "address"],
    [/قسم|أقسام|اقسام|تخصص|عيون|عظام|أسنان|اسنان|نساء|باطن|مسالك|أنف|انف|مختبر|تحليل/, "depts"], [/حجز|احجز|موعد/, "book"]
  ];
  var fab = $("#aiFab"), aiPanel = $("#ai"), log = $("#aiLog"), chips = $("#aiChips"), started = false;
  function openAI(o) {
    aiPanel.hidden = !o; fab.hidden = o; fab.setAttribute("aria-expanded", o);
    if (o && !started) { started = true; bot("أهلاً بك في مجمع عيادات النموذجي الطبي. أنا مساعد آلي أجيب من معلومات المجمع المنشورة: ساعات العمل، والأقسام، والتأمين، والموقع، وأقدر أبدأ لك حجزاً."); }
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
      var r = A[key];
      if (!r) { t.innerHTML = esc("سؤال جميل، لكن ليست لدي معلومة منشورة عنه. تقدر تتواصل مع المجمع مباشرة على 011 245 4444 أو واتساب 056 696 4005.") + '<br><a class="act" href="https://wa.me/' + WA + '" target="_blank" rel="noopener">راسلهم على واتساب</a>'; log.scrollTop = log.scrollHeight; return; }
      var h = esc(r.a);
      if (r.link) h += '<br><a class="act" href="' + r.link + '" target="_blank" rel="noopener">افتح في خرائط Google</a>';
      if (r.wa) h += '<br><a class="act" href="https://wa.me/' + WA + '" target="_blank" rel="noopener">أرسل بطاقتك على واتساب</a>';
      if (r.book) h += '<br><button class="act" type="button" data-go="' + r.book + '">' + (r.book === "go" ? "ابدأ الحجز" : "احجز في هذا القسم") + "</button>";
      t.innerHTML = h; log.scrollTop = log.scrollHeight;
      var go = $("[data-go]", t);
      if (go) go.addEventListener("click", function () { openAI(false); presetBooking(r.book === "go" ? null : r.book); goTo("#book"); });
    }, 650);
  }
  function add(who, html) { var d = document.createElement("div"); d.className = "msg " + who; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
  function bot(t) { add("bot", esc(t)); }
})();
