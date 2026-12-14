/* Royal Diagnostic Labs — demo by Mada Digital. No network calls: booking & assistant are local mocks. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = window.RL, EN = window.EN;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isDesk = () => innerWidth >= 1080;
  let L = "ar";
  const t = (ar, en) => (L === "ar" ? ar : en);
  const money = (n) => (L === "ar" ? `${n.toLocaleString("en-US")} ر.س` : `SAR ${n.toLocaleString("en-US")}`);
  const nm = (it) => (L === "ar" ? it.ar : it.en);
  const byId = Object.fromEntries(D.items.map((i) => [i.id, i]));
  const norm = (s) => (s || "").toLowerCase().replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[؟?!.,،]/g, " ").replace(/\s+/g, " ").trim();
  const hay = Object.fromEntries(D.items.map((i) => [i.id, norm([i.ar, i.en, i.k, i.nar || ""].join(" "))]));
  const STOP = new Set(["كم", "سعر", "بكم", "اسعار", "عندكم", "هل", "في", "من", "عن", "ابي", "ابغى", "ابغي", "تحليل", "فحص", "باقه", "the", "price", "of", "how", "much", "is", "a", "test", "for", "what", "do", "you", "have", "cost"]);
  const search = (q) => {
    const toks = norm(q).split(" ").filter((w) => w.length > 1 && !STOP.has(w));
    if (!toks.length) return [];
    return D.items.filter((i) => toks.every((w) => hay[i.id].includes(w)));
  };

  /* ---------------- state ---------------- */
  const cart = new Set();
  const NOFEAT = new Set(["p13"]); /* kept in the full list only, never suggested */
  const S = { tab: "pkg", g: "all", q: "", all: false };
  const B = { step: 0, visit: "lab", day: 0, slot: "", name: "", phone: "", area: "", ref: "" };

  /* ---------------- i18n ---------------- */
  function applyLang() {
    document.documentElement.lang = L;
    document.documentElement.dir = L === "ar" ? "rtl" : "ltr";
    $$("[data-i]").forEach((el) => {
      if (el.dataset.ar === undefined) el.dataset.ar = el.innerHTML;
      const k = el.dataset.i;
      el.innerHTML = L === "ar" ? el.dataset.ar : EN[k] ?? el.dataset.ar;
    });
    $$("[data-ph]").forEach((el) => {
      if (el.dataset.arph === undefined) el.dataset.arph = el.placeholder;
      el.placeholder = L === "ar" ? el.dataset.arph : EN[el.dataset.ph];
    });
    $("#langBtn").textContent = L === "ar" ? "EN" : "ع";
    $("#langBtn").setAttribute("aria-label", L === "ar" ? "English" : "العربية");
    document.title = t("مختبرات رويال التشخيصية | تحاليل طبية وسحب منزلي في العليا، الرياض", "Royal Diagnostic Labs | Lab tests & home sample collection in Olaya, Riyadh");
    renderFinder(); updateDock(); renderSug(); renderSheet();
    $("#asstBody").innerHTML = ""; greeted = false; if (!$("#asst").hidden) greet();
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  $("#langBtn").addEventListener("click", () => { L = L === "ar" ? "en" : "ar"; applyLang(); });

  /* ---------------- scrolling (Lenis) ---------------- */
  let lenis = null;
  const offset = () => -(parseInt(getComputedStyle(document.documentElement).getPropertyValue("--note")) + $(".hdr").offsetHeight + 10);
  function scrollToEl(el) { if (!el) return; lenis ? lenis.scrollTo(el, { offset: offset(), duration: 1.1 }) : scrollTo({ top: el.getBoundingClientRect().top + scrollY + offset(), behavior: RM ? "auto" : "smooth" }); }

  /* one delegated handler for in-page links, finder shortcuts and booking buttons */
  document.addEventListener("click", (e) => {
    const bk = e.target.closest("[data-book]");
    if (bk) { e.preventDefault(); openBooking(bk.dataset.visit); return; }
    const tb = e.target.closest("[data-tab]");
    if (tb) { e.preventDefault(); S.tab = tb.dataset.tab; S.g = tb.dataset.g || "all"; S.q = ""; S.all = false; $("#fq").value = ""; renderFinder(); scrollToEl($("#finder")); return; }
    const a = e.target.closest('a[href^="#"]');
    if (a) {
      const id = a.getAttribute("href");
      if (id.length < 2 || id === "#top") { e.preventDefault(); lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" }); return; }
      const el = $(id); if (el) { e.preventDefault(); scrollToEl(el); }
    }
  });

  /* ---------------- finder ---------------- */
  const cardsEl = $("#cards"), chipsEl = $("#chips");
  function filtered() {
    if (S.q) return search(S.q).sort((a, b) => (a.t === b.t ? 0 : a.t === "pkg" ? -1 : 1));
    return D.items.filter((i) => i.t === S.tab && (S.g === "all" || i.g === S.g));
  }
  function cardHTML(i) {
    const off = Math.round((1 - i.p / i.w) * 100);
    const inC = cart.has(i.id);
    const type = S.q ? `<span class="tag">${i.t === "pkg" ? t("باقة", "Package") : t("تحليل", "Test")}</span>` : "";
    return `<article class="pcard${inC ? " in" : ""}" data-id="${i.id}">
      <div class="pc-top">${type}${off > 0 ? `<span class="tag off">${t(`خصم ${off}%`, `${off}% off`)}</span>` : ""}${i.hot ? `<span class="tag hot">${t("الأكثر طلباً", "Most requested")}</span>` : ""}${i.home ? `<span class="tag home">${t("يشمل زيارة منزلية", "Includes home visit")}</span>` : ""}</div>
      <h3>${nm(i)}</h3>${i.nar ? `<p class="note">${L === "ar" ? i.nar : i.nen}</p>` : ""}
      <div class="price"><b>${i.p.toLocaleString("en-US")}<small>${t("ر.س", "SAR")}</small></b>${i.w > i.p ? `<s>${i.w.toLocaleString("en-US")}</s>` : ""}</div>
      <button class="add${inC ? " in" : ""}" type="button" data-add="${i.id}" aria-pressed="${inC}">${inC ? t("✓ مضاف", "✓ Added") : t("+ أضف", "+ Add")}</button>
    </article>`;
  }
  function renderFinder() {
    $("#cPkg").textContent = D.items.filter((i) => i.t === "pkg").length;
    $("#cTest").textContent = D.items.filter((i) => i.t === "test").length;
    $$(".seg [data-stab]").forEach((b) => { const on = !S.q && b.dataset.stab === S.tab; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    chipsEl.hidden = !!S.q;
    chipsEl.innerHTML = D.groups[S.tab].map(([k, a, e]) => `<button type="button" class="${S.g === k ? "on" : ""}" data-chip="${k}">${t(a, e)}</button>`).join("");
    const list = filtered();
    const lim = isDesk() ? 9 : 6;
    const show = S.all || S.q ? list : list.slice(0, lim);
    cardsEl.innerHTML = show.map(cardHTML).join("");
    const mb = $("#moreBtn");
    mb.parentElement.hidden = show.length >= list.length;
    mb.textContent = t(`عرض الكل (${list.length})`, `Show all (${list.length})`);
    $("#fEmpty").hidden = list.length > 0;
    if (window.gsap && !RM) gsap.from(cardsEl.children, { y: 16, opacity: 0, duration: 0.45, stagger: 0.035, ease: "power2.out", clearProps: "all" });
  }
  $(".seg").addEventListener("click", (e) => {
    const b = e.target.closest("[data-stab]"); if (!b) return;
    S.tab = b.dataset.stab; S.g = "all"; S.all = false; S.q = ""; $("#fq").value = ""; renderFinder();
  });
  chipsEl.addEventListener("click", (e) => { const b = e.target.closest("[data-chip]"); if (!b) return; S.g = b.dataset.chip; S.all = false; renderFinder(); });
  $("#moreBtn").addEventListener("click", () => { S.all = true; renderFinder(); if (window.ScrollTrigger) ScrollTrigger.refresh(); });
  let fqT;
  $("#fq").addEventListener("input", (e) => { clearTimeout(fqT); fqT = setTimeout(() => { S.q = e.target.value.trim(); renderFinder(); }, 120); });
  cardsEl.addEventListener("click", (e) => { const b = e.target.closest("[data-add]"); if (b) toggleCart(b.dataset.add); });

  function toggleCart(id, force) {
    const on = force ?? !cart.has(id);
    on ? cart.add(id) : cart.delete(id);
    const c = cardsEl.querySelector(`[data-id="${id}"]`);
    if (c) c.outerHTML = cardHTML(byId[id]);
    updateDock(true);
    if (B.step === 0) renderSheet();
  }
  const total = () => [...cart].reduce((s, id) => s + byId[id].p, 0);
  function updateDock(bump) {
    const n = cart.size, dock = $("#dock");
    $("#dCount").hidden = !n; $("#dCount").textContent = n;
    $("#dLabel").textContent = n ? t("متابعة الحجز", "Continue") : t("احجز تحليلك", "Book now");
    $("#dTotal").textContent = n ? "· " + money(total()) : "";
    dock.classList.toggle("has", n > 0);
    if (bump) { dock.classList.remove("bump"); void dock.offsetWidth; dock.classList.add("bump"); }
  }

  /* ---------------- booking (inline card) ---------------- */
  const days = () => { const out = []; const d0 = new Date(); for (let k = 1; k <= 8; k++) { const d = new Date(d0); d.setDate(d0.getDate() + k); out.push(d); } return out; };
  const dayName = (d, opt) => d.toLocaleDateString(L === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB", opt);
  const slotLbl = (s) => { const [h, m] = s.split(":").map(Number); const pm = h >= 12; const hh = ((h + 11) % 12) + 1; return `${hh}:${String(m).padStart(2, "0")} ${L === "ar" ? (pm ? "م" : "ص") : pm ? "PM" : "AM"}`; };
  function resetBooking() { cart.clear(); Object.assign(B, { step: 0, day: 0, slot: "", ref: "" }); renderFinder(); updateDock(); }
  function openBooking(visit) {
    if (B.step === 4) resetBooking();
    if (visit) { B.visit = visit; if (cart.size && B.step < 1) B.step = 1; }
    else if (cart.size && B.step === 0) B.step = 1;
    renderSheet(); closeAsst();
    scrollToEl($("#booking"));
  }

  const icLab = `<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/></svg>`;
  const icHome = `<svg viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/></svg>`;
  const icOk = `<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function renderSheet(err) {
    const body = $("#shBody");
    $$("#shSteps li").forEach((li, k) => { li.classList.toggle("on", k === B.step); li.classList.toggle("done", k < B.step); });
    let h = "";
    if (B.step === 0) {
      const sel = [...cart].map((id) => byId[id]);
      h += `<h4>${t("ماذا تريد أن تحلّل؟", "What would you like to test?")}</h4>`;
      h += sel.length ? `<div class="sel-list">${sel.map((i) => `<div class="sel"><span>${nm(i)}</span><b>${money(i.p)}</b><button type="button" data-rm="${i.id}" aria-label="${t("إزالة", "Remove")}">×</button></div>`).join("")}</div>`
        : `<p class="hint">${t("لم تضف شيئاً بعد. ابحث وأضف باقة أو تحليلاً:", "Nothing added yet. Search and add a package or test:")}</p>`;
      h += `<label class="mini-search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="bkQ" type="search" placeholder="${t("ابحث: فيتامين، NIPT، السكر…", "Search: vitamin, NIPT, HbA1c…")}" aria-label="${t("ابحث عن تحليل", "Search a test")}" value=""></label><div class="sugg" id="bkSugg"></div>`;
    } else if (B.step === 1) {
      h += `<h4>${t("أين تفضّل سحب العيّنة؟", "Where should we take the sample?")}</h4><div class="opts">
        <button type="button" class="opt${B.visit === "lab" ? " on" : ""}" data-visit="lab">${icLab}<span><b>${t("في المختبر", "At the lab")}</b><small>${t("الدور الثاني، مبنى 1، عمائر السيركون، شارع موسى بن نصير، العليا", "2nd floor, Building 1, Al-Sirkon Buildings, Musa Bin Nusair St, Olaya")}</small></span></button>
        <button type="button" class="opt${B.visit === "home" ? " on" : ""}" data-visit="home">${icHome}<span><b>${t("سحب منزلي", "Home collection")}</b><small>${t("سحب العيّنة في منزلك عن طريق أخصائيين لدى مختبرات رويال", "Sample taken at your home by Royal Labs' specialists")}</small></span></button></div>`;
      if (B.visit === "home") h += `<div class="field"><label for="bkArea">${t("الحي والعنوان", "District & address")}</label><input id="bkArea" value="${esc(B.area)}" placeholder="${t("مثال: حي الملقا، شارع …", "e.g. Al Malqa, street …")}"></div>`;
    } else if (B.step === 2) {
      const ds = days();
      h += `<h4>${t("اختر اليوم والوقت", "Pick a day and time")}</h4><div class="days">${ds.map((d, k) => `<button type="button" class="${B.day === k ? "on" : ""}" data-day="${k}"><small>${dayName(d, { weekday: "short" })}</small><b>${d.getDate()}</b><small>${dayName(d, { month: "short" })}</small></button>`).join("")}</div>`;
      const am = D.slots.filter((s) => +s.split(":")[0] < 12), pm = D.slots.filter((s) => +s.split(":")[0] >= 12);
      const sl = (arr) => `<div class="slots">${arr.map((s) => `<button type="button" class="${B.slot === s ? "on" : ""}" data-slot="${s}">${slotLbl(s)}</button>`).join("")}</div>`;
      h += `<p class="slot-h">${t("الفترة الصباحية", "Morning")}</p>${sl(am)}<p class="slot-h">${t("الفترة المسائية", "Evening")}</p>${sl(pm)}`;
    } else if (B.step === 3) {
      h += `<h4>${t("بياناتك", "Your details")}</h4><p class="hint">${t("نموذج تجريبي: لن تُرسل هذه البيانات إلى أي جهة.", "Demo only: these details are not sent anywhere.")}</p>
        <div class="field"><label for="bkName">${t("الاسم الكامل", "Full name")}</label><input id="bkName" autocomplete="off" value="${esc(B.name)}"></div>
        <div class="field"><label for="bkPhone">${t("رقم الجوال (للتذكير عبر واتساب)", "Mobile (for the WhatsApp reminder)")}</label><input id="bkPhone" inputmode="tel" dir="ltr" placeholder="05xxxxxxxx" autocomplete="off" value="${esc(B.phone)}"></div>`;
    } else {
      const d = days()[B.day];
      const when = `${dayName(d, { weekday: "long", day: "numeric", month: "long" })} · ${slotLbl(B.slot)}`;
      const where = B.visit === "home" ? t("سحب منزلي", "Home collection") + (B.area ? ` — ${esc(B.area)}` : "") : t("في المختبر، العليا", "At the lab, Olaya");
      const items = [...cart].map((id) => nm(byId[id]));
      const first = esc((B.name || t("عميلنا", "there")).trim().split(" ")[0]);
      h += `<div class="done-top"><div class="done-ic">${icOk}</div><h4>${t("تم تأكيد حجزك", "Your booking is confirmed")} <span class="mock-tag">${t("نموذج", "Demo")}</span></h4><p class="hint">${t("رقم الحجز", "Booking ref")} <b dir="ltr">${B.ref}</b></p></div>
      <div class="recap"><div><span>${t("التحاليل", "Tests")}</span><b>${items.join(t("، ", ", "))}</b></div><div><span>${t("الزيارة", "Visit")}</span><b>${where}</b></div><div><span>${t("الموعد", "When")}</span><b>${when}</b></div><div><span>${t("الإجمالي", "Total")}</span><b>${money(total())}</b></div></div>
      <p class="slot-h">${t("تذكير واتساب", "WhatsApp reminder")} <span class="mock-tag">${t("معاينة", "Preview")}</span></p>
      <div class="wa-mock"><div class="wa-h"><img src="assets/img/emblem.webp?v=1" alt=""><div><b>${t("مختبرات رويال التشخيصية", "Royal Diagnostic Labs")}</b><small>${t("حساب أعمال", "Business account")}</small></div></div>
        <div class="wa-b">${t(`أهلاً ${first}، تم تأكيد حجزك ${B.ref}.\n${where}\n${when}`, `Hi ${first}, your booking ${B.ref} is confirmed.\n${where}\n${when}`)}<span class="wa-t">${t("الآن", "now")}</span></div>
        <div class="wa-b">${t(`تذكير: موعدك غداً ${slotLbl(B.slot)}.\nإذا كان تحليلك يتطلب الصيام، فتحاليل السكر والدهون تتطلب عادةً صياماً 8–12 ساعة.\nللاستفسار: <bdi dir="ltr">050 958 2997</bdi>`, `Reminder: your visit is tomorrow at ${slotLbl(B.slot)}.\nIf your test needs fasting, glucose and lipid tests usually need 8–12 hours.\nQuestions: <bdi dir="ltr">050 958 2997</bdi>`)}<span class="wa-t">${t("قبل الموعد بيوم", "1 day before")}</span></div></div>
      <p class="hint">${t("في المنصة الفعلية يُرسل التذكير تلقائياً قبل الموعد بالمدة التي يحددها المختبر.", "On the real platform the reminder is sent automatically, at a time the lab sets.")}</p>`;
    }
    if (err) h += `<p class="err" role="alert">${err}</p>`;
    body.innerHTML = h;
    $("#shBack").style.visibility = B.step === 0 || B.step === 4 ? "hidden" : "visible";
    $("#shNext").textContent = B.step === 3 ? t("تأكيد الحجز", "Confirm booking") : B.step === 4 ? t("أرسل عبر واتساب", "Send via WhatsApp") : t("التالي", "Next");
    $("#shSum").innerHTML = B.step === 4 ? `<button type="button" class="link" id="shNew">${t("حجز جديد", "New booking")}</button>`
      : cart.size ? `${t(`${cart.size} عنصر`, `${cart.size} item${cart.size > 1 ? "s" : ""}`)}<b>${money(total())}</b>` : "";
    if (B.step === 0) renderSugg("");
  }
  function renderSugg(q) {
    const box = $("#bkSugg"); if (!box) return;
    const list = (q ? search(q) : D.items.filter((i) => i.hot && !NOFEAT.has(i.id))).filter((i) => !cart.has(i.id)).slice(0, 5);
    box.innerHTML = list.map((i) => `<button type="button" data-addb="${i.id}"><span>+ ${nm(i)}</span><b>${money(i.p)}</b></button>`).join("") || `<p class="hint">${t("لا توجد نتائج.", "No results.")}</p>`;
  }
  $("#shBody").addEventListener("input", (e) => {
    if (e.target.id === "bkQ") renderSugg(e.target.value);
    if (e.target.id === "bkName") B.name = e.target.value;
    if (e.target.id === "bkPhone") B.phone = e.target.value;
    if (e.target.id === "bkArea") B.area = e.target.value;
  });
  $("#shBody").addEventListener("click", (e) => {
    const a = e.target.closest("[data-addb]"); if (a) { toggleCart(a.dataset.addb, true); return; }
    const r = e.target.closest("[data-rm]"); if (r) { toggleCart(r.dataset.rm, false); return; }
    const v = e.target.closest("[data-visit]"); if (v) { e.stopPropagation(); B.visit = v.dataset.visit; renderSheet(); return; }
    const d = e.target.closest("[data-day]"); if (d) { B.day = +d.dataset.day; $$("#shBody [data-day]").forEach((x) => x.classList.toggle("on", x === d)); return; }
    const s = e.target.closest("[data-slot]"); if (s) { B.slot = s.dataset.slot; $$("#shBody [data-slot]").forEach((x) => x.classList.toggle("on", x === s)); }
  });
  $("#shSum").addEventListener("click", (e) => { if (e.target.closest("#shNew")) { resetBooking(); renderSheet(); } });
  const stepTop = () => { const c = $(".bk-card"); if (c.getBoundingClientRect().top < 0) scrollToEl(c); };
  $("#shBack").addEventListener("click", () => { B.step = Math.max(0, B.step - 1); renderSheet(); stepTop(); });
  $("#shNext").addEventListener("click", () => {
    if (B.step === 0 && !cart.size) return renderSheet(t("أضف باقة أو تحليلاً واحداً على الأقل.", "Add at least one package or test."));
    if (B.step === 2 && !B.slot) return renderSheet(t("اختر وقت الموعد.", "Please choose a time."));
    if (B.step === 3) {
      if (B.name.trim().length < 2) return renderSheet(t("اكتب اسمك.", "Please enter your name."));
      if (!/^0?5\d{8}$/.test(B.phone.replace(/\s/g, ""))) return renderSheet(t("اكتب رقم جوال سعودي صحيح يبدأ بـ 05.", "Enter a valid Saudi mobile starting with 05."));
      B.ref = "RL-" + Math.floor(1000 + Math.random() * 9000);
    }
    if (B.step === 4) {
      const d = days()[B.day];
      const msg = t(`السلام عليكم، أرغب بحجز: ${[...cart].map((id) => byId[id].ar).join("، ")} — ${B.visit === "home" ? "سحب منزلي" : "في المختبر"} — ${dayName(d, { weekday: "long", day: "numeric", month: "long" })} ${slotLbl(B.slot)}`,
        `Hello, I'd like to book: ${[...cart].map((id) => byId[id].en).join(", ")} — ${B.visit === "home" ? "home collection" : "at the lab"} — ${dayName(d, { weekday: "long", day: "numeric", month: "long" })} ${slotLbl(B.slot)}`);
      window.open(`https://wa.me/${D.phone}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
      return;
    }
    B.step++; renderSheet(); stepTop();
    if (B.step === 4 && window.gsap && !RM) gsap.from(".wa-b", { y: 14, opacity: 0, stagger: 0.5, delay: 0.25, duration: 0.45, ease: "back.out(1.6)", clearProps: "transform,opacity" });
  });

  /* ---------------- assistant (scripted, local) ---------------- */
  const asst = $("#asst"), body = $("#asstBody");
  let greeted = false;
  const SUG = () => [
    [t("كم سعر NIPT؟", "NIPT price?")],
    [t("عندكم سحب منزلي؟", "Home collection?")],
    [t("متى تطلع النتيجة؟", "When are results ready?")],
    [t("هل أحتاج صيام؟", "Do I need to fast?")],
    [t("وين موقعكم؟", "Where are you?")],
    [t("ساعات العمل", "Opening hours")],
    [t("احجز لي موعد", "Book for me")]
  ];
  function renderSug() { $("#asstSug").innerHTML = SUG().map(([l]) => `<button type="button">${l}</button>`).join(""); }
  $("#asstSug").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) ask(b.textContent); });
  const lockScroll = (on) => { document.documentElement.style.overflow = on ? "hidden" : ""; if (lenis) on ? lenis.stop() : lenis.start(); };
  function openAsst() { asst.hidden = false; if (!greeted) greet(); if (!isDesk()) lockScroll(true); setTimeout(() => (body.scrollTop = body.scrollHeight), 50); if (window.gsap && !RM) gsap.from(asst, { y: 30, opacity: 0, duration: 0.35, ease: "power3.out", clearProps: "all" }); }
  function closeAsst() { if (asst.hidden) return; asst.hidden = true; lockScroll(false); }
  $$("[data-ask]").forEach((b) => b.addEventListener("click", () => (asst.hidden ? openAsst() : closeAsst())));
  $$('[data-close="asst"]').forEach((b) => b.addEventListener("click", closeAsst));
  function greet() { greeted = true; bot(t("أهلاً بك في مختبرات رويال التشخيصية. اسألني عن سعر أي تحليل أو باقة، أو السحب المنزلي، أو موعد النتائج، أو الموقع، وأقدر أبدأ لك الحجز.", "Welcome to Royal Diagnostic Labs. Ask me about any test or package price, home collection, result times or our location, and I can start your booking.")); }
  function add(cls, html, acts) {
    const m = document.createElement("div"); m.className = "msg " + cls; m.innerHTML = html;
    if (acts && acts.length) { const a = document.createElement("div"); a.className = "acts"; a.innerHTML = acts.join(""); m.appendChild(a); }
    body.appendChild(m); body.scrollTop = body.scrollHeight; return m;
  }
  function bot(html, acts) {
    const ty = add("bot", `<span class="typing"><i></i><i></i><i></i></span>`);
    setTimeout(() => { ty.remove(); add("bot", html, acts); }, RM ? 0 : 520);
  }
  const bookBtn = (v) => `<button type="button" data-a-book="${v || ""}">${t("ابدأ الحجز", "Start booking")}</button>`;
  const waBtn = () => `<a href="https://wa.me/${D.phone}" target="_blank" rel="noopener">${t("واتساب المختبر", "WhatsApp the lab")}</a>`;
  const has = (q, arr) => arr.some((w) => q.includes(w));
  function ask(raw) {
    const q = norm(raw); if (!q) return;
    add("me", esc(raw));
    if (has(q, ["منزل", "بيت", "البيت", "home", "house"])) return bot(t("نعم، يوفّر المختبر خدمة السحب المنزلي لتحاليل الدم عن طريق أخصائيين محترفين لدى مختبرات رويال. تقدر تختار «سحب منزلي» في خطوة الزيارة.", "Yes. The lab offers home blood collection by Royal Labs' professional specialists. Choose “Home collection” at the visit step."), [bookBtn("home")]);
    if (has(q, ["نتيج", "نتايج", "result", "متى تطلع", "كم ياخذ", "كم تاخذ"])) return bot(t("تتوفر معظم نتائج الفحوصات الروتينية خلال 24 ساعة، وقد تستغرق الفحوصات المتخصصة من 3 إلى 5 أيام عمل. تستلمها عبر بوابة المريض أو واتساب أو البريد الإلكتروني.", "Most routine results are ready within 24 hours; specialised tests may take 3–5 working days. You receive them via the patient portal, WhatsApp or email."), [`<a href="https://royaalab.sa/results" target="_blank" rel="noopener">${t("بوابة النتائج", "Results portal")}</a>`]);
    if (has(q, ["صيام", "صايم", "اصوم", "fast"])) return bot(t("يعتمد الصيام على نوع الفحص. عادةً تتطلب فحوصات السكر والدهون صياماً من 8 إلى 12 ساعة.", "It depends on the test. Glucose and lipid tests usually need 8–12 hours of fasting."));
    if (has(q, ["موقع", "وين", "عنوان", "مكان", "where", "location", "address", "map"])) return bot(t("الدور الثاني، مبنى 1، عمائر السيركون، شارع موسى بن نصير، العليا، الرياض 12241.", "Second floor, Building 1, Al-Sirkon Buildings, Musa Bin Nusair Street, Olaya, Riyadh 12241."), [`<a href="${D.maps}" target="_blank" rel="noopener">${t("افتح الخريطة", "Open map")}</a>`]);
    if (has(q, ["ساع", "دوام", "تفتح", "تقفل", "hour", "open", "close"])) return bot(t("ساعات العمل حسب موقع المختبر: من 8:00 صباحاً إلى 11:30 مساءً.", "Working hours per the lab's website: 8:00 am to 11:30 pm."));
    if (has(q, ["اعتماد", "سباهي", "ايزو", "iso", "cbahi", "accredit"])) return bot(t("المختبر حاصل على اعتماد سباهي، وشهادتي ISO 15189:2022 للمختبرات الطبية وISO/IEC 17025:2017، كما هو منشور في صفحة الاعتمادات.", "The lab holds CBAHI accreditation plus ISO 15189:2022 and ISO/IEC 17025:2017 certificates, as published on its accreditations page."));
    if (has(q, ["استشار", "دكتور", "طبيب", "consult", "doctor"])) return bot(t("يقدّم المختبر خدمة استشارة طبية مجانية بعد التحاليل.", "The lab offers a free medical consultation after tests."));
    if (has(q, ["احجز", "حجز", "موعد", "book", "appointment"]) && !search(q).length) return bot(t("أكيد. اختر التحاليل، ثم مكان السحب والموعد، وتصلك رسالة تأكيد وتذكير على واتساب.", "Sure. Choose your tests, then where and when, and you'll get a WhatsApp confirmation and reminder."), [bookBtn()]);
    const hits = search(q);
    if (hits.length) {
      const top = hits.slice(0, 3);
      const lines = top.map((i) => `• ${nm(i)}: <b>${money(i.p)}</b>`).join("\n");
      return bot(t(`هذه الأسعار كما هي منشورة في موقع المختبر:\n${lines}`, `Prices as published on the lab's website:\n${lines}`), top.map((i) => `<button type="button" data-a-add="${i.id}">${t("أضف", "Add")}: ${nm(i).slice(0, 22)}${nm(i).length > 22 ? "…" : ""}</button>`));
    }
    if (has(q, ["سعر", "بكم", "اسعار", "price", "cost", "كم"])) return bot(t("اكتب اسم التحليل أو الباقة وأعطيك سعرها، مثل: «سعر فيتامين ب12» أو «باقة الخصوبة».", "Type the test or package name and I'll give you its price, e.g. “vitamin B12” or “fertility package”."));
    bot(t("ليست لدي معلومة مؤكدة عن هذا في موقع المختبر. تقدر تتواصل مع المختبر مباشرة:", "I don't have confirmed information on that from the lab's website. You can contact the lab directly:"), [waBtn(), `<a href="tel:+${D.phone}"><bdi dir="ltr">050 958 2997</bdi></a>`]);
  }
  body.addEventListener("click", (e) => {
    const a = e.target.closest("[data-a-add]"); if (a) { toggleCart(a.dataset.aAdd, true); a.textContent = t("✓ أضيف للحجز", "✓ Added"); a.disabled = true; return; }
    const b = e.target.closest("[data-a-book]"); if (b) { e.stopPropagation(); openBooking(b.dataset.aBook || undefined); }
  });
  $("#asstForm").addEventListener("submit", (e) => { e.preventDefault(); const v = $("#asstQ").value.trim(); if (v) { ask(v); $("#asstQ").value = ""; } });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAsst(); });

  /* ---------------- tour video (lazy, muted loop) ---------------- */
  const vid = $("#tourV"), playBtn = $("#playBtn");
  const setPlay = (on) => { playBtn.classList.toggle("on", on); playBtn.setAttribute("aria-pressed", on); };
  const loadVid = () => { if (!vid.src) { vid.src = vid.dataset.src; vid.preload = "auto"; } };
  playBtn.addEventListener("click", () => { loadVid(); if (vid.paused) { vid.play().then(() => setPlay(true)).catch(() => setPlay(false)); } else { vid.pause(); setPlay(false); } });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) { loadVid(); if (!RM) vid.play().then(() => setPlay(true)).catch(() => {}); }
      else if (!vid.paused) { vid.pause(); setPlay(false); }
    }), { rootMargin: "200px 0px", threshold: 0.25 }).observe(vid);
  }


  /* desktop assistant button: hidden over the hero, and moved so it never sits on a button or card */
  const fab = $("#asstFab"), heroEl = $(".hero");
  const INT = "a,button,input,select,textarea,label,summary,.pcard,.svc,.doc,.soc-t,.tile,.strip,.opt,.acc,.why-c,.wa-mock,.recap,.sel,.sugg,.dock";
  const SLOTS = [24, 92, 160, 228, 296];
  const clearAt = (b) => {
    const x0 = L === "ar" ? 24 : innerWidth - 76, y1 = innerHeight - b, y0 = y1 - 52;
    for (const [x, y] of [[x0 - 6, y0 - 6], [x0 + 58, y0 - 6], [x0 - 6, y1 + 6], [x0 + 58, y1 + 6], [x0 + 26, y0 + 26], [x0 + 26, y0 - 6], [x0 + 26, y1 + 6]]) {
      if (document.elementsFromPoint(x, y).some((el) => !fab.contains(el) && !asst.contains(el) && el.closest(INT))) return false;
    }
    return true;
  };
  let fabRaf = 0;
  function placeFab() {
    fabRaf = 0;
    if (!isDesk()) return;
    if (!asst.hidden) { fab.classList.add("show"); return; }
    if (heroEl.getBoundingClientRect().bottom > innerHeight * 0.4) { fab.classList.remove("show"); return; }
    const b = SLOTS.find(clearAt);
    if (b === undefined) { fab.classList.remove("show"); return; }
    fab.style.bottom = b + "px"; fab.classList.add("show");
  }
  const queueFab = () => { if (!fabRaf) fabRaf = requestAnimationFrame(placeFab); };
  addEventListener("scroll", queueFab, { passive: true }); addEventListener("resize", queueFab);
  new MutationObserver(queueFab).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden"] });
  queueFab();

  /* ---------------- init ---------------- */
  renderFinder(); updateDock(); renderSug(); renderSheet();
  const hdr = $(".hdr");
  const onScroll = () => hdr.classList.toggle("scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* journey steps light up as the card scrolls (works without GSAP: all on) */
  const jrs = $$(".jr li");
  const setJ = (p) => jrs.forEach((li, k) => li.classList.toggle("on", p >= (k + 0.5) / jrs.length));

  let lastW = innerWidth;
  addEventListener("resize", () => { if (innerWidth === lastW) return; lastW = innerWidth; clearTimeout(window.__rz); window.__rz = setTimeout(() => { renderFinder(); if (window.ScrollTrigger) ScrollTrigger.refresh(); }, 250); });

  if (!window.gsap || !window.ScrollTrigger) { setJ(1); return; }
  gsap.registerPlugin(ScrollTrigger);
  if (!RM && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((tm) => lenis.raf(tm * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  ScrollTrigger.create({
    trigger: ".jr-card", start: "top 75%", end: "bottom 55%", scrub: RM ? false : 0.6,
    onUpdate: (self) => { gsap.set(".jr-fill", { scaleX: self.progress }); setJ(self.progress); }
  });
  if (RM) { setJ(1); gsap.set(".jr-fill", { scaleX: 1 }); return; }

  /* hero intro (whole lines, never split Arabic) */
  gsap.timeline({ defaults: { ease: "power3.out" } })
    .from(".h-main", { opacity: 0, y: 20, duration: 0.9 })
    .from(".h-bg", { scale: 1.12, duration: 1.6 }, 0)
    .from(".h-copy > *", { y: 24, opacity: 0, duration: 0.7, stagger: 0.09 }, 0.25)
    .from(".strip", { x: L === "ar" ? 30 : -30, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.4)
    .from(".bento > *", { y: 30, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.5);
  gsap.to(".h-bg", { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  /* reveals */
  $$(".sh").forEach((h) => gsap.from(h.children, { y: 24, opacity: 0, duration: 0.7, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 88%" } }));
  ScrollTrigger.batch(".svc, .why-c, .acc, .doc, .gal figure, .qs details, .num, .soc-t, .chips-info li, .jr li", { start: "top 92%", once: true, onEnter: (els) => gsap.from(els, { y: 28, opacity: 0, duration: 0.7, stagger: 0.07, ease: "power3.out", clearProps: "transform,opacity" }) });
  $$(".ab-ph, .acc-ph, .fac-big, .map-card").forEach((el) => gsap.fromTo(el, { clipPath: "inset(12% 0% 0% 0% round 22px)" }, { clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.1, ease: "power3.out", clearProps: "clipPath", scrollTrigger: { trigger: el, start: "top 88%" } }));

  [".statement", ".band-p"].forEach((sel) => $$(sel).forEach((el) => gsap.from(el, { y: 24, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } })));

  /* counters */
  $$(".count").forEach((el) => {
    const to = parseFloat(el.dataset.to), dec = +el.dataset.dec || 0, o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: () => gsap.to(o, { v: to, duration: 1.6, ease: "power2.out", onUpdate: () => (el.textContent = dec ? o.v.toFixed(dec) : Math.round(o.v).toLocaleString("en-US")) }) });
  });
})();
