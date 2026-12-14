/* Spectrum — demo by Mada Digital. Their identity: red / white / black, the S curve + three dots, "GYM" outline, vertical names. Arabic first, English toggle. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const EN = document.documentElement.lang === "en";
  const RTL = !EN;
  const C = ["#eb293c", "#e280b4", "#f2861e"];

  /* ---------- i18n ---------- */
  const T = {
    demo: 'Design concept by <b>Mada Digital</b> — photos &amp; content from the current Spectrum site',
    n1: "About", n2: "Classes", n3: "Coaches", n4: "Starz", n5: "Retreat", n6: "Branches",
    lang: "العربية", cta: "Book a visit",
    "h-eye": "Wellness Center · for women &amp; girls",
    "h-title": 'A <span class="c1">healthier</span>,<br><span class="c2">happier</span> &amp; more <span class="c3">beautiful</span> you',
    "h-lead": "A women &amp; girls wellness center in Saudi Arabia that focuses on three aspects of a woman’s life: fitness, nutrition and beauty.",
    "h-cta2": "Explore classes",
    "ab-k": "About Spectrum",
    "ab-story": "Spectrum Wellness Center is a women and girls wellness center in Saudi Arabia that focuses on three aspects of a woman’s life: <b>Fitness</b>, <b>Nutrition</b> and <b>Beauty</b>. A woman of any age requires attention and care to her well-being, as well as her self-esteem. We believe if she is provided with the right care and education, she can achieve her goals within Spectrum and emerge a healthier, happier and more beautiful version of herself.",
    "pl-k": "Three aspects", "pl-h": "One world, <em>three colours</em>",
    "pl1-t": "Fitness", "pl1-p": "20+ group classes a week included in your membership, plus personal and semi-private training on the latest equipment.",
    "pl2-t": "Nutrition", "pl2-p": "Wellness starts from within — nutrition is part of your journey, starting from your real numbers.",
    "pl3-t": "Beauty", "pl3-p": "Spectrum Retreat: facial and body treatments and hair removal, with techniques from around the world.",
    "cl-k": "Group exercise", "cl-h": "classes a week, all included in your membership", "cl-p": "Routine is never routine here. Hover a class to see the studio.",
    "md-k": "Train your way", "md-h": "How do you <em>train</em>?",
    "md1-t": "Personal training", "md1-p": "Ideal if you have specific goals or past injuries, with more focus and more advanced training.",
    "md2-t": "Semi private", "md2-p": "More personal coaching with the energy of a group — for a small fee for Spectrum members.",
    "md3-t": "Group classes", "md3-p": "A wide variety of classes every week, all included in your membership.",
    "sp-k": "Inside Spectrum", "sp-h": "Take the <em>tour</em>",
    sp1: "Cardio floor", sp4: "Strength floor", sp6: "Free-weights zone", sp7: "Functional training",
    "co-k": "Team of expert coaches", "co-h": "Team of <em>experts</em>", "co-p": "Hover — or tap — a coach to see her specialities.",
    "sz-k": "Starz program · girls 6–16", "sz-h": "<em>Starz</em> program",
    "sz-p": "A varied sports program for girls aged 6 to 16 in a safe, fun and educational environment — focused on posture and classical training, building every girl’s confidence, with a licensed and certified karate center.",
    "sz-r1": "A yearly recital on stage", "sz-r2": "Mothers, grandmothers, aunts and friends watch their stars perform.",
    "ac-k": "The Academy", "ac-h": "The Academy, led by Tracy",
    "ac-p": "With 25+ years of experience, Tracy is a pioneer for women’s fitness in KSA. Vice President of Spectrum Wellness for Women and VOG Salons, she heads the Academy as a Master Instructor in Spinning®, Peak Pilates® and Antigravity®.",
    "ac-n": "years in women’s fitness",
    "rt-k": "Spectrum Retreat · mind, body &amp; soul", "rt-h": "A moment <em>just for you</em>",
    "rt-p": "An unforgettable experience combining mind, body and soul. Our trained team brings you techniques from around the world to satisfy your senses.",
    rt1: "Facial treatments", rt2: "Body treatment", rt3: "Hair removal",
    "bm-k": "BMI &amp; BMR calculator", "bm-h": "Know your <em>numbers</em>",
    "bm-p": "Move the sliders — results update live. (For guidance only; your coach will help you with the right plan.)",
    "bm-h1": "Height", "bm-cm": "cm", "bm-w1": "Weight", "bm-kg": "kg", "bm-a1": "Age", "bm-y": "years", "bm-act": "Activity",
    o1: "Little or no exercise", o2: "Light · 1–3 days a week", o3: "Moderate · 3–5 days", o4: "High · 6–7 days", o5: "Very high · twice a day",
    z1: "Under", z2: "Healthy", z3: "Over", z4: "Obese",
    "bm-r1": "Basal metabolic rate · kcal/day", "bm-r2": "Daily needs with your activity",
    "br-k": "Find us", "br-h": "Your nearest <em>branch</em>",
    "b1-t": "Spectrum Olaya", "b1-p": "Behind Jarir Bookstore, Olaya St, Riyadh",
    "b2-t": "Spectrum Qurtoba", "b2-p": "Said Ibn Zayd Rd, Riyadh 13244",
    "b3-t": "Spectrum Al Khobar", "b3-p": "Al Basil Tower, Firas Ibn Al Nadr St, Al Olaya, Al Khobar 34447",
    map: "Open in Maps →",
    f1: "About Spectrum", f1p: "A women &amp; girls wellness center in Saudi Arabia focused on fitness, nutrition and beauty.",
    f2: "Working hours", f2a: "Sunday – Thursday", f2b: "Saturday", f3: "Follow us",
    "f-mada": "Design concept by Mada Digital · madadigital.sa",
  };
  if (EN) {
    $$("[data-i]").forEach(el => { const v = T[el.dataset.i]; if (v != null) el.innerHTML = v; });
    document.title = "Spectrum — Wellness Center for Women & Girls";
  }
  $("#langBtn").addEventListener("click", () => {
    const next = EN ? "ar" : "en";
    localStorage.setItem("spx-lang", next);
    const u = new URL(location.href); u.searchParams.set("lang", next); location.href = u.toString();
  });

  /* ---------- data (from spectrum4women.com) ---------- */
  const CLASSES = [
    ["TRX", "تي آر إكس", "تمارين التعليق بوزن الجسم", "Suspension training with body weight", "c-trx"],
    ["Queenax", "كوينكس", "تدريب وظيفي متعدد المحطات", "Functional training system", "c-queenax"],
    ["Pilates", "بيلاتس", "قوة العضلات العميقة والقوام", "Core strength and posture", "c-pilates"],
    ["Reformer", "ريفورمر", "بيلاتس على جهاز الريفورمر", "Pilates on the reformer", "c-reformer"],
    ["Yoga", "يوغا", "توازن ومرونة وهدوء", "Balance, flexibility and calm", "c-yoga"],
    ["AntiGravity®", "أنتي جرافيتي", "تمارين في الهواء على أرجوحة قماشية", "Fitness in a fabric hammock", "c-antigravity"],
    ["4D Pro®", "فور دي برو", "تدريب بالحبال المرنة", "Bungee-assisted training", "c-4dpro"],
    ["MMA", "فنون قتالية", "لياقة قتالية تبني القوة والثقة", "Combat fitness for strength and confidence", "c-mma"],
    ["Zumba®", "زومبا", "رقص وإيقاع وطاقة", "Dance, rhythm and energy", "c-zumba"],
    ["Body Pump", "بودي بمب", "أوزان على الموسيقى لكامل الجسم", "Full-body weights to music", "c-bodypump"],
  ];
  const COACHES = [
    ["Tracy", "نائبة الرئيس · رئيسة الأكاديمية", "Vice President · Head of the Academy", "أكثر من 25 سنة خبرة، مدربة رئيسية في Spinning® وPeak Pilates® وAntigravity®.", "25+ years of experience; Master Instructor in Spinning®, Peak Pilates® and Antigravity®.", "coach-tracy"],
    ["Anna", "جمباز إيقاعي ورقص كلاسيكي", "Rhythmic gymnastics & classical dance", "مدربة بيلاتس مات وريفورمر وتمارين التعليق و4D Pro، ومدربة شخصية.", "Pilates mat & Reformer, suspension training and 4D Pro instructor; personal trainer.", "coach-anna"],
    ["Hiba", "مدربة شخصية · canfitpro", "Personal trainer · canfitpro", "Spinning وBody Pump متقدم وBody Combat وZumba وYoga Fit و4D Pro.", "Spinning, advanced Body Pump, Body Combat, Zumba, Yoga Fit and 4D Pro.", "coach-hiba"],
    ["Jojo", "ملاكمة وأيروبكس", "Boxing & aerobics", "أكثر من 10 سنوات في الصحة واللياقة، معتمدة في البيلاتس وYogafit وSpinning وAG و4D Pro.", "10+ years in health & wellness; certified in Pilates, Yogafit, Spinning, AG and 4D Pro.", "coach-jojo"],
    ["Manal", "معالجة طبيعية · Spinning® Level 3", "Physical therapist · Spinning® Level 3", "حصص Spinning مليانة طاقة، ومدربة 4D PRO® وPeak Pilates®.", "High-energy Spinning rides; 4D PRO® and Peak Pilates® instructor.", null],
    ["Katrina", "مدربة لياقة معتمدة", "Certified fitness instructor", "Zumba وSpinning وQueenax و4D Pro وAntigravity وHIIT والكيك بوكسنغ — وحزام أسود.", "Zumba, Spinning, Queenax, 4D Pro, Antigravity, HIIT, kickboxing — and a black belt.", "coach-katrina"],
    ["Maha", "Spinning · Pilates · Antigravity", "Spinning · Pilates · Antigravity", "15 سنة خبرة، وهدفها تحفيزك لحياة صحية ومتوازنة.", "15 years of experience, motivating you to a healthy, balanced life.", null],
    ["Marie", "لياقة وتدريب شخصي", "Fitness & personal training", "شغوفة بتحفيز السيدات يكونون بصحة ولياقة دائمة.", "Passionate about motivating women to get fit and stay fit.", "coach-marie"],
    ["Mona", "لياقة · صحة · أسلوب حياة", "Fitness · health · lifestyle", "شد الجسم وتمارين القوة والإعداد الرياضي، مدربة canfitpro ومعتمدة في Zumba®.", "Body toning, strength and sports conditioning; canfitpro PT and Zumba® certified.", null],
  ];
  const PARTNERS = ["p-4dpro", "p-queenax", "p-peak", "p-antigravity", "p-spinning"];
  const TICK = ["Fitness", "Nutrition", "Beauty", "20+ classes a week", "Starz for girls", "Spectrum Retreat"];

  /* ---------- render ---------- */
  $("#tkRow").innerHTML = Array(4).fill(TICK.map(t => `<span>${t}<i></i></span>`).join("")).join("");

  const clList = $("#clList"), clBg = $("#clBg");
  clList.innerHTML = CLASSES.map(([en, ar, dAr, dEn, img], i) =>
    `<li class="cl-item${i === 0 ? " on" : ""}" data-i="${i}"><a href="#branches"><span class="n" dir="ltr">${String(i + 1).padStart(2, "0")}</span><span class="t"><span dir="ltr">${en}</span>${EN ? "" : `<span class="ar">${ar}</span>`}</span><span class="d">${EN ? dEn : dAr}</span></a></li>`).join("");
  clBg.innerHTML = CLASSES.map((c, i) => `<img src="assets/img/${c[4]}.webp" alt="" ${i ? 'loading="lazy"' : ""} class="${i === 0 ? "on" : ""}">`).join("");
  const setClass = i => { $$(".cl-item", clList).forEach((li, k) => li.classList.toggle("on", k === i)); $$("img", clBg).forEach((im, k) => im.classList.toggle("on", k === i)); };
  $$(".cl-item", clList).forEach((li, i) => { li.addEventListener("pointerenter", () => setClass(i)); li.addEventListener("focusin", () => setClass(i)); });

  $("#coGrid").innerHTML = COACHES.map(([n, rAr, rEn, bAr, bEn, img]) =>
    `<article class="co" tabindex="0"><div class="co-ph">${img ? `<img src="assets/img/${img}.webp" alt="${n}" loading="lazy">` : `<div class="mono"><img src="assets/img/logo-w.png" alt="" loading="lazy"></div>`}<div class="co-bio"><b dir="ltr">${n}</b><p>${EN ? bEn : bAr}</p></div></div><div class="co-name" dir="ltr">${n}</div><p class="co-role">${EN ? rEn : rAr}</p></article>`).join("");
  $$(".co").forEach(c => c.addEventListener("click", () => { const o = c.classList.contains("open"); $$(".co.open").forEach(x => x.classList.remove("open")); if (!o) c.classList.add("open"); }));

  const pt = $("#ptRow");
  pt.innerHTML = Array(4).fill(PARTNERS.map(p => `<img src="assets/img/${p}.png" alt="" loading="lazy">`).join("")).join("");

  /* pillars: hover / tap opens a panel */
  const pls = $$(".pl");
  const openPl = p => pls.forEach(x => x.classList.toggle("on", x === p));
  openPl(pls[0]);
  pls.forEach(p => p.addEventListener("click", () => openPl(p)));
  /* hover picks the panel from the layout the row is heading to, not the one mid-transition:
     an opening panel grows under the cursor, so it can never flip back and forth */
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
    if (!fine || e.pointerType === "touch") return;
    const p = pls[pickPl(e.clientX)];
    if (p && !p.classList.contains("on")) openPl(p);
  });

  /* ---------- BMI ---------- */
  const hIn = $("#hIn"), wIn = $("#wIn"), aIn = $("#aIn"), act = $("#actIn");
  const fmt = n => Math.round(n).toLocaleString("en-US");
  function calc() {
    const h = +hIn.value, w = +wIn.value, a = +aIn.value;
    $("#hO").textContent = h; $("#wO").textContent = w; $("#aO").textContent = a;
    const bmi = w / ((h / 100) ** 2), bmr = 10 * w + 6.25 * h - 5 * a - 161; // Mifflin–St Jeor (women)
    $("#bmiV").textContent = bmi.toFixed(1);
    const L = EN ? ["Underweight", "Healthy weight", "Overweight", "Obese"] : ["نحافة", "وزن صحي", "زيادة وزن", "سمنة"];
    const k = bmi < 18.5 ? 0 : bmi < 25 ? 1 : bmi < 30 ? 2 : 3;
    const st = $("#bmiS"); st.textContent = L[k]; st.style.color = ["#e280b4", "#2fae66", "#eb293c", "#f2861e"][k];
    const z = [[14, 18.5, .9], [18.5, 25, 1.3], [25, 30, 1], [30, 40, 1.6]], tot = 4.8;
    let acc = 0, pos = tot;
    for (const [lo, hi, f] of z) { if (bmi >= hi) { acc += f; continue; } pos = acc + f * Math.max(0, (bmi - lo) / (hi - lo)); break; }
    $("#bmPin").style.left = (Math.min(1, pos / tot) * 100) + "%";
    $("#bmrV").textContent = fmt(bmr); $("#tdV").textContent = fmt(bmr * +act.value);
  }
  [hIn, wIn, aIn, act].forEach(el => el.addEventListener("input", calc)); calc();

  /* ---------- live status (Riyadh time) ---------- */
  function status() {
    const now = new Date(Date.now() + (new Date().getTimezoneOffset() + 180) * 60000);
    const d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
    const open = (d <= 4 && m >= 540 && m < 1260) || (d === 6 && m >= 540 && m < 840);
    $("#status").classList.toggle("open", open);
    let t;
    if (open) t = EN ? `Open now · until ${d === 6 ? "2 PM" : "9 PM"}` : `مفتوح الآن حتى ${d === 6 ? "2 الظهر" : "9 مساءً"}`;
    else if (d === 5 || (d === 4 && m >= 1260)) t = EN ? "Closed now · opens Saturday 9 AM" : "مغلق الآن — نفتح السبت 9 الصباح";
    else if (m < 540) t = EN ? "Closed now · opens today 9 AM" : "مغلق الآن — نفتح اليوم 9 الصباح";
    else t = EN ? "Closed now · opens tomorrow 9 AM" : "مغلق الآن — نفتح بكرة 9 الصباح";
    $("#statusT").textContent = t + (EN ? " (Riyadh time)" : " (بتوقيت الرياض)");
  }
  status(); setInterval(status, 60000);

  /* ---------- lightbox ---------- */
  const lb = $("#lb"), lbImg = $("#lbImg");
  $$(".sp img, .sz-cards img").forEach(im => { im.style.cursor = "zoom-in"; im.addEventListener("click", () => { lbImg.src = im.currentSrc || im.src; lb.hidden = false; }); });
  const closeLb = () => { lb.hidden = true; };
  $("#lbX").addEventListener("click", closeLb); lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
  addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });

  /* ---------- nav ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  if (!window.gsap || reduce) { document.documentElement.classList.remove("js"); return; }
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Lenis ---------- */
  if (window.Lenis) {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => { const t = $(a.getAttribute("href")); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -60 }); } }));
  }

  /* ---------- cursor + magnet ---------- */
  const cur = $("#cur"), curT = $("#curT");
  if (fine) {
    const cx = gsap.quickTo(cur, "x", { duration: .25, ease: "power3" }), cy = gsap.quickTo(cur, "y", { duration: .25, ease: "power3" });
    addEventListener("pointermove", e => { cx(e.clientX); cy(e.clientY); cur.style.opacity = 1; });
    $$(".co, .sp, .sz-cards figure").forEach(el => {
      el.addEventListener("pointerenter", () => { cur.classList.add("big"); curT.textContent = el.classList.contains("co") ? (EN ? "Meet" : "تعرّفي") : (EN ? "View" : "شوفي"); });
      el.addEventListener("pointerleave", () => cur.classList.remove("big"));
    });
    $$("[data-magnet]").forEach(b => {
      const xt = gsap.quickTo(b, "x", { duration: .5, ease: "elastic.out(1,.4)" }), yt = gsap.quickTo(b, "y", { duration: .5, ease: "elastic.out(1,.4)" });
      b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); xt((e.clientX - r.left - r.width / 2) * .3); yt((e.clientY - r.top - r.height / 2) * .4); });
      b.addEventListener("pointerleave", () => { xt(0); yt(0); });
    });
  }

  const handoff = { onStart() { this.targets().forEach(t => t.style.transition = "none"); }, onComplete() { const t = this.targets(); gsap.set(t, { clearProps: "transform,opacity" }); t.forEach(x => x.style.transition = ""); } };

  /* ---------- word splitter (Arabic: words only, never letters) ---------- */
  function wrapWords(el, inner = true) {
    const walk = n => {
      [...n.childNodes].forEach(ch => {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach(p => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            const o = document.createElement("span"); o.className = "w"; o.style.cssText = "display:inline-block" + (inner ? ";overflow:hidden;vertical-align:top;padding-bottom:.1em" : "");
            const i = document.createElement("span"); i.className = "wi"; i.style.display = "inline-block"; i.textContent = p; o.appendChild(i); frag.appendChild(o);
          });
          ch.replaceWith(frag);
        } else if (ch.nodeType === 1 && ch.tagName !== "BR") walk(ch);
      });
    };
    walk(el);
    return $$(".wi", el);
  }

  /* ---------- HERO intro (kept) ---------- */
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
    .to([".hr-copy .lead", ".hr-copy .ctas"], { opacity: 1, y: 0, duration: .9, stagger: .12 }, 1.5);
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

  /* ---------- full-bleed photo parallax ---------- */
  $$(".ab-bg img, .sz-bg img, .rt-bg img, .br-bg img").forEach(img => {
    const sec = img.closest("section");
    gsap.fromTo(img, { yPercent: -12 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: true } });
  });

  /* ---------- ABOUT: their story lights up word by word ---------- */
  const story = $("#abStory");
  const sw = wrapWords(story, false);
  gsap.fromTo(sw, { opacity: .22 }, { opacity: 1, stagger: .05, ease: "none", scrollTrigger: { trigger: story, start: "top 78%", end: "bottom 45%", scrub: true } });
  gsap.from(".ab-card", { y: 80, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".about", start: "top 70%" } });
  gsap.fromTo(".ab-out", { xPercent: RTL ? 12 : -12 }, { xPercent: RTL ? -12 : 12, ease: "none", scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: true } });

  /* ---------- section headings ---------- */
  $$("h2.split, .sp-head h2, .academy h2, .bmi h2, .cl-side h2").forEach(h => {
    const ws = wrapWords(h);
    gsap.from(ws, { yPercent: 110, duration: 1, stagger: .07, ease: "power4.out", scrollTrigger: { trigger: h, start: "top 86%" } });
  });

  /* ---------- PILLARS ---------- */
  gsap.from(".pl", { y: 100, opacity: 0, stagger: .12, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".pl-row", start: "top 80%" } });
  gsap.from(".pl-v", { yPercent: 40, opacity: 0, stagger: .12, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".pl-row", start: "top 70%" } });

  /* ---------- CLASSES: count-up + auto-advance on scroll ---------- */
  $$("[data-count]").forEach(el => ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => { const o = { v: 0 }; gsap.to(o, { v: +el.dataset.count, duration: 1.8, ease: "power2.out", onUpdate: () => el.textContent = Math.round(o.v) }); } }));
  gsap.from(".cl-item", { x: RTL ? -40 : 40, opacity: 0, stagger: .05, duration: .8, ease: "power3.out", scrollTrigger: { trigger: "#clList", start: "top 80%" } });
  ScrollTrigger.create({ trigger: ".classes", start: "top 60%", end: "bottom 40%", onUpdate: s => { if (!fine) setClass(Math.min(CLASSES.length - 1, Math.floor(s.progress * CLASSES.length))); } });

  /* ---------- MODES ---------- */
  gsap.from(".md", { y: 90, rotate: i => [-4, 0, 4][i], opacity: 0, stagger: .12, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".md-row", start: "top 82%" } });

  /* ---------- TOUR: horizontal walk + GYM outline drift ---------- */
  const track = $("#spTrack");
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  const spTl = gsap.timeline({ scrollTrigger: { trigger: "#spStage", start: "top top", end: () => "+=" + dist(), scrub: 1, pin: true, invalidateOnRefresh: true, anticipatePin: 1 } });
  spTl.to(track, { x: () => (RTL ? 1 : -1) * dist(), ease: "none" }, 0)
      .to("#spBar", { scaleX: 1, ease: "none" }, 0)
      .fromTo(".sp-gym", { xPercent: -50 + (RTL ? -8 : 8) }, { xPercent: -50 + (RTL ? 8 : -8), ease: "none" }, 0);
  $$(".sp img").forEach(img => spTl.fromTo(img, { xPercent: RTL ? -6 : 6 }, { xPercent: RTL ? 6 : -6, ease: "none" }, 0));

  /* ---------- COACHES ---------- */
  gsap.from(".co", { y: 70, opacity: 0, stagger: .08, duration: .9, ease: "power3.out", scrollTrigger: { trigger: "#coGrid", start: "top 80%" } });

  /* ---------- STARZ ---------- */
  gsap.from(".sz-copy", { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".starz", start: "top 70%" } });
  gsap.from(".sz-cards figure", { y: 120, opacity: 0, stagger: .1, duration: 1.1, ease: "back.out(1.5)", ...handoff, scrollTrigger: { trigger: "#szCards", start: "top 80%" } });

  /* ---------- ACADEMY ---------- */
  gsap.from(".ac-photo img", { clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".ac-card", start: "top 75%" } });
  gsap.from(".ac-v", { yPercent: 60, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".ac-card", start: "top 70%" } });
  const ptW = () => pt.scrollWidth / 4;
  gsap.to(pt, { x: () => -ptW(), duration: 24, ease: "none", repeat: -1, modifiers: { x: gsap.utils.unitize(x => parseFloat(x) % ptW()) } });

  /* ---------- RETREAT ---------- */
  gsap.from(".rt-panel", { y: 80, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".retreat", start: "top 60%" } });
  gsap.from(".rt-list li", { x: RTL ? -30 : 30, opacity: 0, stagger: .1, duration: .8, scrollTrigger: { trigger: ".rt-list", start: "top 88%" } });

  /* ---------- BMI + branches ---------- */
  gsap.from(".bm-card", { y: 80, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".bm-card", start: "top 85%" } });
  gsap.from(".brc", { y: 70, opacity: 0, stagger: .12, duration: 1, ease: "power3.out", ...handoff, scrollTrigger: { trigger: ".br-row", start: "top 85%" } });

  /* ---------- FOOTER ---------- */
  gsap.from("#ftMark", { yPercent: 50, opacity: 0, duration: 1.2, ease: "power4.out", scrollTrigger: { trigger: ".foot", start: "top 80%" } });
  gsap.from(".ft-dots i", { y: -120, opacity: 0, stagger: .12, duration: 1, ease: "bounce.out", scrollTrigger: { trigger: ".foot", start: "top 70%" } });

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener("load", () => ScrollTrigger.refresh());
})();
