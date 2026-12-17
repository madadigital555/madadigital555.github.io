/* برو | Pro — home spa demo by Mada Digital, in the Spectrum design language.
   No network calls: membership checkout, coupon, booking and assistant are scripted.
   WhatsApp links only open a prefilled chat; nothing is sent from this page. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const hasG = !!(window.gsap && window.ScrollTrigger);
  const motion = hasG && !reduce;
  const RTL = true;

  const WA = "966538666108", TEL = "⁦053 866 6103⁩", WATXT = "⁦053 866 6108⁩";
  const MAPS = "https://maps.app.goo.gl/pm4Qve6npk4HJJyC9";
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const waLink = text => "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
  const LOC = "ar-SA-u-nu-latn-ca-gregory";
  const fmt = (d, o) => { try { return new Intl.DateTimeFormat(LOC, o).format(d); } catch (e) { return d.toDateString(); } };
  const addDays = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; };

  /* ---------- data (illustrative — to be confirmed by Pro) ---------- */
  const SERVICES = [
    { id: "relax", en: "Relaxation", t: "مساج الاسترخاء", s: "ضغط خفيف ومتوسط", d: "ضغط خفيف ومتوسط بإيقاع هادئ، لنهاية يوم طويل.", img: "oils" },
    { id: "deep", en: "Deep tissue", t: "مساج الأنسجة العميقة", s: "ضغط أعمق", d: "ضغط أعمق يركّز على مناطق الشد في العضلات.", img: "stones" },
    { id: "neck", en: "Back & neck", t: "مساج الظهر والرقبة", s: "جلسة مركّزة", d: "جلسة مركّزة لمن يقضي ساعاته أمام الشاشة أو خلف المقود.", img: "neck" },
    { id: "hammam", en: "Moroccan bath", t: "الحمام المغربي", s: "تقشير وترطيب", d: "صابون أسود وتقشير وترطيب — بتجهيز يناسب البيت.", img: "hammam" },
    { id: "stone", en: "Hot stones", t: "مساج الأحجار الدافئة", s: "أحجار دافئة", d: "أحجار دافئة تساعد العضلات على الارتخاء.", img: "wide-linen" },
    { id: "aroma", en: "Aromatherapy", t: "مساج بالزيوت العطرية", s: "زيوت تختارها", d: "زيوت عطرية تختارها حسب مزاجك: لافندر، أوكالبتوس، وغيرها.", img: "aroma" },
  ];
  const PLANS = { calm: { t: "هدوء", n: 2, ses: "جلستان" }, balance: { t: "توازن", n: 4, ses: "4 جلسات" }, home: { t: "بيت", n: 6, ses: "6 جلسات" } };
  const TYPES = [
    { id: "single", t: "جلسة مفردة", s: "السعر يحدده المركز" },
    { id: "calm", t: "من باقة هدوء", s: "جلستان شهرياً · مثال" },
    { id: "balance", t: "من باقة توازن", s: "4 جلسات شهرياً · مثال" },
    { id: "home", t: "من باقة بيت", s: "6 جلسات للمنزل · مثال" },
  ];
  const AREAS = ["العليا", "الملقا", "النرجس", "الياسمين", "حطين", "الصحافة", "العقيق", "الربيع", "الورود", "السليمانية", "المروج", "الغدير", "قرطبة", "الروضة", "الملز", "الحمراء", "النخيل", "الرحمانية", "الوادي", "الندى", "حي آخر"];
  const SLOTS = ["10:00 ص", "11:30 ص", "1:00 م", "2:30 م", "4:00 م", "5:30 م", "7:00 م", "8:30 م"];
  const TICK = ["Home spa", "Massage", "Riyadh", "Monthly membership", "Auto-renew", "Book on WhatsApp"];
  const STRIP = ["mada", "Apple Pay", "Visa", "Mastercard", "Coupons", "Auto-renew", "Invoices", "Reminders"];
  const st = { svc: null, type: null, area: null, day: null, slot: null, plan: "balance", term: "m", auto: true, coupon: null, booked: false };
  const svcT = id => (SERVICES.find(s => s.id === id) || {}).t || "";
  const typeT = id => (TYPES.find(s => s.id === id) || {}).t || "";

  /* ---------- render ---------- */
  $("#tkRow").innerHTML = Array(4).fill(TICK.map(t => `<span>${t}<i></i></span>`).join("")).join("");
  const pt = $("#ptRow");
  pt.innerHTML = Array(4).fill(STRIP.map(t => `<span>${t}<i></i></span>`).join("")).join("");

  const clList = $("#clList"), clBg = $("#clBg");
  clList.innerHTML = SERVICES.map((s, i) =>
    `<li class="cl-item${i === 0 ? " on" : ""}"><button type="button" data-pick="${s.id}" aria-label="احجز ${esc(s.t)}"><span class="n" dir="ltr">${String(i + 1).padStart(2, "0")}</span><span class="t"><span dir="ltr">${s.en}</span><span class="ar">${s.t}</span></span><span class="d">${s.d}<u>احجز هذه الجلسة ←</u></span></button></li>`).join("");
  clBg.innerHTML = SERVICES.map((s, i) => `<img src="assets/img/${s.img}.webp" alt="" ${i ? 'loading="lazy"' : ""} class="${i === 0 ? "on" : ""}">`).join("");
  const setClass = i => { $$(".cl-item", clList).forEach((li, k) => li.classList.toggle("on", k === i)); $$("img", clBg).forEach((im, k) => im.classList.toggle("on", k === i)); };
  $$(".cl-item", clList).forEach((li, i) => { li.addEventListener("pointerenter", () => setClass(i)); li.addEventListener("focusin", () => setClass(i)); });

  /* pillars: hover / tap opens a panel (from Spectrum) */
  const pls = $$(".pl");
  const openPl = p => pls.forEach(x => x.classList.toggle("on", x === p));
  openPl(pls[0]);
  pls.forEach(p => p.addEventListener("click", () => openPl(p)));
  const plRow = $(".pl-row");
  const pickPl = cx => {
    const r = plRow.getBoundingClientRect(), cs = getComputedStyle(plRow);
    const pl = parseFloat(cs.paddingLeft), pr = parseFloat(cs.paddingRight), gap = parseFloat(cs.columnGap) || 0;
    const inner = r.width - pl - pr, n = pls.length, cur = pls.findIndex(p => p.classList.contains("on"));
    const w = pls.map((_, i) => (i === cur ? 2.1 : 1)), sum = w.reduce((a, b) => a + b, 0), avail = inner - gap * (n - 1);
    let x = cx - r.left - pl; if (cs.direction === "rtl") x = inner - x;
    for (let i = 0, acc = 0; i < n; i++) { acc += (w[i] / sum) * avail; if (x < acc + gap / 2) return i; acc += gap; }
    return n - 1;
  };
  plRow.addEventListener("pointermove", e => {
    if (!fine || e.pointerType === "touch" || getComputedStyle(plRow).flexDirection === "column") return;
    const p = pls[pickPl(e.clientX)];
    if (p && !p.classList.contains("on")) openPl(p);
  });

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (hasG) gsap.registerPlugin(ScrollTrigger);
  if (motion && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const goTo = (sel, off) => {
    const el = typeof sel === "string" ? $(sel) : sel;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: off == null ? -70 : off });
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  /* ---------- toast ---------- */
  const toastEl = $("#toast"); let toastT;
  const toast = msg => { toastEl.textContent = msg; toastEl.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("show"), 3200); };

  /* ---------- nav ---------- */
  const nav = $("#nav"), navLinks = $("#navLinks"), menuBtn = $("#menuBtn"), fab = $("#aiFab"), panel = $("#ai");
  const closeNav = () => { menuBtn.setAttribute("aria-expanded", "false"); navLinks.classList.remove("open"); };
  menuBtn.addEventListener("click", () => { const o = menuBtn.getAttribute("aria-expanded") !== "true"; menuBtn.setAttribute("aria-expanded", o); navLinks.classList.toggle("open", o); });
  const onScroll = () => {
    nav.classList.toggle("scrolled", scrollY > 30);
    fab.classList.toggle("away", (scrollY < innerHeight * 0.6) || !panel.hidden);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const id = a.getAttribute("href"); if (id.length < 2) return;
    const t = $(id); if (!t) return;
    e.preventDefault(); closeNav(); goTo(t);
  }));

  /* ---------- demo notice (dismissible) ---------- */
  const bar = $("#demoBar");
  $("#demoX").addEventListener("click", () => bar.classList.add("off"));

  /* ---------- lightbox ---------- */
  const lb = $("#lb"), lbImg = $("#lbImg");
  $$(".sp img").forEach(im => { im.style.cursor = "zoom-in"; im.addEventListener("click", () => { lbImg.src = im.currentSrc || im.src; lbImg.alt = im.alt; lb.hidden = false; }); });
  const closeLb = () => { lb.hidden = true; };
  $("#lbX").addEventListener("click", closeLb); lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
  addEventListener("keydown", e => { if (e.key === "Escape") { closeLb(); closeNav(); if (!panel.hidden) openAI(false); } });

  /* ---------- plans + checkout ---------- */
  const termT = () => (st.term === "m" ? "اشتراك شهري" : "اشتراك كل 3 أشهر");
  function renderCheckout() {
    const p = PLANS[st.plan];
    $("#coName").textContent = "باقة " + p.t;
    $("#coMeta").textContent = p.ses + " منزلية شهرياً · " + termT() + (st.auto ? " · تجديد تلقائي" : " · بدون تجديد تلقائي");
    $$(".plan").forEach(el => el.classList.toggle("sel", el.dataset.plan === st.plan));
  }
  $$("#termSeg button").forEach(b => b.addEventListener("click", () => {
    st.term = b.dataset.term;
    $$("#termSeg button").forEach(x => x.setAttribute("aria-selected", x === b));
    $$("[data-per]").forEach(p => (p.textContent = st.term === "m" ? "/ شهرياً" : "/ كل 3 أشهر"));
    renderCheckout();
  }));
  $$("[data-choose]").forEach(b => b.addEventListener("click", () => { st.plan = b.dataset.choose; renderCheckout(); renderDash(); goTo("#checkout", -40); }));
  $("#couponForm").addEventListener("submit", e => {
    e.preventDefault();
    const v = $("#coupon").value.trim().toUpperCase(), msg = $("#couponMsg");
    msg.className = "coupon-msg";
    if (!v) { msg.classList.add("bad"); msg.innerHTML = 'اكتب الكوبون أولاً — جرّب <b dir="ltr">WELCOME</b>'; return; }
    if (v === "WELCOME") {
      st.coupon = v; msg.classList.add("ok");
      msg.textContent = "✓ كوبون تجريبي مقبول. نوع الخصم وقيمته ومدة صلاحيته يحددها المركز من لوحة التحكم.";
      $("#coCouponRow").hidden = false; $("#coCouponTxt").textContent = "WELCOME · يحدده المركز";
    } else {
      st.coupon = null; msg.classList.add("bad");
      msg.innerHTML = 'الكوبون غير معروف في هذا النموذج — جرّب <b dir="ltr">WELCOME</b>';
      $("#coCouponRow").hidden = true;
    }
  });
  const setAuto = v => { st.auto = v; $("#autoRenew").setAttribute("aria-checked", v); $("#dAuto").setAttribute("aria-checked", v); renderCheckout(); };
  $("#autoRenew").addEventListener("click", () => setAuto(!st.auto));
  $("#dAuto").addEventListener("click", () => { setAuto(!st.auto); toast(st.auto ? "تم تفعيل التجديد التلقائي (تجريبي)" : "تم إيقاف التجديد التلقائي (تجريبي)"); });
  $("#payBtn").addEventListener("click", () => {
    const n = $("#payNote");
    n.classList.add("ok");
    n.textContent = "✓ تمت محاكاة الاشتراك في باقة " + PLANS[st.plan].t + " — لم يتم أي دفع. اختر الآن موعد أول زيارة.";
    toast("محاكاة فقط: لا يوجد دفع حقيقي في هذا النموذج");
    renderDash(); pickType(st.plan);
    setTimeout(() => goTo("#book"), 900);
  });

  /* ---------- booking ---------- */
  let cur = 1; const MAX = 6;
  const panes = $$(".bk-pane"), stepsLi = $$("#bkSteps li");
  function radio(container, items, key, cls, onPick) {
    container.innerHTML = "";
    items.forEach(it => {
      const b = document.createElement("button");
      b.type = "button"; b.className = cls; b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", "false"); b.dataset.id = it.id; b.innerHTML = it.html;
      if (it.disabled) b.disabled = true;
      b.addEventListener("click", () => { st[key] = it.id; $$("[role=radio]", container).forEach(x => x.setAttribute("aria-checked", x === b)); err(""); if (onPick) onPick(it.id); });
      container.appendChild(b);
    });
  }
  const mark = (container, id) => $$("[role=radio]", container).forEach(x => x.setAttribute("aria-checked", x.dataset.id === id));
  radio($("#svcOpts"), SERVICES.map(s => ({ id: s.id, html: `<b>${esc(s.t)}</b><small>${esc(s.s)}</small>` })).concat([{ id: "consult", html: "<b>غير متأكد</b><small>أريد اقتراحاً من الفريق</small>" }]), "svc", "opt");
  radio($("#typeOpts"), TYPES.map(t => ({ id: t.id, html: `<b>${esc(t.t)}</b><small>${esc(t.s)}</small>` })), "type", "opt");
  radio($("#areaChips"), AREAS.map(a => ({ id: a, html: esc(a) })), "area", "chip");
  $("#areaQ").addEventListener("input", function () { const q = this.value.trim(); $$("#areaChips .chip").forEach(c => { c.hidden = q && c.textContent.indexOf(q) < 0 && c.textContent !== "حي آخر"; }); });
  const DAYS = []; for (let i = 1; i <= 10; i++) DAYS.push(addDays(i));
  const renderSlots = k => { st.slot = null; radio($("#slots"), SLOTS.map((s, j) => ({ id: s, html: esc(s), disabled: ((k * 3 + j * 5) % 7) === 0 })), "slot", "slot"); };
  radio($("#days"), DAYS.map((d, k) => ({ id: String(k), html: `<small>${fmt(d, { weekday: "short" })}</small><b>${fmt(d, { day: "numeric" })}</b><small>${fmt(d, { month: "short" })}</small>` })), "day", "day", k => renderSlots(+k));
  renderSlots(0);
  const dayLabel = () => (st.day == null ? "" : fmt(DAYS[+st.day], { weekday: "long", day: "numeric", month: "long" }));
  const pickType = id => { st.type = id; mark($("#typeOpts"), id); };
  $$("[data-pick]").forEach(b => b.addEventListener("click", () => { st.svc = b.dataset.pick; mark($("#svcOpts"), st.svc); show(2); goTo("#book"); }));

  const bkErr = $("#bkErr");
  function err(m) { bkErr.textContent = m; bkErr.hidden = !m; }
  function validate(n) {
    if (n === 1 && !st.svc) return "اختر نوع الجلسة";
    if (n === 2 && !st.type) return "اختر جلسة مفردة أو باقة";
    if (n === 3 && !st.area) return "اختر الحي";
    if (n === 4 && (st.day == null || !st.slot)) return "اختر اليوم والوقت";
    if (n === 5) {
      const nm = $("#fName"), ph = $("#fPhone"), p = ph.value.replace(/[\s-]/g, "");
      const okN = nm.value.trim().length >= 2, okP = /^(05\d{8}|9665\d{8}|\+9665\d{8})$/.test(p);
      nm.classList.toggle("bad", !okN); ph.classList.toggle("bad", !okP);
      if (!okN) return "اكتب الاسم";
      if (!okP) return "رقم الجوال غير صحيح — مثال: 0501234567";
    }
    return "";
  }
  function buildSummary() {
    const rows = [
      ["الجلسة", st.svc === "consult" ? "غير متأكد — أريد اقتراحاً" : svcT(st.svc)],
      ["نوع الحجز", typeT(st.type)],
      ["الحي", st.area],
      ["الموعد", dayLabel() + " · " + st.slot],
      ["الاسم", $("#fName").value.trim()],
      ["الجوال", $("#fPhone").value.trim()],
    ];
    const ad = $("#fAddr").value.trim(), nt = $("#fNote").value.trim();
    if (ad) rows.push(["العنوان", ad]);
    if (nt) rows.push(["ملاحظات", nt]);
    $("#sum").innerHTML = rows.map(r => `<div><dt>${esc(r[0])}</dt><dd${r[0] === "الجوال" ? ' dir="ltr"' : ""}>${esc(r[1])}</dd></div>`).join("");
    const txt = "مرحباً برو، أرغب بحجز زيارة منزلية:\n" + rows.map(r => "• " + r[0] + ": " + r[1]).join("\n") + "\n(طلب من نموذج الموقع)";
    $("#waGo").href = waLink(txt);
    st.booked = true; renderDash();
  }
  function show(n) {
    cur = n; err("");
    panes.forEach(p => p.classList.toggle("on", +p.dataset.p === n));
    stepsLi.forEach((l, k) => { l.classList.toggle("on", k === n - 1); l.classList.toggle("done", k < n - 1); });
    const box = $("#bkSteps"), act = stepsLi[n - 1];
    if (box.scrollWidth > box.clientWidth + 2) {
      const a = act.getBoundingClientRect(), c = box.getBoundingClientRect();
      box.scrollBy({ left: (a.left + a.width / 2) - (c.left + c.width / 2), behavior: reduce ? "auto" : "smooth" });
    }
    $("#bkCount").textContent = n + " / " + MAX;
    $("#bkBack").disabled = n === 1;
    const nx = $("#bkNext"); nx.hidden = n === MAX; nx.textContent = n === 5 ? "اعرض الملخص" : "التالي";
    if (n === MAX) buildSummary();
    if (hasG) ScrollTrigger.refresh();
  }
  const next = () => { const e = validate(cur); if (e) { err(e); return; } if (cur < MAX) show(cur + 1); };
  $("#bkNext").addEventListener("click", next);
  $("#bkBack").addEventListener("click", () => { if (cur > 1) show(cur - 1); });
  $("#bkForm").addEventListener("submit", e => { e.preventDefault(); next(); });
  $("#useSaved").addEventListener("click", function () { $("#fAddr").value = "حي " + (st.area && st.area !== "حي آخر" ? st.area : "الملقا") + " — المنزل (عنوان محفوظ، مثال)"; this.classList.add("used"); });

  /* ---------- dashboard ---------- */
  let dashShown = false;
  function renderDash() {
    const p = PLANS[st.plan], left = p.n - 1;
    $("#dPlan").textContent = "عضوية " + p.t;
    $("#dLeft").textContent = left; $("#dTotal").textContent = p.n;
    $("#sessDots").innerHTML = Array.from({ length: p.n }, (_, k) => `<i class="${dashShown && k < left ? "on" : ""}"></i>`).join("");
    const nd = st.booked && st.day != null ? DAYS[+st.day] : addDays(2);
    const nSlot = st.booked && st.slot ? st.slot : "6:00 م";
    $("#dNext").textContent = fmt(nd, { weekday: "long", day: "numeric", month: "long" }) + " · " + nSlot;
    $("#dNextSvc").textContent = (st.booked && st.svc && st.svc !== "consult" ? svcT(st.svc) : "مساج الاسترخاء") + " · " + (st.booked && st.area ? "حي " + st.area : "المنزل");
    $("#dRenew").textContent = fmt(addDays(12), { day: "numeric", month: "long", year: "numeric" });
    const bks = [
      { d: nd, s: nSlot, svc: $("#dNextSvc").textContent, tag: "قادمة", up: true },
      { d: addDays(-9), s: "7:00 م", svc: "مساج الظهر والرقبة · المنزل", tag: "مكتملة" },
      { d: addDays(-23), s: "5:30 م", svc: "مساج الاسترخاء · المنزل", tag: "مكتملة" },
    ];
    $("#dBookings").innerHTML = bks.map(b => `<li><svg><use href="#i-cal"/></svg><div><b>${esc(fmt(b.d, { weekday: "long", day: "numeric", month: "long" }))} · ${esc(b.s)}</b><small>${esc(b.svc)}</small></div><span class="tag${b.up ? " up" : ""}">${b.tag}</span></li>`).join("");
    const inv = [0, 1, 2].map(k => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - k); return d; });
    $("#dInv").innerHTML = inv.map((d, k) => `<tr><td dir="ltr">INV-00${3 - k}</td><td>${esc(fmt(d, { month: "long", year: "numeric" }))}</td><td>${esc(p.t)}</td><td>— ر.س</td><td><span class="tag">مدفوعة (مثال)</span></td></tr>`).join("");
  }
  renderDash(); renderCheckout();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((en, ob) => en.forEach(e => { if (e.isIntersecting) { dashShown = true; setTimeout(renderDash, 300); ob.disconnect(); } }), { threshold: .3 }).observe($("#dash"));
  } else { dashShown = true; renderDash(); }
  $$("#dashTabs button").forEach(b => b.addEventListener("click", () => {
    const t = b.dataset.tab;
    $$("#dashTabs button").forEach(x => x.setAttribute("aria-selected", x === b));
    $$(".dpanel").forEach(p => { const on = p.dataset.panel === t; p.hidden = !on; p.classList.toggle("on", on); });
  }));

  /* ---------- assistant (scripted) ---------- */
  const log = $("#aiLog");
  const KB = [
    { k: ["احجز", "حجز", "موعد", "زيارة"], q: "كيف أحجز؟", a: `اختر الجلسة والحي والموعد من قسم <a href="#book" data-go>«احجز زيارة»</a>، ويُفتح ملخص طلبك في واتساب الحجز ${WATXT} لتأكيده مع فريق برو.` },
    { k: ["وين", "موقع", "عنوان", "مقر", "العليا"], q: "وين مقركم؟", a: `مقر برو في العليا، 3202 طريق الأمير محمد بن عبدالعزيز (التحلية)، الرياض 12241. والخدمة منزلية: الفريق يصلك في البيت. <a href="${MAPS}" target="_blank" rel="noopener">الموقع على خرائط Google</a>` },
    { k: ["سعر", "اسعار", "أسعار", "كم", "تكلفة"], q: "كم الأسعار؟", a: `الأسعار يحددها المركز، ولم نجدها منشورة. الباقات في هذه الصفحة مثال لطريقة العرض. اسأل الفريق على واتساب ${WATXT}.` },
    { k: ["باقة", "باقات", "اشتراك", "عضوية", "تجديد"], q: "كيف تعمل الباقات؟", a: "تشترك في باقة بعدد جلسات شهرياً، ويتجدد الاشتراك تلقائياً مع تذكير قبل التجديد، وتحجز من رصيدك بلمستين. تقدر توقف التجديد من «حسابي». (الباقات هنا مثال توضيحي.)" },
    { k: ["دوام", "اوقات", "أوقات", "ساعات", "مفتوح"], q: "أوقات العمل؟", a: "حسب خرائط Google: يوم الخميس من 10 صباحاً إلى 10 مساءً. بقية الأيام تُؤكد مع المركز." },
    { k: ["رقم", "اتصال", "تلفون", "هاتف", "جوال"], q: "رقم التواصل؟", a: `الهاتف ${TEL}، وواتساب الحجز ${WATXT}.` },
    { k: ["حي", "احياء", "أحياء", "تغطية", "توصلون"], q: "توصلون حيّي؟", a: "نطاق التغطية داخل الرياض يُؤكد مع المركز عند الحجز. اختر حيّك في خطوة «الحي» وسيظهر في ملخص الطلب." },
  ];
  function say(html, who) {
    const m = document.createElement("div"); m.className = "msg " + who; m.innerHTML = html; log.appendChild(m);
    log.scrollTop = log.scrollHeight;
    $$("[data-go]", m).forEach(a => a.addEventListener("click", e => { e.preventDefault(); openAI(false); goTo(a.getAttribute("href")); }));
    return m;
  }
  function answer(q) {
    say(esc(q), "me");
    let hit = null, best = 0;
    KB.forEach(k => { let s = 0; k.k.forEach(w => { if (q.indexOf(w) >= 0) s++; }); if (s > best) { best = s; hit = k; } });
    const t = say("…", "bot typing");
    setTimeout(() => { t.classList.remove("typing"); t.innerHTML = hit ? hit.a : `ما عندي معلومة منشورة عن هذا. الأفضل تسأل فريق برو مباشرة على واتساب ${WATXT}.`; log.scrollTop = log.scrollHeight; }, 650);
  }
  let greeted = false;
  function openAI(open) {
    panel.hidden = !open; fab.setAttribute("aria-expanded", open);
    if (open && !greeted) {
      greeted = true;
      say("أهلاً، أنا مساعد برو (نموذج عرض). أجيب من المعلومات المنشورة عن برو. وش تحب تعرف؟", "bot");
      $("#aiChips").innerHTML = KB.slice(0, 5).map((k, i) => `<button type="button" data-i="${i}">${k.q}</button>`).join("");
      $$("#aiChips button").forEach(b => b.addEventListener("click", () => answer(KB[+b.dataset.i].q)));
    }
    if (open) setTimeout(() => $("#aiQ").focus({ preventScroll: true }), 50); else fab.focus({ preventScroll: true });
    onScroll();
  }
  fab.addEventListener("click", () => openAI(true));
  $("#aiX").addEventListener("click", () => openAI(false));
  $("#aiForm").addEventListener("submit", e => { e.preventDefault(); const q = $("#aiQ").value.trim(); if (!q) return; $("#aiQ").value = ""; answer(q); });

  /* FAQ: one open at a time */
  $$("#faqList details").forEach(d => d.addEventListener("toggle", () => { if (d.open) $$("#faqList details").forEach(x => { if (x !== d) x.open = false; }); if (hasG) ScrollTrigger.refresh(); }));

  if (!motion) { document.documentElement.classList.remove("js"); return; }

  /* ---------- cursor + magnet ---------- */
  const curEl = $("#cur"), curT = $("#curT");
  if (fine) {
    const cx = gsap.quickTo(curEl, "x", { duration: .25, ease: "power3" }), cy = gsap.quickTo(curEl, "y", { duration: .25, ease: "power3" });
    addEventListener("pointermove", e => { cx(e.clientX); cy(e.clientY); curEl.style.opacity = 1; });
    $$(".sp, .cl-item, .md").forEach(el => {
      el.addEventListener("pointerenter", () => { curEl.classList.add("big"); curT.textContent = el.classList.contains("cl-item") ? "احجز" : el.classList.contains("md") ? "خطوة" : "شوف"; });
      el.addEventListener("pointerleave", () => curEl.classList.remove("big"));
    });
    $$("[data-magnet]").forEach(b => {
      const xt = gsap.quickTo(b, "x", { duration: .5, ease: "elastic.out(1,.4)" }), yt = gsap.quickTo(b, "y", { duration: .5, ease: "elastic.out(1,.4)" });
      b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); xt((e.clientX - r.left - r.width / 2) * .3); yt((e.clientY - r.top - r.height / 2) * .4); });
      b.addEventListener("pointerleave", () => { xt(0); yt(0); });
    });
  }

  const handoff = { onStart() { this.targets().forEach(t => (t.style.transition = "none")); }, onComplete() { const t = this.targets(); gsap.set(t, { clearProps: "transform,opacity" }); t.forEach(x => (x.style.transition = "")); } };

  /* ---------- word splitter (Arabic: words only, never letters) ---------- */
  function wrapWords(el, inner = true) {
    const walk = n => {
      [...n.childNodes].forEach(ch => {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach(p => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            const o = document.createElement("span"); o.className = "w"; o.style.cssText = "display:inline-block" + (inner ? ";overflow:hidden;vertical-align:top;padding-bottom:.12em" : "");
            const i = document.createElement("span"); i.className = "wi"; i.style.display = "inline-block"; i.textContent = p; o.appendChild(i); frag.appendChild(o);
          });
          ch.replaceWith(frag);
        } else if (ch.nodeType === 1 && ch.tagName !== "BR") walk(ch);
      });
    };
    walk(el);
    return $$(".wi", el);
  }

  /* after a word-rise, let Arabic dots and marks below the line show again */
  const unclip = ws => ws.forEach(w => { w.parentNode.style.overflow = "visible"; });

  /* ---------- HERO intro ---------- */
  const hrS = $("#hrS"), len = hrS.getTotalLength();
  gsap.set(hrS, { strokeDasharray: len, strokeDashoffset: len });
  const titleWords = wrapWords($("#hrTitle"));
  gsap.set(".hr-copy>*", { opacity: 1 });
  gsap.set(titleWords, { yPercent: 110 });
  gsap.set([".hr-copy .eyebrow", ".hr-copy .lead", ".hr-copy .ctas"], { opacity: 0, y: 24 });
  gsap.timeline({ defaults: { ease: "power4.out" }, delay: .15 })
    .to(hrS, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut" })
    .to(".hp", { clipPath: "inset(0% 0 0 0)", duration: 1.2, stagger: .15, ease: "expo.out" }, .7)
    .from(".hp img", { scale: 1.35, duration: 1.6, stagger: .15 }, .7)
    .to(".hr-dots i", { y: 0, opacity: 1, duration: 1.1, stagger: .12, ease: "bounce.out" }, 1.1)
    .to(".hr-copy .eyebrow", { opacity: 1, y: 0, duration: .8 }, .9)
    .to(titleWords, { yPercent: 0, duration: 1.1, stagger: .06 }, 1)
    .to([".hr-copy .lead", ".hr-copy .ctas"], { opacity: 1, y: 0, duration: .9, stagger: .12 }, 1.5)
    .call(() => unclip(titleWords));
  gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } })
    .to(".hp1", { yPercent: -18 }, 0).to(".hp2", { yPercent: -40 }, 0).to(".hp3", { yPercent: -8 }, 0)
    .to(".hr-copy", { yPercent: 18, opacity: .2 }, 0);
  if (fine) {
    const qs = $$(".hp").map((p, i) => [gsap.quickTo(p, "x", { duration: 1.2, ease: "power3" }), gsap.quickTo(p, "rotation", { duration: 1.2, ease: "power3" }), (i + 1) * 9]);
    $(".hero").addEventListener("pointermove", e => { const nx = e.clientX / innerWidth - .5; qs.forEach(([x, r, k]) => { x(nx * k * 2); r(nx * k * .12); }); });
  }

  /* ---------- ticker (velocity-aware) ---------- */
  const tk = $("#tkRow"), tkW = () => tk.scrollWidth / 4;
  const tkTw = gsap.to(tk, { x: () => -tkW(), duration: 26, ease: "none", repeat: -1, modifiers: { x: gsap.utils.unitize(x => parseFloat(x) % tkW()) } });
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: s => { const v = s.getVelocity(); gsap.to(tkTw, { timeScale: 1 + Math.min(5, Math.abs(v) / 300), duration: .2, overwrite: true }); gsap.to(tkTw, { timeScale: 1, duration: 1, delay: .25 }); } });
  const ptW = () => pt.scrollWidth / 4;
  gsap.to(pt, { x: () => -ptW(), duration: 30, ease: "none", repeat: -1, modifiers: { x: gsap.utils.unitize(x => parseFloat(x) % ptW()) } });

  /* ---------- full-bleed photo parallax ---------- */
  $$(".ab-bg img, .sz-bg img, .rt-bg img, .br-bg img").forEach(img => {
    gsap.fromTo(img, { yPercent: -12 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: img.closest("section"), start: "top bottom", end: "bottom top", scrub: true } });
  });

  /* ---------- ABOUT: story lights up word by word ---------- */
  const story = $("#abStory");
  const sw = wrapWords(story, false);
  gsap.fromTo(sw, { opacity: .22 }, { opacity: 1, stagger: .05, ease: "none", scrollTrigger: { trigger: story, start: "top 78%", end: "bottom 45%", scrub: true } });
  gsap.from(".ab-card", { y: 80, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".about", start: "top 70%" } });
  gsap.fromTo(".ab-out", { xPercent: RTL ? 12 : -12 }, { xPercent: RTL ? -12 : 12, ease: "none", scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: true } });

  /* ---------- section headings ---------- */
  $$("h2.split, .sp-head h2, .acc-head h2, .bm-copy h2, .cl-side h2").forEach(h => {
    const ws = wrapWords(h);
    gsap.from(ws, { yPercent: 110, duration: 1, stagger: .07, ease: "power4.out", onComplete: () => unclip(ws), scrollTrigger: { trigger: h, start: "top 86%" } });
  });

  /* ---------- PILLARS ---------- */
  gsap.from(".pl", { y: 100, opacity: 0, stagger: .12, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".pl-row", start: "top 80%" } });
  gsap.from(".pl-v", { yPercent: 40, opacity: 0, stagger: .12, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".pl-row", start: "top 70%" } });

  /* ---------- SERVICES: count-up + auto-advance on scroll (touch) ---------- */
  $$("[data-count]").forEach(el => ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => { const o = { v: 0 }; gsap.to(o, { v: +el.dataset.count, duration: 1.4, ease: "power2.out", onUpdate: () => (el.textContent = Math.round(o.v)) }); } }));
  gsap.from(".cl-item", { x: -40, opacity: 0, stagger: .06, duration: .8, ease: "power3.out", scrollTrigger: { trigger: "#clList", start: "top 80%" } });
  ScrollTrigger.create({ trigger: ".classes", start: "top 60%", end: "bottom 40%", onUpdate: s => { if (!fine) setClass(Math.min(SERVICES.length - 1, Math.floor(s.progress * SERVICES.length))); } });

  /* ---------- HOW IT WORKS ---------- */
  gsap.from(".md", { y: 90, rotate: i => [-4, -1.5, 1.5, 4][i], opacity: 0, stagger: .12, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".md-row", start: "top 82%" } });

  /* ---------- RITUAL TOUR: horizontal walk + SPA outline drift ---------- */
  const track = $("#spTrack");
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  const spTl = gsap.timeline({ scrollTrigger: { trigger: "#spStage", start: "top top", end: () => "+=" + dist(), scrub: 1, pin: true, invalidateOnRefresh: true, anticipatePin: 1 } });
  spTl.to(track, { x: () => (RTL ? 1 : -1) * dist(), ease: "none" }, 0)
      .to("#spBar", { scaleX: 1, ease: "none" }, 0)
      .fromTo(".sp-gym", { xPercent: -58 }, { xPercent: -42, ease: "none" }, 0);
  $$(".sp img").forEach(img => spTl.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: "none" }, 0));

  /* ---------- PLANS + CHECKOUT ---------- */
  gsap.from(".plan", { y: 90, opacity: 0, stagger: .12, duration: 1.1, ease: "power3.out", ...handoff, scrollTrigger: { trigger: "#planGrid", start: "top 82%" } });
  gsap.from(".plan-v", { yPercent: 40, opacity: 0, stagger: .12, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: "#planGrid", start: "top 75%" } });
  gsap.from(".bm-card", { y: 80, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".bm-card", start: "top 85%" } });

  /* ---------- BOOKING ---------- */
  gsap.from(".bk", { y: 80, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: "#book", start: "top 60%" } });
  gsap.from("#bkSteps li", { x: -30, opacity: 0, stagger: .07, duration: .8, scrollTrigger: { trigger: "#bkSteps", start: "top 88%" } });

  /* ---------- ACCOUNT ---------- */
  gsap.from(".mcard", { clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".acc", start: "top 78%" } });
  gsap.from(".mc-v", { yPercent: 60, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".acc", start: "top 70%" } });
  gsap.from(".dc", { y: 50, opacity: 0, stagger: .1, duration: .9, ease: "power3.out", scrollTrigger: { trigger: ".dgrid", start: "top 88%" } });

  /* ---------- APP ---------- */
  gsap.from(".sz-copy", { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".starz", start: "top 70%" } });
  gsap.from(".phone", { y: 140, rotate: -14, opacity: 0, duration: 1.3, ease: "back.out(1.4)", ...handoff, scrollTrigger: { trigger: ".phone-wrap", start: "top 85%" } });

  /* ---------- FAQ + CONTACT ---------- */
  gsap.from(".faq-list details", { y: 30, opacity: 0, stagger: .06, duration: .8, ease: "power3.out", scrollTrigger: { trigger: "#faqList", start: "top 85%" } });
  gsap.from(".brc", { y: 70, opacity: 0, stagger: .12, duration: 1, ease: "power3.out", ...handoff, scrollTrigger: { trigger: ".br-row", start: "top 85%" } });

  /* ---------- FOOTER ---------- */
  gsap.from("#ftMark", { yPercent: 50, opacity: 0, duration: 1.2, ease: "power4.out", scrollTrigger: { trigger: ".foot", start: "top 80%" } });
  gsap.from(".ft-dots i", { y: -120, opacity: 0, stagger: .12, duration: 1, ease: "bounce.out", scrollTrigger: { trigger: ".foot", start: "top 70%" } });

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener("load", () => ScrollTrigger.refresh());
})();
