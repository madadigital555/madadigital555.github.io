/* LARS Perfume — proposal demo by Mada Digital.
   Every product fact below is copied from larsperfume.com (product pages, checked 2026-12-15). */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const IMG = "assets/img/";

  /* ---------- product data (from their product pages) ---------- */
  const P = {
    sign: {
      ar: "ساين لارس", en: "Sign Lars", gender: "رجالي", genderEn: "For Him", fam: "عنبري خشبي", famEn: "Amber Woody",
      price: 290, tint: "#ebdfca", stone: "st-sign", photoNote: "Golden Botanical Essence",
      lead: "عطر يجسد الفخامة الهادئة والحضور الواثق. ليس مجرد عطر… بل توقيع يحمل هوية ساين لارس.",
      desc: "ساين لارس من لارس للعطور الفاخرة عطر يجسد الفخامة الهادئة والحضور الواثق. يبدأ بنفحات العنبر الأبيض الناعمة التي تمنح إحساسًا بالنقاء والدفء، تتناغم مع زهور البرتقال بلمستها الزهرية المشرقة، بينما تضفي الأخشاب عمقًا ورقيًا على التركيبة، ويأتي بلسم البيرو ليمنحها لمسة بلسمية دافئة وغنية تترك أثرًا عطريًا مميزًا. ليس مجرد عطر… بل توقيع يحمل هوية ساين لارس.",
      notesTitle: "المكونات العطرية",
      notes: [["العنبر الأبيض", "نقاء ودفء ناعم"], ["زهور البرتقال", "لمسة زهرية مشرقة"], ["الأخشاب", "عمق ورقي"], ["بلسم البيرو", "لمسة بلسمية دافئة وغنية"]],
      spec: [["التركيز", "أو دو بارفيوم (Eau de Parfum)"], ["الحجم", "100 مل (3.4 fl oz)"], ["الفئة", "عطر رجالي"], ["الطابع العطري", "عنبري زهري خشبي"]],
      who: "لمن يبحث عن عطر عنبري خشبي هادئ بحضور واثق وأثر مميز. مناسب للمناسبات والإطلالات الرسمية، وهدية فاخرة.",
      gallery: ["st-sign", "bx-sign", "b-sign", "side-sign", "pk-sign", "py-sign"]
    },
    beauty: {
      ar: "بيوتي لارس", en: "Beauty Lars", gender: "نسائي", genderEn: "For Her", fam: "زهري فانيلي", famEn: "Floral Vanilla",
      price: 290, tint: "#efd6cc", stone: "st-beauty", photoNote: "Floral Perfume",
      lead: "عطر أنثوي ناعم يجمع بين رقة الأزهار ودفء الفانيليا، ويترك أثرًا ناعمًا وفاخرًا يدوم في الذاكرة.",
      desc: "بيوتي لارس من لارس للعطور الفاخرة عطر أنثوي ناعم يجمع بين رقة الأزهار ودفء الفانيليا. يفتتح بنفحات الفاوانيا وزنابق الوادي ليمنح إحساسًا بالنقاء والرقي، ثم يتكشف قلب عطري غني بالورد والخوخ بلمسة فاكهية مخملية جذابة، وتستقر الرائحة على قاعدة دافئة من الفانيليا والمسك والتونكا لتترك أثرًا ناعمًا وفاخرًا يدوم في الذاكرة.",
      notesTitle: "الهرم العطري",
      pyramid: [["المقدمة العطرية", "الفاوانيا وزنبق الوادي"], ["قلب العطر", "الورد والخوخ"], ["القاعدة العطرية", "الفانيليا والمسك والتونكا"]],
      spec: [["التركيز", "أو دو بارفيوم (Eau de Parfum)"], ["الحجم", "100 مل (3.4 fl oz)"], ["الفئة", "عطر نسائي"], ["الطابع العطري", "زهري فاكهي بلمسة فانيليا"]],
      who: "لمحبات العطور الزهرية الناعمة بدفء الفانيليا والمسك. خيار أنثوي راقٍ للإطلالات اليومية والمناسبات، وهدية عطرية فاخرة.",
      gallery: ["st-beauty", "bx-beauty", "b-beauty", "side-beauty", "pk-beauty", "py-beauty"]
    },
    sweet: {
      ar: "سويت لارس", en: "Sweet Lars", gender: "للجنسين", genderEn: "Unisex", fam: "فاكهي زهري", famEn: "Fruity Floral",
      price: 290, tint: "#dfe0c8", stone: "st-sweet", photoNote: "Sweet Lars",
      lead: "عطر يجمع بين حلاوة الفواكه ورقي الأزهار ودفء الأخشاب، بافتتاحية منعشة بلمسة فاكهية مشرقة.",
      desc: "سويت لارس من لارس للعطور الفاخرة عطر يجمع بين حلاوة الفواكه ورقي الأزهار ودفء الأخشاب. يبدأ بنفحات الجريب فروت ليمنحك افتتاحية منعشة بلمسة فاكهية مشرقة، ثم يكشف عن قلب زهري أنيق من الياقوتية والياسمين يضفي إحساسًا ناعمًا وجذابًا، وتستقر الرائحة على قاعدة من المسك وخشب الأرز الفرجيني لتترك أثرًا دافئًا ومخمليًا يجمع بين النعومة والدفء.",
      notesTitle: "الهرم العطري",
      pyramid: [["المقدمة العطرية", "الجريب فروت"], ["قلب العطر", "الياقوتية والياسمين"], ["القاعدة العطرية", "المسك وخشب الأرز الفرجيني"]],
      spec: [["التركيز", "أو دو بارفيوم (Eau de Parfum)"], ["الحجم", "100 مل (3.4 fl oz)"], ["الفئة", "عطر للجنسين"], ["الطابع العطري", "فاكهي زهري خشبي"]],
      who: "",
      gallery: ["st-sweet", "bx-sweet", "b-sweet", "side-sweet", "pk-sweet", "py-sweet"]
    },
    dream: {
      ar: "دريم لارس", en: "Dream Lars", gender: "للجنسين", genderEn: "Unisex", fam: "عسل وكراميل", famEn: "Honey Caramel",
      price: 290, tint: "#efdcb0", stone: "st-dream", photoNote: "Citrus, Honey Blooms",
      lead: "رحلة عطرية تبدأ بانتعاش الحمضيات، وتغمرها حلاوة العسل والزهور، لتنتهي بدفء الكراميل والباتشولي.",
      desc: "دريم لارس من لارس للعطور الفاخرة رحلة عطرية تبدأ بانتعاش الحمضيات، وتغمرها حلاوة العسل والزهور، لتنتهي بدفء الكراميل والباتشولي في توقيع عطري آسر يجمع بين الأنوثة والفخامة والحضور.",
      notesTitle: "الهرم العطري",
      pyramid: [["المقدمة العطرية", "الحمضيات"], ["قلب العطر", "العسل والزهور"], ["القاعدة العطرية", "الكراميل والباتشولي"]],
      spec: [["التركيز", "أو دو بارفيوم (Eau de Parfum)"], ["الحجم", "100 مل (3.4 fl oz)"], ["الطابع العطري", "حمضي زهري بحلاوة العسل والكراميل"]],
      who: "لمن يحب العطور الحلوة الدافئة بافتتاحية حمضية منعشة وأثر آسر من الكراميل والباتشولي. خيار فاخر للمناسبات والأمسيات، وهدية عطرية مميزة.",
      gallery: ["st-dream", "bx-dream", "b-dream", "pk-dream", "py-dream"]
    },
    box: {
      ar: "بوكس العطور الفاخرة", en: "Gift Set", fullEn: "Lars Luxury Perfume Gift Set", gender: "المجموعات والهدايا", genderEn: "Gifts", fam: "4 عطور أو دو بارفيوم 100 مل", famEn: "4 × 100 ml",
      price: 1150, tint: "#e6e0cf", stone: "hero-box",
      lead: "أربعة عطور.. توقيع واحد.",
      desc: "بوكس العطور الفاخرة يجمع عطور لارس الأربعة في علبة هدايا أنيقة: سويت لارس، ساين لارس، بيوتي لارس ودريم لارس. كل عطر بتركيز أو دو بارفيوم وحجم 100 مل، ليمنحك تعبيرًا عطريًا مختلفًا لكل لحظة.",
      notesTitle: "محتويات البوكس",
      contents: [["سويت لارس", "حلاوة الفواكه ورقي الأزهار بدفء الأخشاب، بنفحات الجريب فروت والياسمين والمسك وخشب الأرز."], ["ساين لارس", "العنبر الأبيض وزهور البرتقال بلمسة أخشاب فاخرة وبلسم البيرو."], ["بيوتي لارس", "رقة الأزهار وسحر الفانيليا، بنفحات الفاوانيا والورد والخوخ والمسك."], ["دريم لارس", "انتعاش الحمضيات وحلاوة العسل بدفء الكراميل والباتشولي."]],
      spec: [["عدد العطور", "4 عطور"], ["الحجم", "100 مل لكل عطر (3.4 fl oz)"], ["التركيز", "أو دو بارفيوم (Eau de Parfum)"]],
      who: "",
      gallery: ["hero-box", "box-open", "box-closed", "box-four", "box-angle", "box-botanical"]
    }
  };
  const ORDER = ["sign", "beauty", "sweet", "dream"];
  const fmt = (n) => n.toLocaleString("en-US");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- olive branch (drawn once, used as leaf shadows) ---------- */
  (function branch() {
    const g = $("#branchG"); if (!g) return;
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const leaf = (x, y, ang, L, W) => `<path d="M0 0Q${L * .45} ${-W} ${L} 0Q${L * .45} ${W} 0 0Z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})"/>`;
    const stem = (x0, y0, cx, cy, x1, y1, n, scale) => {
      let out = `<path d="M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}" fill="none" stroke="currentColor" stroke-width="${3 * scale}"/>`;
      for (let i = 1; i <= n; i++) {
        const t = .1 + i / (n + 1) * .9, u = 1 - t;
        const x = u * u * x0 + 2 * u * t * cx + t * t * x1, y = u * u * y0 + 2 * u * t * cy + t * t * y1;
        const dx = 2 * u * (cx - x0) + 2 * t * (x1 - cx), dy = 2 * u * (cy - y0) + 2 * t * (y1 - cy);
        const a = Math.atan2(dy, dx) * 180 / Math.PI;
        const side = i % 2 ? 1 : -1;
        out += leaf(x, y, a + side * (32 + rnd() * 22), (70 + rnd() * 30) * scale, (11 + rnd() * 5) * scale);
      }
      return out + leaf(x1, y1, Math.atan2(y1 - cy, x1 - cx) * 180 / Math.PI, 80 * scale, 13 * scale);
    };
    g.setAttribute("stroke", "#3e3c22");
    g.innerHTML = stem(10, 590, 220, 330, 560, 60, 13, 1) + stem(190, 400, 260, 250, 420, 190, 6, .8) + stem(120, 470, 60, 330, 120, 170, 6, .75) + stem(330, 260, 420, 300, 560, 310, 5, .7);
  })();

  /* ---------- the four signatures ---------- */
  const notesHTML = (p) => {
    if (p.pyramid) return `<div class="notes">${p.pyramid.map(([k, v]) => `<div class="note"><small>${k}</small><b>${v}</b></div>`).join("")}</div>`;
    if (p.notes) return `<div class="notes n4">${p.notes.map(([k, v]) => `<div class="note"><b>${k}</b><em>${v}</em></div>`).join("")}</div>`;
    return "";
  };
  const sigList = $("#sigList");
  sigList.innerHTML = ORDER.map((k, i) => {
    const p = P[k];
    return `<article class="si" id="sig-${k}" data-k="${k}" style="--tint:${p.tint}">
      <span class="si-ghost" aria-hidden="true">${p.en.split(" ")[0]}</span>
      <div class="si-text">
        <p class="si-idx lat">0${i + 1} / 04</p>
        <h3 class="si-en">${p.en}</h3>
        <p class="si-ar">${p.ar}</p>
        <div class="si-meta"><span>${p.gender}</span><span>${p.fam} · <span class="lat">${p.famEn}</span></span><span>أو دو بارفيوم · 100 مل</span></div>
        <p class="si-lead">${p.lead}</p>
        ${notesHTML(p)}
        <div class="si-buy"><p class="price"><b>${p.price}</b> ر.س</p><button type="button" class="btn btn-ol" data-add="${k}">أضف للسلة</button><button type="button" class="si-more" data-open="${k}">التفاصيل والمكونات</button></div>
      </div>
      <figure class="si-fig"><img src="${IMG + p.stone}.webp" alt="عطر ${p.ar} أو دو بارفيوم 100 مل على حجر مشمس" loading="lazy" width="1000" height="1000"><figcaption>${p.en}</figcaption></figure>
    </article>`;
  }).join("");

  /* ---------- reels (their own Instagram reels, linked from their store homepage) ---------- */
  const REELS = [["reel-sign", "ساين لارس", "Sign Lars", "Df7EQgxD_io"], ["reel-beauty", "بيوتي لارس", "Beauty Lars", "Df7GeS9kVjB"], ["reel-box", "بوكس العطور الفاخرة", "Gift Set", "Dgc1mn1Bwji"], ["reel-dream", "دريم لارس", "Dream Lars", "Dgfb9txMxUC"], ["reel-sweet", "سويت لارس", "Sweet Lars", "DgkkVoZPlqu"]];
  $("#reelRow").innerHTML = REELS.map(([f, ar, en, id]) => `<div class="reel"><video muted loop playsinline preload="none" poster="assets/video/${f}.jpg" src="assets/video/${f}.mp4"></video>
    <div class="reel-cap"><span><b>${ar}</b><small>${en}</small></span><a class="reel-ig" href="https://www.instagram.com/larsperfumes/reel/${id}/" target="_blank" rel="noopener" aria-label="شاهد على إنستغرام"><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/></svg></a></div></div>`).join("");
  const vio = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) { v.preload = "auto"; if (!RM) v.play().catch(() => {}); } else v.pause();
  }), { threshold: .35 });
  $$(".reel video").forEach((v) => vio.observe(v));

  /* ---------- toast ---------- */
  const toast = (t) => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 2200); };

  /* ---------- cart (localStorage; never submits anything) ---------- */
  const KEY = "lars-demo-cart";
  let cart = []; try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
  cart = cart.filter((c) => P[c.id] && c.qty > 0);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };
  const total = () => cart.reduce((s, c) => s + P[c.id].price * c.qty, 0);
  const count = () => cart.reduce((s, c) => s + c.qty, 0);
  const add = (id, q = 1) => {
    const it = cart.find((c) => c.id === id); if (it) it.qty += q; else cart.push({ id, qty: q });
    save(); renderCart(); const n = $("#cartN"); n.classList.remove("bump"); void n.offsetWidth; n.classList.add("bump");
    toast(`أضيف ${P[id].ar} إلى السلة`);
  };
  const setQty = (id, q) => { const it = cart.find((c) => c.id === id); if (!it) return; it.qty = Math.max(0, q); cart = cart.filter((c) => c.qty > 0); save(); renderCart(); };
  function renderCart() {
    $("#cartN").textContent = count();
    const list = $("#drList"), dr = $("#drawer");
    dr.classList.toggle("empty", !cart.length);
    if (!cart.length) { list.innerHTML = `<div class="dr-empty"><img src="${IMG}mono-olive.png" alt="">سلتك فارغة.<br>ابدأ بأحد التواقيع الأربعة.</div>`; }
    else list.innerHTML = cart.map((c) => { const p = P[c.id]; return `<div class="ci" data-id="${c.id}" style="--t:${p.tint}">
      <div class="ci-img"><img src="${IMG + p.stone}.webp" alt=""></div>
      <div><p class="ci-n">${p.ar}</p><p class="ci-s">${c.id === "box" ? "4 عطور × 100 مل" : "أو دو بارفيوم · 100 مل"}</p>
        <div class="qty"><button type="button" data-q="1" aria-label="زيادة">+</button><span>${c.qty}</span><button type="button" data-q="-1" aria-label="إنقاص">−</button></div></div>
      <div class="ci-r"><p class="ci-p">${fmt(p.price * c.qty)} <small>ر.س</small></p><button type="button" class="ci-x" data-rm>إزالة</button></div></div>`; }).join("");
    $("#drSum").innerHTML = `<span class="lat">${fmt(total())}</span> ر.س`;
  }
  $("#drList").addEventListener("click", (e) => {
    const row = e.target.closest(".ci"); if (!row) return; const id = row.dataset.id; const it = cart.find((c) => c.id === id);
    const q = e.target.closest("[data-q]"); if (q) setQty(id, it.qty + +q.dataset.q);
    if (e.target.closest("[data-rm]")) setQty(id, 0);
  });
  renderCart();

  /* ---------- overlays ---------- */
  let lenis = null;
  const veil = $("#veil");
  const lock = (on) => { if (lenis) on ? lenis.stop() : lenis.start(); document.documentElement.style.overflow = on ? "hidden" : ""; };
  const closeAll = () => { document.body.classList.remove("ovl"); ["#sheet", "#drawer", "#co"].forEach((s) => { const el = $(s); el.classList.remove("on"); el.setAttribute("aria-hidden", "true"); }); veil.classList.remove("on"); lock(false); };
  const openEl = (s) => { closeAll(); document.body.classList.add("ovl"); const el = $(s); el.classList.add("on"); el.setAttribute("aria-hidden", "false"); if (s !== "#co") veil.classList.add("on"); lock(true); };
  veil.addEventListener("click", closeAll);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });
  $$("[data-close]").forEach((b) => b.addEventListener("click", closeAll));
  $("#co").addEventListener("click", (e) => { if (e.target.id === "co") closeAll(); });
  $("#cartBtn").addEventListener("click", () => openEl("#drawer"));

  function openSheet(id) {
    const p = P[id]; let qty = 1;
    const inner = p.contents ? `<div class="notes n4">${p.contents.map(([k, v]) => `<div class="note"><b>${k}</b><em>${v}</em></div>`).join("")}</div>` : notesHTML(p);
    $("#sheetIn").innerHTML = `<div class="sh-gal" style="--t:${p.tint}">
        <div class="sh-main"><img id="shMain" src="${IMG + p.gallery[0]}.webp" alt="${esc(p.ar)}"></div>
        <div class="sh-th">${p.gallery.map((g, i) => `<button type="button" class="${i ? "" : "on"}" data-g="${g}" aria-label="صورة ${i + 1}"><img src="${IMG + g}.webp" alt="" loading="lazy"></button>`).join("")}</div>
      </div>
      <div class="sh-info">
        <p class="kicker"><span class="lat">${p.genderEn}</span> · ${p.gender}</p>
        <h3 class="si-en">${p.fullEn || p.en}</h3>
        <p class="si-ar">${p.ar}</p>
        <div class="si-meta"><span>${p.fam}</span><span>أصلي 100%</span><span>متوفر</span></div>
        <p class="sh-desc">${p.desc}</p>
        <p class="sh-h">${p.notesTitle}</p>${inner}
        <p class="sh-h">مواصفات العطر</p><dl class="sh-spec">${p.spec.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}<dt>العلامة التجارية</dt><dd>لارس للعطور الفاخرة</dd></dl>
        ${p.who ? `<p class="sh-h">لمن يناسب ${p.ar}؟</p><p class="sh-desc">${p.who}</p>` : ""}
        ${id === "box" ? `<p class="sh-desc">مجموع العطور الأربعة منفردة: 4 × 290 = 1,160 ر.س</p>` : ""}
        <div class="sh-buy"><p class="price"><b>${fmt(p.price)}</b> ر.س</p><div class="qty"><button type="button" data-sq="1" aria-label="زيادة">+</button><span id="shQ">1</span><button type="button" data-sq="-1" aria-label="إنقاص">−</button></div><button type="button" class="btn btn-ol" id="shAdd">أضف للسلة</button></div>
      </div>`;
    $$(".sh-th button").forEach((b) => b.addEventListener("click", () => { $$(".sh-th button").forEach((x) => x.classList.remove("on")); b.classList.add("on"); $("#shMain").src = IMG + b.dataset.g + ".webp"; }));
    $$("[data-sq]").forEach((b) => b.addEventListener("click", () => { qty = Math.max(1, qty + +b.dataset.sq); $("#shQ").textContent = qty; }));
    $("#shAdd").addEventListener("click", () => { add(id, qty); closeAll(); });
    $("#sheet").scrollTop = 0; $(".sh-info").scrollTop = 0;
    openEl("#sheet");
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-add]"); if (a) { add(a.dataset.add); return; }
    const o = e.target.closest("[data-open]"); if (o) openSheet(o.dataset.open);
  });

  /* checkout mock */
  $("#toCheckout").addEventListener("click", () => {
    $("#coList").innerHTML = cart.map((c) => `<div class="co-li"><span>${P[c.id].ar} × ${c.qty}</span><span class="lat">${fmt(P[c.id].price * c.qty)} ر.س</span></div>`).join("");
    $("#coSum").textContent = fmt(total()) + " ر.س";
    $$(".co-step").forEach((s) => s.classList.toggle("is-on", s.dataset.s === "1"));
    openEl("#co");
  });
  $$("#coPay button").forEach((b) => b.addEventListener("click", () => { $$("#coPay button").forEach((x) => x.classList.remove("on")); b.classList.add("on"); }));
  $("#coGo").addEventListener("click", () => $$(".co-step").forEach((s) => s.classList.toggle("is-on", s.dataset.s === "2")));

  /* ---------- scent finder: maps only to what LARS publishes ---------- */
  const W = {
    him: { sign: 4, sweet: 1, dream: 1 }, her: { beauty: 4, sweet: 1, dream: 1 }, all: { sweet: 3, dream: 3 },
    fresh: { sweet: 2, dream: 1 }, floral: { beauty: 2, sweet: 1 }, sweet: { dream: 2, beauty: 1 }, woody: { sign: 2, sweet: 1 },
    day: { beauty: 2, sweet: 1 }, eve: { dream: 2, sign: 1 }, formal: { sign: 2, beauty: 1, dream: 1 }
  };
  const WHY = {
    sign: "طابعه <q>عنبري زهري خشبي</q>: العنبر الأبيض وزهور البرتقال والأخشاب وبلسم البيرو. ويصفه متجر لارس بأنه <q>مناسب للمناسبات والإطلالات الرسمية</q>.",
    beauty: "هرمه من الفاوانيا وزنبق الوادي إلى الورد والخوخ، ويستقر على الفانيليا والمسك والتونكا. ويصفه متجر لارس بأنه <q>خيار أنثوي راقٍ للإطلالات اليومية والمناسبات</q>.",
    sweet: "يبدأ بالجريب فروت <q>افتتاحية منعشة بلمسة فاكهية مشرقة</q>، بقلب من الياقوتية والياسمين وقاعدة من المسك وخشب الأرز الفرجيني. عطر للجنسين.",
    dream: "حمضيات في المقدمة، عسل وزهور في القلب، وكراميل وباتشولي في القاعدة. ويصفه متجر لارس بأنه <q>خيار فاخر للمناسبات والأمسيات</q>."
  };
  const fd = $("#fd"); let ans = [];
  const showQ = (i) => {
    $$(".fd-q", fd).forEach((q) => q.classList.toggle("is-on", +q.dataset.q === i));
    $$(".fd-prog i", fd).forEach((d, k) => d.classList.toggle("on", k <= i));
    $("#fdRes").classList.toggle("is-on", i === 3);
    if (window.ScrollTrigger) requestAnimationFrame(() => ScrollTrigger.refresh());
  };
  $$(".fd-opts button", fd).forEach((b) => b.addEventListener("click", () => {
    const qi = +b.closest(".fd-q").dataset.q; ans[qi] = b.dataset.v;
    if (qi < 2) return showQ(qi + 1);
    const sc = { sign: 0, beauty: 0, sweet: 0, dream: 0 };
    ans.forEach((a) => Object.entries(W[a] || {}).forEach(([k, v]) => (sc[k] += v)));
    if (ans[0] === "him") sc.beauty -= 3; if (ans[0] === "her") sc.sign -= 3;
    const best = ORDER.slice().sort((a, b2) => sc[b2] - sc[a])[0]; const p = P[best];
    $("#fdRes").innerHTML = `<div class="fr-img" style="background:${p.tint}"><img src="${IMG + p.stone}.webp" alt="${p.ar}"></div>
      <div><p class="fr-k">توقيعك هو</p><p class="fr-en lat">${p.en}</p><p class="fr-ar">${p.ar} · ${p.fam}</p>
      <p class="fr-why">${WHY[best]}</p>
      <div class="fr-btns"><button type="button" class="btn btn-ol" data-add="${best}">أضف للسلة · ${p.price} ر.س</button><button type="button" class="btn btn-line" data-open="${best}">التفاصيل</button><button type="button" class="fr-again" id="fdAgain">أعد الاختبار</button></div></div>`;
    showQ(3);
    $("#fdAgain").addEventListener("click", () => { ans = []; showQ(0); });
  }));

  /* ---------- chrome: header, menu, demo note ---------- */
  const hdr = $("#hdr");
  const onScroll = (y) => { hdr.classList.toggle("solid", y > 30); hdr.classList.toggle("up", y > 30); };
  addEventListener("scroll", () => onScroll(scrollY), { passive: true }); onScroll(scrollY);
  const mb = $("#menuBtn"), mm = $("#mMenu");
  mb.addEventListener("click", () => { const o = !mm.classList.contains("open"); mm.classList.toggle("open", o); mb.setAttribute("aria-expanded", o); mm.setAttribute("aria-hidden", !o); });
  $$("a", mm).forEach((a) => a.addEventListener("click", () => { mm.classList.remove("open"); mb.setAttribute("aria-expanded", false); }));
  $("#demoX").addEventListener("click", () => $("#demoNote").classList.add("gone"));
  if (matchMedia("(max-width: 899px)").matches) { const t = $(".tl-track"); t.innerHTML += t.innerHTML; }
  const nb = $("#nbTrack"); nb.innerHTML += nb.innerHTML;

  /* anchor + jump navigation (works with Lenis and with pinned scenes) */
  let sigST = null;
  const goTo = (target) => {
    let y = typeof target === "number" ? target : target.getBoundingClientRect().top + scrollY - 70;
    if (lenis) lenis.scrollTo(y, { duration: 1.4 }); else scrollTo({ top: y, behavior: RM ? "auto" : "smooth" });
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute("href"); const jump = a.dataset.jump;
    if (jump && sigST) { e.preventDefault(); const i = ORDER.indexOf(jump); goTo(sigST.start + (sigST.end - sigST.start) * (i / (ORDER.length - 1)) * .96 + 2); return; }
    const el = id.length > 1 && $(id); if (!el) return;
    e.preventDefault(); if (id === "#top") return goTo(0);
    if (id === "#signatures" && sigST) return goTo(sigST.start + 2);
    goTo(el);
  });

  /* ---------- motion ---------- */
  const splitWords = (el) => { const words = el.textContent.trim().split(/\s+/); el.innerHTML = words.map((w) => `<span class="w">${w}</span>`).join(" "); return $$(".w", el); };
  if (!window.gsap || !window.ScrollTrigger) { document.documentElement.classList.add("no-gsap"); document.documentElement.classList.remove("pre"); return; }
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);

  if (!RM && window.Lenis) {
    lenis = new Lenis({ lerp: .09, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    lenis.on("scroll", (e) => onScroll(e.scroll));
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // story words (Arabic split by words only)
  const storyWords = splitWords($("#storyT"));
  if (RM) { storyWords.forEach((w) => (w.style.opacity = 1)); }
  else gsap.to(storyWords, { opacity: 1, stagger: .1, ease: "none", scrollTrigger: { trigger: "#storyT", start: "top 82%", end: "bottom 45%", scrub: true } });

  const startMotion = () => {
  requestAnimationFrame(() => document.documentElement.classList.remove("pre"));
  const mmq = gsap.matchMedia();
  mmq.add({ desk: "(min-width: 900px)", mob: "(max-width: 899px)", rm: "(prefers-reduced-motion: reduce)" }, (ctx) => {
    const { desk, mob, rm } = ctx.conditions;
    if (rm) return;

    /* hero intro */
    const heroWords = $$("[data-words]").flatMap(splitWords);
    const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
    intro.from(".hero-word span", { yPercent: 70, opacity: 0, duration: 1.6, stagger: .09 })
      .fromTo(".arch-in", { clipPath: "inset(100% 0% 0% 0% round 999px 999px 6px 6px)" }, { clipPath: "inset(0% 0% 0% 0% round 999px 999px 6px 6px)", duration: 1.6, clearProps: "clipPath" }, .1)
      .from(".arch-in img", { scale: 1.3, duration: 2.2 }, .1)
      .from(heroWords, { y: 24, opacity: 0, duration: 1.1, stagger: .06 }, .5)
      .from(".eyebrow, .hero-cta, .hero-arch figcaption", { y: 16, opacity: 0, duration: 1, stagger: .1 }, .8);
    gsap.to(".arch-in img", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero-word", { letterSpacing: desk ? ".26em" : ".16em", ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    /* generic reveals */
    $$(".sec-h, .circ, .svc .sv, .stats > div, .pay, .story-foot, .fd").forEach((el) => gsap.from(el, { y: 30, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
    gsap.from(".reel", { y: 60, opacity: 0, duration: 1.3, ease: "expo.out", stagger: .08, scrollTrigger: { trigger: "#reelRow", start: "top 85%" } });

    /* stats count-up (targets as set on their homepage) */
    $$("[data-count]").forEach((el) => {
      const to = +el.dataset.count, pre = el.dataset.pre || ""; const o = { v: 0 };
      gsap.to(o, { v: to, duration: 2, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%" }, onUpdate: () => (el.textContent = pre + Math.round(o.v)) });
    });

    /* closing banner parallax */
    gsap.fromTo(".close-img img", { yPercent: -8 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".close-img", start: "top bottom", end: "bottom top", scrub: true } });

    const sig = $("#signatures"), items = $$(".si", sig), stage = $("#sigStage"), rail = $$("#sigRail li");
    /* SIGNATURES */
    if (desk) {
      sig.classList.remove("stack");
      const setRail = (i) => rail.forEach((li, k) => li.classList.toggle("on", k === i));
      setRail(0);
      gsap.set(stage, { backgroundColor: P[ORDER[0]].tint });
      items.forEach((it, i) => {
        if (!i) return;
        gsap.set($(".si-text", it), { autoAlpha: 0 });
        gsap.set($(".si-fig", it), { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set($(".si-ghost", it), { autoAlpha: 0 });
      });
      const enSplits = items.map((it) => (window.SplitText ? new SplitText($(".si-en", it), { type: "chars" }).chars : [$(".si-en", it)]));
      const tl = gsap.timeline({ defaults: { ease: "none" } });
      items.forEach((it, i) => {
        if (!i) { tl.to({}, { duration: .6 }); return; }
        const prev = items[i - 1], at = tl.duration();
        tl.to($(".si-text", prev), { autoAlpha: 0, y: -40, duration: .5 }, at)
          .to($(".si-ghost", prev), { autoAlpha: 0, duration: .5 }, at)
          .to(stage, { backgroundColor: P[ORDER[i]].tint, duration: 1 }, at)
          .to($(".si-fig", it), { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" }, at)
          .fromTo($(".si-fig img", it), { scale: 1.25 }, { scale: 1, duration: 1.2 }, at)
          .fromTo($(".si-text", it), { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: .6 }, at + .45)
          .from(enSplits[i], { yPercent: 60, opacity: 0, stagger: .03, duration: .4 }, at + .5)
          .to($(".si-ghost", it), { autoAlpha: 1, duration: .6 }, at + .5)
          .to({}, { duration: .6 });
      });
      sigST = ScrollTrigger.create({
        trigger: stage, start: "top top", end: () => "+=" + innerHeight * (ORDER.length - .3) * 1.1, pin: true, scrub: .8, animation: tl, anticipatePin: 1,
        onUpdate: (self) => setRail(Math.min(ORDER.length - 1, Math.round(self.progress * (ORDER.length - 1))))
      });
      rail.forEach((li, i) => li.addEventListener("click", () => goTo(sigST.start + (sigST.end - sigST.start) * (i / (ORDER.length - 1)) * .96 + 2)));
    }
    if (mob) {
      sig.classList.add("stack");
      items.forEach((it) => {
        gsap.from($(".si-fig img", it), { scale: 1.2, ease: "none", scrollTrigger: { trigger: it, start: "top bottom", end: "center center", scrub: true } });
        gsap.from($$(".si-text > *", it), { y: 26, opacity: 0, duration: 1, stagger: .06, ease: "expo.out", scrollTrigger: { trigger: $(".si-text", it), start: "top 85%" } });
      });
    }

    /* THE BOX — lid lifts, box opens, the four bottles rise */
    const closed = $(".bv-closed"), open = $(".bv-open"), rowImgs = $$(".bv-row img"), rowCaps = $$(".bv-row figcaption");
    gsap.set(open, { opacity: 0, scale: .9 });
    gsap.set(rowImgs, { yPercent: 40, opacity: 0 }); gsap.set(rowCaps, { opacity: 0 });
    const btl = gsap.timeline({ defaults: { ease: "none" } })
      .to("#bvHint", { opacity: 0, duration: .3 }, 0)
      .to(closed, { yPercent: -14, scale: 1.04, rotationX: 18, transformPerspective: 1600, opacity: 0, duration: .9, ease: "power1.in" }, .1)
      .to(open, { opacity: 1, scale: 1, duration: 1, ease: "power2.out" }, .3)
      .to({}, { duration: .3 })
      .to(open, { scale: .58, yPercent: desk ? -30 : -34, duration: 1, ease: "power2.inOut" })
      .to(rowImgs, { yPercent: 0, opacity: 1, duration: .8, stagger: .15, ease: "power2.out" }, "-=.6")
      .to(rowCaps, { opacity: 1, duration: .4, stagger: .15 }, "<.3")
      .to({}, { duration: .5 });
    let copyBack = null;
    if (mob) { const cp = $(".box-copy"), st = $("#boxStage"); st.after(cp); copyBack = () => st.appendChild(cp); }
    ScrollTrigger.create({ trigger: "#boxStage", start: "top top", end: () => "+=" + innerHeight * (desk ? 1.6 : 1.3), pin: true, scrub: .8, animation: btl, anticipatePin: 1 });
    if (desk) gsap.from(".box-copy > *", { y: 30, opacity: 0, duration: 1.1, stagger: .07, ease: "expo.out", scrollTrigger: { trigger: "#boxStage", start: "top 70%" } });

    /* ingredients rail drifts as you pass (desktop); native swipe on phones */
    if (desk) {
      const rl = $("#ingRail");
      gsap.to(rl, { x: () => Math.max(0, rl.scrollWidth - innerWidth), ease: "none", scrollTrigger: { trigger: ".ingr", start: "top 60%", end: "bottom 30%", scrub: true, invalidateOnRefresh: true } });
    }
    gsap.fromTo(".ing img", { clipPath: "inset(100% 0% 0% 0% round 200px 200px 6px 6px)" }, { clipPath: "inset(0% 0% 0% 0% round 200px 200px 6px 6px)", duration: 1.4, ease: "expo.out", stagger: .08, scrollTrigger: { trigger: "#ingRail", start: "top 85%" } });

    return () => { sigST = null; if (copyBack) copyBack(); };
  });
  };
  (document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]) : Promise.resolve()).then(startMotion);

  addEventListener("load", () => ScrollTrigger.refresh());
})();
