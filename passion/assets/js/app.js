(() => {
"use strict";
const D = window.PC;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
let L = "ar";
const t2 = (ar, en) => (L === "ar" ? ar : en);

/* ---------- i18n ---------- */
const T = {
  skip: ["تجاوز إلى المحتوى", "Skip to content"],
  n1: ["رحلتك", "Your journey"], n2: ["الأقسام", "Departments"], n3: ["الأطباء", "Doctors"], n4: ["المكان", "The clinic"], n5: ["الموقع والساعات", "Location & hours"],
  cta: ["احجز موعدك", "Book a visit"],
  h_eye: ["مركز جراحة اليوم الواحد · حي العليا، الرياض", "Day-surgery centre · Al Olaya, Riyadh"],
  h_t: ["لمسة جمال بشغف", "A touch of beauty, with passion"],
  h_lead: ["جراحة التجميل، والجلدية والليزر، والعناية بالبشرة، والتغذية، والتجميل النسائي — في مكان واحد يجتمع فيه الطب التجميلي مع تجربة ضيافة راقية.",
    "Plastic surgery, dermatology & laser, skincare, nutrition and women's cosmetic care — in one place where aesthetic medicine meets refined hospitality."],
  h_b1: ["احجز استشارتك", "Book a consultation"], h_b2: ["اسأل مساعد باشن", "Ask the Passion assistant"],
  h_rev: ["1,116 مراجعة على Google", "1,116 Google reviews"], h_f1: ["أقسام متخصصة", "specialised departments"], h_f2: ["طبيباً وأخصائية", "doctors & specialists"],
  h_cap: ["من داخل باشن كلينكس — العليا", "Inside Passion Clinics — Al Olaya"],
  j_eye: ["رحلتك تحت سقف واحد", "One roof, the whole journey"], j_t: ["قبل الإجراء، ويومه، وبعده", "Before, on the day, and after"],
  j_lead: ["أقسام باشن تغطي الرحلة كلها: من الاستشارة الفردية وخطة التغذية، إلى يوم الإجراء في مركز جراحة اليوم الواحد، إلى جلسات المتابعة بعده.",
    "Passion's departments cover the whole path: a one-to-one consultation and nutrition plan, the procedure day in a day-surgery centre, and follow-up sessions after."],
  s1_t: ["قبل: استشارة فردية وخطة واضحة", "Before: a one-to-one consultation and a clear plan"],
  s1_p: ["«نركز على الاستشارات الفردية لتقييم الأهداف والاحتياجات المحددة» — ويمكن البدء بتحليل البشرة، أو بخطة تغذية قبل العملية، أو باستشارة أونلاين عبر العيادة الإلكترونية.",
    "“We focus on individual consultations to assess specific goals and needs” — start with a skin analysis, a pre-op nutrition plan, or an online consultation through the E-Clinic."],
  s2_t: ["يوم الإجراء: مركز جراحة اليوم الواحد", "The day: a day-surgery centre"],
  s2_p: ["جراحات الوجه والقوام والثدي والتجميل النسائي، مع أجهزة مثل VASER وBodyTite وJ-Plasma وMicroAire كما يذكرها موقع العيادة.",
    "Face, body, breast and women's cosmetic procedures, with devices such as VASER, BodyTite, J-Plasma and MicroAire, as listed on the clinic's site."],
  s3_t: ["بعد: متابعة وتعافٍ في نفس المكان", "After: follow-up under the same roof"],
  s3_p: ["جلسات Drip بعد العمليات، والمساج الليمفاوي، وأنظمة التغذية بعد العملية، والمتابعة الدورية — أقسام قائمة داخل العيادة نفسها.",
    "Post-operative drips, lymphatic massage, post-op nutrition plans and regular follow-up — all departments inside the same clinic."],
  d_eye: ["الأقسام والخدمات", "Departments & services"], d_t: ["اختاري القسم، ثم الخدمة", "Pick a department, then a service"],
  d_lead: ["كل الخدمات المنشورة على موقع باشن، مرتبة حسب القسم، وكل خدمة لها زر حجز مباشر.", "Every service published on Passion's website, grouped by department, each with its own booking button."],
  dr_eye: ["الفريق الطبي", "Medical team"], dr_t: ["أطباء باشن", "Passion's doctors"],
  dr_lead: ["الأسماء والمؤهلات وسنوات الخبرة كما تنشرها ملفات الأطباء على موقع العيادة.", "Names, qualifications and years of experience as published on the clinic's doctor profiles."],
  dev_eye: ["من أجهزة العيادة", "Some of the clinic's devices"],
  p_eye: ["المكان", "The clinic"], p_t: ["«تجربة ضيافة راقية في بيئة صُممت لتلبي أعلى التوقعات»", "“Refined hospitality in a space designed to meet the highest expectations”"],
  p_lead: ["صور حقيقية من داخل العيادة في حي العليا.", "Real photos from inside the clinic in Al Olaya."],
  t_eye: ["من تقييمات Google", "From Google reviews"], t_sub: ["1,116 مراجعة · منها 923 بخمس نجوم", "1,116 reviews · 923 of them five-star"],
  ceo_q: ["«نؤمن بأن لكل شخص احتياجاته وأهدافه الخاصة، ولذلك نحرص على تقديم حلول علاجية وتجميلية متكاملة تجمع بين الخبرة الطبية، وأعلى معايير الجودة، وأحدث الابتكارات في عالم الطب التجميلي.»",
    "“We believe that every individual deserves a customized approach to care. By combining medical expertise with the latest advancements in aesthetic medicine, we deliver comprehensive solutions.”"],
  ceo_c: ["د. بشر الشنواني — الرئيس التنفيذي، من رسالته على موقع العيادة", "Dr. Bisher Alshanawani — CEO, from his message on the clinic's site"],
  b_eye: ["الحجز الإلكتروني · ClinicAI", "Online booking · ClinicAI"], b_t: ["احجزي موعدك من جوالك في أقل من دقيقة", "Book from your phone in under a minute"],
  b_lead: ["الخدمة ← الطبيب ← الوقت ← التأكيد، ثم تذكير على واتساب قبل الموعد. نموذج تجريبي: لا يُرسل أي بيانات.", "Service → doctor → time → confirm, then a WhatsApp reminder before the visit. Demo only: nothing is sent."],
  f_eye: ["أسئلة شائعة", "FAQ"], f_t: ["قبل أن تتصلي", "Before you call"],
  v_eye: ["الموقع وساعات العمل", "Location & hours"], v_t: ["باشن كلينكس — حي العليا", "Passion Clinics — Al Olaya"],
  v_addr: ["وادي الثمامة، العليا، الرياض 12214", "Wadi Al Thumamah, Al Olaya, Riyadh 12214"],
  v_note: ["ساعات العمل حسب خرائط Google · مدخل مناسب لأصحاب الكراسي المتحركة", "Hours as listed on Google Maps · Wheelchair-accessible entrance"],
  v_call: ["اتصل", "Call"], v_map: ["افتح في خرائط Google", "Open in Google Maps"],
  ft_tag: ["مركز جراحة اليوم الواحد — جراحة التجميل، جلدية وتجميل وليزر، التغذية، العناية بالبشرة، التجميل النسائي.", "Day-surgery centre — plastic surgery, dermatology & laser, nutrition, skincare, women's cosmetic care."],
  ft_c: ["تواصل", "Contact"], ft_l: ["روابط", "Links"], ft_s: ["تابعونا", "Follow"], ft_by: ["تصميم مقترح من مدى ديجيتال", "Proposed design by Mada Digital"],
  bot_fab: ["اسألي المساعد", "Ask the assistant"], bot_t: ["مساعد باشن", "Passion assistant"],
  bot_s: ["نموذج تجريبي · يجيب من معلومات العيادة المنشورة فقط", "Demo · answers only from the clinic's published info"], bot_ph: ["اكتبي سؤالك…", "Type your question…"]
};
Object.assign(T, {
  n0: ["الرئيسية", "Home"], n2: ["الخدمات", "Services"], n6: ["عن العيادة", "About"], n7: ["تواصل معنا", "Contact"],
  h_eye: ["العليا، الرياض", "Al Olaya, Riyadh"], h_t1: ["لمسة جمال", "A touch of beauty,"], h_t2: ["بشغف", "with passion"],
  h_b1: ["احجز موعدك", "Book a visit"],
  hd_n: ["د. بشر نورس الشنواني", "Dr. Bisher Nawras Alshanawani"], hd_t: ["استشاري جراحة التجميل · الرئيس التنفيذي", "Consultant Plastic Surgeon · CEO"],
  hs_t: ["مركز جراحة اليوم الواحد", "A day-surgery centre"],
  hs_p: ["جراحة التجميل، والجلدية والليزر، والعناية بالبشرة، والتغذية، والمساج، والتجميل النسائي — في مكان واحد يجتمع فيه الطب التجميلي مع تجربة ضيافة راقية.", "Plastic surgery, dermatology & laser, skincare, nutrition, massage and women's cosmetic care — in one place where aesthetic medicine meets refined hospitality."],
  hs_b: ["عرض خدمات العيادة", "View the clinic's services"], hs_h: ["أوقات العمل", "Opening hours"], hs_hv: ["السبت – الخميس: ٨ ص – ٩ م", "Sat – Thu: 8 AM – 9 PM"],
  v_call: ["اتصل بنا", "Call us"],
  hs_s: ["تقييم Google من 1,116 مراجعة", "Google rating from 1,116 reviews"], hs_ss: ["من خرائط Google", "From Google Maps"],
  i_big: ["تستقبل باشن مراجعيها ستة أيام في الأسبوع، من الثامنة صباحاً حتى التاسعة مساءً، وتجمع الاستشارة والإجراء والمتابعة تحت سقف واحد.", "Passion welcomes patients six days a week, 8 AM to 9 PM, with consultation, procedure and follow-up under one roof."],
  i_p: ["باشن كلينكس مركز جراحة اليوم الواحد في حي العليا بالرياض. يضم سبعة أقسام و٧٢ خدمة منشورة، وفريقاً من ١٤ طبيباً وأخصائية، ويقدّم استشارات أونلاين عبر العيادة الإلكترونية.", "Passion Clinics is a day-surgery centre in Al Olaya, Riyadh, with seven departments, 72 published services and a team of 14 doctors and specialists, plus online consultations through its E-Clinic."],
  c_hours: ["السبت – الخميس: ٨:٠٠ ص – ٩:٠٠ م · الجمعة مغلق", "Sat – Thu: 8:00 AM – 9:00 PM · Fri closed"], c_wc: ["مدخل مناسب لأصحاب الكراسي المتحركة", "Wheelchair-accessible entrance"],
  sv_eye: ["الأقسام الرئيسية", "Main departments"], sv_t: ["جراحة التجميل، والجلدية، والليزر، والتجميل النسائي", "Plastic surgery, dermatology, laser and women's cosmetic care"],
  sv_p: ["أربعة من أقسام باشن السبعة، ومعها التغذية والعناية بالبشرة والمساج. كل الخدمات أدناه منشورة على موقع العيادة.", "Four of Passion's seven departments, alongside nutrition, skincare and massage. Every service below is published on the clinic's site."],
  ex_t: ["جميع الخدمات", "All services"],
  nb_eye: ["باشن بالأرقام", "Passion in numbers"], nb_p: ["أرقام من ملف العيادة في خرائط Google ومن موقعها المنشور. لا تعبّر هذه الأرقام عن نتيجة علاج بعينه.", "Figures from the clinic's Google Maps profile and its published website. They do not describe the result of any treatment."],
  nb1: ["تقييم Google من ٥", "Google rating out of 5"], nb2: ["مراجعة على Google، منها 923 بخمس نجوم", "Google reviews, 923 of them five-star"], nb3: ["طبيباً وأخصائية بملفات منشورة", "doctors & specialists with published profiles"], nb4: ["خدمة منشورة في سبعة أقسام", "published services across seven departments"],
  ab_eye: ["من نحن", "About us"], ab_t: ["نبذة عن العيادة", "About the clinic"],
  ab_p1: ["في عالم يتطور فيه مفهوم الجمال باستمرار، تأتي باشن كلينيك لتقدم رؤية مختلفة، حيث يجتمع الطب التجميلي المتقدم مع تجربة ضيافة راقية في بيئة صُممت لتلبي أعلى التوقعات.", "As the standards of beauty continue to evolve, Passion Clinic redefines the aesthetic journey through a unique blend of medical excellence, innovation, and refined luxury."],
  ab_p2: ["رؤيتها أن تكون الوجهة الرائدة في المملكة في الجراحة التجميلية وطب الجلدية والتجميل والرعاية النسائية، ورسالتها رعاية تتمحور حول المراجع ضمن بيئة آمنة وإنسانية وأخلاقية.", "Its vision is to be Saudi Arabia's leading destination in plastic surgery, dermatology and aesthetics, and women's healthcare; its mission is patient-centred care in a safe, compassionate and ethical environment."],
  w1t: ["استشارة فردية", "One-to-one consultation"], w1p: ["«نركز على الاستشارات الفردية لتقييم الأهداف والاحتياجات المحددة».", "“We focus on individual consultations to assess specific goals and needs.”"],
  w2t: ["قبل الإجراء وبعده", "Before and after"], w2p: ["أنظمة تغذية قبل العمليات وبعدها، وDrip بعد العمليات، ومساج ليمفاوي.", "Pre- and post-op nutrition plans, post-op drips and lymphatic massage."],
  w3t: ["مؤهلات منشورة", "Published credentials"], w3p: ["بورد سعودي وعربي وألماني وأوروبي، وزمالات من كندا وأمريكا وفرنسا وكوريا، كما في ملفات الأطباء.", "Saudi, Arab, German and European boards, and fellowships from Canada, the US, France and Korea, as listed in the doctors' profiles."],
  w4t: ["العيادة الإلكترونية", "E-Clinic"], w4p: ["حجز استشارة أونلاين مع الأطباء من موقع العيادة.", "Book an online consultation with the doctors from the clinic's site."],
  ab_chip: ["مركز جراحة اليوم الواحد", "Day-surgery centre"], ab_chip2: ["حي العليا، الرياض", "Al Olaya, Riyadh"],
  ceo_c: ["د. بشر الشنواني — الرئيس التنفيذي، من رسالته على موقع العيادة", "Dr. Bisher Alshanawani — CEO, from his message on the clinic's site"],
  tc_eye: ["في العيادة", "In the clinic"], tc_t: ["التقنيات والأجهزة الطبية", "Technologies & equipment"],
  tc_p: ["من الأجهزة التي تذكرها صفحة «أجهزتنا» على موقع باشن، بوصف مختصر لكل جهاز.", "Devices listed on the “Our devices” page of Passion's website, each with a short description."],
  dr_lead: ["الأسماء والتخصصات وسنوات الخبرة كما تنشرها ملفات الأطباء على موقع العيادة.", "Names, specialties and years of experience as published on the clinic's doctor profiles."],
  s1_t: ["قبل: استشارة وخطة", "Before: consultation & plan"], s2_t: ["يوم الإجراء", "On the day"], s3_t: ["بعد: المتابعة", "After: follow-up"],
  s2_p: ["مركز جراحة اليوم الواحد: جراحات الوجه والقوام والثدي والتجميل النسائي، مع أجهزة مثل VASER وBodyTite وJ-Plasma وMicroAire كما يذكرها موقع العيادة.", "A day-surgery centre: face, body, breast and women's cosmetic procedures, with devices such as VASER, BodyTite, J-Plasma and MicroAire as listed on the clinic's site."],
  p_eye: ["المرافق", "Facilities"], p_t: ["داخل باشن كلينكس", "Inside Passion Clinics"], p_lead: ["جولة قصيرة مركّبة من صور العيادة الحقيقية، ثم معرض المرافق.", "A short tour composed from the clinic's real photos, then the facility gallery."],
  film_cap: ["جولة في العيادة — مقطع مُركَّب من صور العيادة", "Clinic tour — composed from the clinic's photos"],
  f_eye: ["الأسئلة الشائعة", "FAQ"], f_p: ["أسئلة عن أوقات العمل والموقع والحجز والأقسام، بإجابات من معلومات العيادة المنشورة.", "Questions about hours, location, booking and departments, answered from the clinic's published information."],
  b_eye: ["المواعيد · ClinicAI", "Appointments · ClinicAI"], b_t: ["احجزي موعدك من جوالك", "Book from your phone"],
  v_map: ["فتح الموقع في خرائط Google", "Open in Google Maps"], v_note: ["ساعات العمل حسب خرائط Google", "Hours as listed on Google Maps"],
  so_eye: ["تابعونا", "Follow us"], so_t: ["مواقعنا على التواصل الاجتماعي", "Find us on social media"],
  so_p: ["حسابات باشن كلينكس على إنستقرام وتيك توك وإكس، وتقييمات المراجعين على Google.", "Passion Clinics on Instagram, TikTok and X, plus patient reviews on Google."],
  so_g: ["تقييمات Google", "Google reviews"], so_gs: ["4.4 · 1,116 مراجعة", "4.4 · 1,116 reviews"],
  ft_l: ["روابط", "Links"], ft_c: ["تواصل", "Contact"], note_ok: ["حسناً", "OK"]
});
const DEMO_BAR = ["نموذج تصميم مقترح من <b>مدى ديجيتال</b> — المحتوى والصور من موقع وحسابات باشن كلينكس، والمقطع مركّب منها، وبعض الصور توضيحية مولّدة. لا يجمع هذا النموذج أي بيانات صحية.", "Proposed design by <b>Mada Digital</b> — content and photos from Passion Clinics' website and accounts; the clip is composed from them, and some images are AI-generated illustrations. No health data is collected."];

function splitWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map(w => `<span class="w">${w}</span>`).join(" ");
}
function applyLang() {
  document.documentElement.lang = L;
  document.documentElement.dir = L === "ar" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach(el => { const v = T[el.dataset.i18n]; if (v) el.textContent = v[L === "ar" ? 0 : 1]; });
  $$("[data-i18n-ph]").forEach(el => { const v = T[el.dataset.i18nPh]; if (v) el.placeholder = v[L === "ar" ? 0 : 1]; });
  $("#demoText").innerHTML = DEMO_BAR[L === "ar" ? 0 : 1];
  $("#footNote").innerHTML = DEMO_BAR[L === "ar" ? 0 : 1];
  if (window.syncNote) syncNote();
  $$("[data-split]").forEach(splitWords);
  document.title = t2("باشن كلينكس | مركز جراحة اليوم الواحد للتجميل في العليا، الرياض", "Passion Clinics | Day-surgery aesthetic centre in Al Olaya, Riyadh");
  renderAll();
}

/* ---------- helpers ---------- */
const allServices = () => D.depts.flatMap(d => d.s.map((s, i) => ({ d, i, ar: s[0], en: s[1] })));
const docName = k => t2(D.docs[k].ar, D.docs[k].en);
const deptById = id => D.depts.find(d => d.id === id);
const FEM = ["mona", "sultana", "seba", "rama", "leena", "raghda", "asma"];

/* ---------- journey chips ---------- */
const JCHIPS = [
  [["تحليل البشرة", "Skin analysis"], ["أنظمة تغذية قبل العمليات", "Pre-op nutrition plans"], ["استشارات تجميلية نسائية", "Female cosmetic consultations"], ["العيادة الإلكترونية", "E-Clinic (online)"]],
  [["نحت الجسم 360", "Body Contouring 360"], ["شفط الدهون بالفيزر", "Vaser Liposuction"], ["تجميل الأنف الجراحي", "Surgical Rhinoplasty"], ["شد البطن", "Tummy tuck"]],
  [["Drip بعد العمليات", "Post-op recovery drip"], ["المساج الليمفاوي", "Lymphatic drainage"], ["تغذية بعد العملية", "Post-op nutrition"], ["المتابعة الدورية", "Regular follow-up"]]
];
function renderJourney() {
  $$("[data-chips]").forEach(ul => { ul.innerHTML = JCHIPS[+ul.dataset.chips].map(c => `<li>${t2(c[0], c[1])}</li>`).join(""); });
}

/* ---------- departments ---------- */
let curDept = "plastic";
function renderDepts() {
  $("#deptTabs").innerHTML = D.depts.map(d => `<button class="tab" role="tab" aria-selected="${d.id === curDept}" data-d="${d.id}">${t2(d.ar, d.en)}</button>`).join("");
  const d = deptById(curDept);
  $("#deptPanel").innerHTML = `
    <div class="dept__media"><div class="ph"><img src="assets/img/${d.img}" alt="" loading="lazy">${d.img.startsWith("gen/") ? `<span class="gen-tag">${t2("صورة توضيحية", "Illustrative")}</span>` : ""}</div>
      <div><p class="dept__count">${d.s.length} ${t2("خدمة", "services")}</p><h4>${t2(d.ar, d.en)}</h4><p>${t2(d.dAr, d.dEn)}</p></div></div>
    <ul class="svc">${d.s.map((s, i) => `<li><span>${t2(s[0], s[1])}</span><button type="button" data-book-svc="${d.id}:${i}">${t2("احجزي", "Book")}</button></li>`).join("")}</ul>`;
  if (!RM && window.gsap) gsap.from("#deptPanel .svc li", { y: 14, opacity: 0, duration: .45, stagger: .025, ease: "power2.out", clearProps: "all" });
}
$("#deptTabs").addEventListener("click", e => { const b = e.target.closest("[data-d]"); if (!b) return; curDept = b.dataset.d; renderDepts(); });
function goDept(id) { curDept = id; renderDepts(); scrollToEl("#explorer"); }
document.addEventListener("click", e => { const g = e.target.closest("[data-dept-go]"); if (!g) return; e.preventDefault(); if (g.dataset.deptGo === "all") { scrollToEl("#services"); return; } goDept(g.dataset.deptGo); const dd = e.target.closest(".dd"); if (dd) dd.classList.remove("is-open"); });

/* ---------- hero strips / tiles / service cards / menus ---------- */
const ICON = { plastic: "i-figure", derma: "i-drop", laser: "i-beam", women: "i-flower", nutrition: "i-leaf", massage: "i-hand", skin: "i-drop" };
const arrow = `<span class="go"><svg><use href="#i-arrow"/></svg></span>`;
function renderHeroBits() {
  $("#strips").innerHTML = ["plastic", "derma", "laser", "women"].map(id => { const d = deptById(id); return `<a class="strip" href="#services" data-dept-go="${id}"><svg><use href="#${ICON[id]}"/></svg><span>${t2(d.ar, d.en)}</span>${arrow}</a>`; }).join("");
  $("#tiles").innerHTML = ["nutrition", "skin", "massage"].map(id => { const d = deptById(id); return `<a class="tile" href="#services" data-dept-go="${id}"><img class="tile__bg" src="assets/img/${{ nutrition: "gen/nutrition.jpg", skin: "gen/skincare.jpg", massage: "gen/massage.jpg" }[id]}" alt="" loading="lazy"><h3><svg><use href="#${ICON[id]}"/></svg>${t2(d.ar, d.en)}</h3><small>${d.s.length} ${t2("خدمة", "services")}</small>${arrow}</a>`; }).join("")
    + `<a class="tile tile--all" href="#services" data-dept-go="all"><h3><svg><use href="#i-grid"/></svg>${t2("جميع الخدمات", "All services")}</h3><small>${allServices().length} ${t2("خدمة في 7 أقسام", "services in 7 departments")}</small>${arrow}</a>`;
  $("#svcCards").innerHTML = ["plastic", "derma", "laser", "women"].map(id => { const d = deptById(id); const img = { plastic: "gen/surgery-day.jpg", derma: "gen/skincare.jpg", laser: "gen/laser.jpg", women: "gen/women.jpg" }[id];
    return `<article class="panel svc-card"><div class="svc-card__ph"><img src="assets/img/${img}" alt="" loading="lazy"><span class="gen-tag">${t2("صورة توضيحية", "Illustrative")}</span><span class="badge"><b>${d.s.length}</b>${t2("خدمة منشورة", "published services")}</span></div>
      <div class="svc-card__b"><span class="ic"><svg><use href="#${ICON[id]}"/></svg></span><h3>${t2(d.ar, d.en)}</h3><p>${t2(d.dAr, d.dEn)}</p><button type="button" class="link" data-dept-go="${id}">${t2("تفاصيل الخدمة", "Service details")}<svg><use href="#i-arrow"/></svg></button></div></article>`; }).join("");
  $("#exCount").textContent = `(${allServices().length})`;
  const links = D.depts.map(d => `<a href="#services" data-dept-go="${d.id}">${t2(d.ar, d.en)}</a>`).join("");
  $("#ddMenu").innerHTML = links; $("#footDepts").innerHTML = links;
}
$(".dd__btn").addEventListener("click", e => { const dd = e.currentTarget.parentElement; dd.classList.toggle("is-open"); e.currentTarget.setAttribute("aria-expanded", dd.classList.contains("is-open")); });

/* ---------- doctors ---------- */
const GROUPS = [["all", "الكل", "All"], ["plastic", "جراحة التجميل", "Plastic surgery"], ["face", "الأنف والوجه", "Nose & face"], ["derma", "الجلدية والليزر", "Dermatology & laser"], ["women", "التجميل النسائي", "Women's care"], ["nutrition", "التغذية", "Nutrition"]];
let curGroup = "all";
function renderDocs() {
  $("#drFilters").innerHTML = GROUPS.map(g => `<button class="tab" aria-selected="${g[0] === curGroup}" data-g="${g[0]}">${t2(g[1], g[2])}</button>`).join("");
  $("#drRail").innerHTML = D.docOrder.map(k => {
    const d = D.docs[k];
    return `<article class="dr${curGroup !== "all" && d.g !== curGroup ? " is-hidden" : ""}">
      <img src="assets/img/dr/${k}.webp" alt="${t2(d.ar, d.en)}" loading="lazy" width="560" height="700">
      <div class="dr__b"><h3 class="dr__n">${t2(d.ar, d.en)}</h3><p class="dr__t">${t2(d.tAr, d.tEn)}</p><p class="dr__c">${t2(d.cAr, d.cEn)}</p>
      <div class="dr__y"><span>${t2("سنوات الخبرة", "Experience")}: <b class="num">+${d.y}</b></span><button type="button" data-book-doc="${k}">${t2("احجزي معه", "Book")}</button></div></div></article>`;
  }).join("");
  // feminine form for female doctors
  FEM.forEach(k => { const b = $(`[data-book-doc="${k}"]`); if (b && L === "ar") b.textContent = "احجزي معها"; });
}
$("#drFilters").addEventListener("click", e => { const b = e.target.closest("[data-g]"); if (!b) return; curGroup = b.dataset.g; renderDocs(); $("#drRail").scrollTo({ left: 0 }); });

/* ---------- devices / quotes / faq / hours ---------- */
function renderMisc() {
  $("#techCards").innerHTML = D.tech.map((x, i) => `<div class="panel tcard"><span class="ic"><svg><use href="#${["i-figure", "i-beam", "i-beam", "i-drop", "i-figure", "i-beam"][i]}"/></svg></span><h3>${x[0]}</h3><small>${t2(x[1], x[2])}</small><p>${t2(x[3], x[4])}</p></div>`).join("");
  const shown = D.tech.map(x => x[0]);
  $("#devChips").innerHTML = `<li style="border:0;background:none;font-family:inherit;color:var(--mute)">${t2("وأيضاً:", "Also:")}</li>` + D.devices.filter(x => !shown.includes(x)).map(x => `<li>${x}</li>`).join("");
  $("#quotes").innerHTML = D.quotes.map(q => `<div class="q"><p>«${t2(q[0], q[1])}»</p><small>${t2("من تقييمات Google", "From Google reviews")}${L === "en" ? " (translated)" : ""}</small></div>`).join("");
  const today = new Date().getDay(); // 0 Sun
  const idx = [6, 0, 1, 2, 3, 4, 5]; // our rows start Saturday
  $("#hours").innerHTML = D.hours.map((h, i) => `<tr class="${idx[i] === today ? "is-today" : ""}${i === 6 ? " is-closed" : ""}"><td>${t2(h[0], h[1])}</td><td>${t2(h[2], h[3])}</td></tr>`).join("");
  const FAQ = [
    [["ما ساعات العمل؟", "What are your hours?"], ["من السبت إلى الخميس، من ٨:٠٠ صباحاً إلى ٩:٠٠ مساءً، والجمعة مغلق (حسب خرائط Google).", "Saturday to Thursday, 8:00 AM to 9:00 PM; closed Friday (per Google Maps)."]],
    [["أين تقع العيادة؟", "Where is the clinic?"], ["وادي الثمامة، حي العليا، الرياض 12214 — رمز الموقع PM3H+MJ. المدخل مناسب لأصحاب الكراسي المتحركة.", "Wadi Al Thumamah, Al Olaya, Riyadh 12214 — plus code PM3H+MJ. The entrance is wheelchair accessible."]],
    [["هل يمكن الاستشارة أونلاين؟", "Can I consult online?"], ["نعم، يتيح موقع العيادة «العيادة الإلكترونية» لحجز استشارة أونلاين مع الأطباء.", "Yes — the clinic's website offers an “E-Clinic” for booking online consultations with the doctors."]],
    [["هل توجد تغذية قبل العملية وبعدها؟", "Is there nutrition support before and after surgery?"], ["نعم، قسم التغذية يقدم أنظمة تغذية قبل وبعد العمليات، وجلسات Drip بعد العمليات، مع أخصائية التغذية أ. أسماء الماوردي.", "Yes — the nutrition department offers pre- and post-operative nutrition plans and post-op drips, with nutritionist Ms. Asma Almawardi."]],
    [["من يقدم خدمات التجميل النسائي؟", "Who provides women's cosmetic care?"], ["د. سلطانة العنزي، استشارية نساء وولادة وتجميل نسائي، حاصلة على البورد السعودي والبورد العربي في النساء والولادة.", "Dr. Sultana Alenzi, Consultant OB/GYN & Cosmetic Gynecology, holding the Saudi and Arab Boards in obstetrics & gynecology."]],
    [["هل الأسعار منشورة؟", "Are prices published?"], ["الأسعار غير منشورة على موقع العيادة؛ يوضحها فريق الاستقبال على الرقم 920017232.", "Prices are not published on the clinic's site; reception can advise on 920017232."]]
  ];
  $("#faqList").innerHTML = FAQ.map((f, i) => `<div class="fq"><button type="button" aria-expanded="false" aria-controls="fa${i}">${t2(f[0][0], f[0][1])}</button><div class="fq__a" id="fa${i}"><p>${t2(f[1][0], f[1][1])}</p></div></div>`).join("");
}
$("#faqList").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const fq = b.parentElement, a = fq.querySelector(".fq__a"), open = !fq.classList.contains("is-open");
  fq.classList.toggle("is-open", open); b.setAttribute("aria-expanded", open);
  a.style.height = open ? a.scrollHeight + "px" : "0px";
  setTimeout(() => window.ScrollTrigger && ScrollTrigger.refresh(), 420);
});

/* ---------- BOOKING (demo, no network) ---------- */
const S = { step: 0, dept: null, svc: null, doc: null, day: null, slot: null, name: "", phone: "" };
const STEPS = [["الخدمة", "Service"], ["الطبيب", "Doctor"], ["الموعد", "Time"], ["بياناتك", "Details"], ["التأكيد", "Confirm"]];
const AR_DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"], EN_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const AR_M = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"], EN_M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const SLOTS = ["09:00", "10:30", "12:00", "13:30", "16:00", "17:30", "19:00", "20:00"];
function fmtSlot(s) { const [h, m] = s.split(":").map(Number); const ap = h < 12 ? t2("ص", "AM") : t2("م", "PM"); const hh = ((h + 11) % 12) + 1; return `${hh}:${String(m).padStart(2, "0")} ${ap}`; }
function days() { const out = []; const d = new Date(); d.setHours(12); while (out.length < 10) { d.setDate(d.getDate() + 1); if (d.getDay() !== 5) out.push(new Date(d)); } return out; }
function dayLabel(d, long) { return long ? `${t2(AR_DAYS[d.getDay()], EN_DAYS[d.getDay()])} ${d.getDate()} ${t2(AR_M[d.getMonth()], EN_M[d.getMonth()])}` : ""; }
function docsFor(id) { return deptById(id).docs; }
function svcName() { if (S.dept == null || S.svc == null) return "—"; const s = deptById(S.dept).s[S.svc]; return t2(s[0], s[1]); }
function docLabel() { if (!S.dept || S.doc == null) return "—"; return S.doc === "any" ? (docsFor(S.dept).length ? t2("أول طبيب متاح", "First available") : t2("فريق القسم", "Department team")) : docName(S.doc); }

function canNext() {
  return [S.dept && S.svc != null, S.doc != null, S.day != null && S.slot != null, S.name.trim().length > 1 && /^0?5\d{8}$/.test(S.phone.replace(/\s/g, "")), true][S.step];
}
function renderBook() {
  $("#bkSteps").innerHTML = STEPS.map((s, i) => `<li class="${i === S.step ? "is-on" : i < S.step ? "is-done" : ""}"><i>${i < S.step ? "✓" : i + 1}</i>${t2(s[0], s[1])}</li>`).join("");
  const body = $("#bkBody"); let h = "";
  if (S.step === 0) {
    h = `<h3>${t2("اختاري القسم", "Choose a department")}</h3><div class="opts">${D.depts.map(d => `<button type="button" class="opt" data-k="dept" data-v="${d.id}" aria-pressed="${S.dept === d.id}">${t2(d.ar, d.en)}</button>`).join("")}</div>`;
    if (S.dept) h += `<label class="lbl" for="svcSel">${t2("الخدمة", "Service")}</label><select id="svcSel"><option value="">${t2("اختاري الخدمة…", "Choose a service…")}</option>${deptById(S.dept).s.map((s, i) => `<option value="${i}" ${S.svc === i ? "selected" : ""}>${t2(s[0], s[1])}</option>`).join("")}</select>`;
  } else if (S.step === 1) {
    const ds = docsFor(S.dept);
    h = `<h3>${t2("اختاري الطبيب", "Choose a doctor")}</h3><div class="opts">` +
      `<button type="button" class="opt" data-k="doc" data-v="any" aria-pressed="${S.doc === "any"}"><span>${ds.length ? t2("أول طبيب متاح", "First available doctor") : t2("فريق القسم — يحدده الاستقبال", "Department team — assigned by reception")}</span></button>` +
      ds.map(k => `<button type="button" class="opt" data-k="doc" data-v="${k}" aria-pressed="${S.doc === k}"><img src="assets/img/dr/${k}.webp" alt=""><span>${docName(k)}<small>${t2(D.docs[k].tAr, D.docs[k].tEn)}</small></span></button>`).join("") + `</div>`;
  } else if (S.step === 2) {
    const ds = days();
    h = `<h3>${t2("اختاري اليوم والوقت", "Pick a day and time")}</h3><div class="days">${ds.map((d, i) => `<button type="button" class="day" data-k="day" data-v="${i}" aria-pressed="${S.day === i}">${t2(AR_DAYS[d.getDay()], EN_DAYS[d.getDay()])}<b>${d.getDate()}</b>${t2(AR_M[d.getMonth()], EN_M[d.getMonth()])}</button>`).join("")}</div>`;
    if (S.day != null) h += `<span class="lbl">${t2("الأوقات المتاحة", "Available times")}</span><div class="slots">${SLOTS.map((s, i) => { const off = (i + S.day * 3) % 5 === 0; return `<button type="button" class="slot" data-k="slot" data-v="${s}" ${off ? "disabled style='opacity:.35;text-decoration:line-through'" : ""} aria-pressed="${S.slot === s}">${fmtSlot(s)}</button>`; }).join("")}</div>`;
    h += `<p class="hint">${t2("أوقات توضيحية للنموذج — في المنصة الفعلية تُقرأ من جدول كل طبيب وساعات العمل. الجمعة مغلق.", "Illustrative times — in the live platform they come from each doctor's schedule and clinic hours. Closed Friday.")}</p>`;
  } else if (S.step === 3) {
    h = `<h3>${t2("بياناتك", "Your details")}</h3>
      <label class="field">${t2("الاسم", "Name")}<input id="fName" value="${S.name.replace(/"/g, "&quot;")}" autocomplete="off" placeholder="${t2("مثال: نورة", "e.g. Noura")}"></label>
      <label class="field">${t2("رقم الجوال (للتذكير على واتساب)", "Mobile (for the WhatsApp reminder)")}<input id="fPhone" inputmode="tel" dir="ltr" value="${S.phone}" autocomplete="off" placeholder="05XXXXXXXX"></label>
      <p class="hint">${t2("نموذج تجريبي: البيانات لا تُرسل ولا تُحفظ.", "Demo: nothing is sent or stored.")}</p>`;
  } else if (S.step === 4) {
    const d = days()[S.day];
    h = `<h3>${t2("راجعي الحجز", "Review your booking")}</h3>
      <dl class="rvw">${[[t2("الخدمة", "Service"), svcName()], [t2("الطبيب", "Doctor"), docLabel()], [t2("الموعد", "When"), `${dayLabel(d, 1)} · ${fmtSlot(S.slot)}`], [t2("الاسم", "Name"), S.name], [t2("الجوال", "Mobile"), `<bdi>${S.phone}</bdi>`]].map(r => `<div style="display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)"><dt style="color:var(--mute)">${r[0]}</dt><dd style="margin:0;font-weight:500;text-align:end">${r[1]}</dd></div>`).join("")}</dl>`;
  } else if (S.step === 5) {
    const d = days()[S.day], first = S.name.trim().split(/\s+/)[0];
    const prev = new Date(d); prev.setDate(prev.getDate() - 1);
    h = `<div class="done"><div>
      <p class="done__ok"><i>✓</i>${t2("تم تأكيد الحجز (نموذج تجريبي)", "Booking confirmed (demo)")}</p>
      <ul><li>${t2("ظهر الموعد في جدول الطبيب ولوحة الاستقبال فوراً.", "The visit appears instantly on the doctor's schedule and the reception board.")}</li>
      <li>${t2("أُنشئ ملف للمراجعة يحفظ الزيارات والملاحظات والمرفقات.", "A patient file is created for visits, notes and attachments.")}</li>
      <li>${t2("يُرسل تذكير واتساب قبل الموعد بمدة تحددها العيادة.", "A WhatsApp reminder goes out before the visit, at a lead time the clinic sets.")}</li></ul>
      <div class="board"><div class="board__h"><span>${t2("لوحة الاستقبال", "Reception board")}</span><span>${dayLabel(d, 1)}</span></div>
        <div class="board__r is-new"><b>${fmtSlot(S.slot)}</b><span>${first} · ${svcName()}<br><small style="color:var(--mute)">${docLabel()}</small></span><span class="tag">${t2("جديد · أونلاين", "New · online")}</span></div>
      </div>
      <div class="bk__nav"><button type="button" class="pill pill--line pill--sm" data-act="reset">${t2("حجز جديد", "New booking")}</button></div>
    </div>
    <div><div class="phone"><div class="phone__s">
      <div class="wa-h"><img src="assets/img/favicon.png" alt=""><div>${t2("باشن كلينكس", "Passion Clinics")}<small>${t2("حساب أعمال", "Business account")}</small></div></div>
      <div class="wa-b">
        <div class="bub">${t2(`أهلاً ${first} 🌸\nتم تأكيد موعدك في باشن كلينكس:\n${svcName()}\n${dayLabel(d, 1)} — ${fmtSlot(S.slot)}\n${docLabel()}`, `Hi ${first} 🌸\nYour visit at Passion Clinics is confirmed:\n${svcName()}\n${dayLabel(d, 1)} — ${fmtSlot(S.slot)}\n${docLabel()}`).replace(/\n/g, "<br>")}<small>${t2("الآن", "now")}</small></div>
        <div class="bub"><b>${t2("تذكير واتساب", "WhatsApp reminder")}</b> · ${t2(`موعدك غداً ${fmtSlot(S.slot)}. العنوان: وادي الثمامة، العليا.`, `Your visit is tomorrow at ${fmtSlot(S.slot)}. Address: Wadi Al Thumamah, Al Olaya.`)}
          <div class="wa-btns"><span>${t2("تأكيد الحضور", "Confirm")}</span><span>${t2("تغيير الموعد", "Reschedule")}</span><span>${t2("الموقع", "Location")}</span></div><small>${dayLabel(prev, 1)}</small></div>
        <div class="bub bub--me">${t2("تأكيد الحضور ✓", "Confirm ✓")}<small>✓✓</small></div>
      </div></div></div><p class="mock">${t2("تذكير واتساب — شكل توضيحي", "WhatsApp reminder — mock")}</p></div></div>`;
  }
  if (S.step < 5) h += `<div class="bk__nav">${S.step > 0 ? `<button type="button" class="pill pill--line pill--sm" data-act="back">${t2("رجوع", "Back")}</button>` : "<span></span>"}<button type="button" class="pill pill--dark pill--sm" data-act="next" ${canNext() ? "" : "disabled"}>${S.step === 4 ? t2("تأكيد الحجز", "Confirm booking") : t2("التالي", "Next")}</button></div>`;
  body.innerHTML = h;
  const d = S.day != null ? days()[S.day] : null;
  $("#bkSum").innerHTML = `<h4>${t2("ملخص الحجز", "Summary")}</h4><dl>
    <div><dt>${t2("القسم", "Department")}</dt><dd>${S.dept ? t2(deptById(S.dept).ar, deptById(S.dept).en) : "—"}</dd></div>
    <div><dt>${t2("الخدمة", "Service")}</dt><dd>${svcName()}</dd></div>
    <div><dt>${t2("الطبيب", "Doctor")}</dt><dd>${docLabel()}</dd></div>
    <div><dt>${t2("الموعد", "When")}</dt><dd>${d ? dayLabel(d, 1) + (S.slot ? " · " + fmtSlot(S.slot) : "") : "—"}</dd></div></dl>
    <p class="demo">${t2("منصة ClinicAI من مدى ديجيتال: صفحة حجز مربوطة بجدول كل طبيب، وتذكير واتساب، وملف لكل مراجع. نموذج تجريبي لا يرسل أي بيانات.", "Mada Digital's ClinicAI: booking tied to each doctor's schedule, WhatsApp reminders and a file per patient. Demo — nothing is sent.")}</p>`;
}
const bk = $("#bk");
bk.addEventListener("click", e => {
  const o = e.target.closest("[data-k]");
  if (o && !o.disabled) {
    const k = o.dataset.k, v = o.dataset.v;
    if (k === "dept") { if (S.dept !== v) { S.dept = v; S.svc = null; S.doc = null; } }
    if (k === "doc") S.doc = v;
    if (k === "day") { S.day = +v; S.slot = null; }
    if (k === "slot") S.slot = v;
    renderBook(); return;
  }
  const a = e.target.closest("[data-act]"); if (!a) return;
  if (a.dataset.act === "next" && canNext()) S.step++;
  if (a.dataset.act === "back") S.step--;
  if (a.dataset.act === "reset") Object.assign(S, { step: 0, dept: null, svc: null, doc: null, day: null, slot: null, name: "", phone: "" });
  renderBook();
  const top = $("#book").getBoundingClientRect().top;
  if (top < -200) scrollToEl("#bk");
});
bk.addEventListener("change", e => { if (e.target.id === "svcSel") { S.svc = e.target.value === "" ? null : +e.target.value; renderBook(); } });
bk.addEventListener("input", e => {
  if (e.target.id === "fName") S.name = e.target.value;
  if (e.target.id === "fPhone") S.phone = e.target.value;
  const n = $("[data-act=next]", bk); if (n) n.disabled = !canNext();
});
function startBooking(deptId, svcIdx, doc) {
  Object.assign(S, { step: 0, dept: deptId || null, svc: svcIdx ?? null, doc: doc || null, day: null, slot: null });
  if (S.dept && S.svc != null) S.step = 1;
  if (S.step === 1 && S.doc) S.step = 2;
  renderBook(); scrollToEl("#book");
}
document.addEventListener("click", e => {
  const s = e.target.closest("[data-book-svc]");
  if (s) { const [d, i] = s.dataset.bookSvc.split(":"); startBooking(d, +i); return; }
  const dr = e.target.closest("[data-book-doc]");
  if (dr) {
    const k = dr.dataset.bookDoc, dept = D.depts.find(d => d.docs.includes(k));
    Object.assign(S, { step: 0, dept: dept.id, svc: null, doc: k, day: null, slot: null }); renderBook(); scrollToEl("#book");
  }
});

/* ---------- ASSISTANT (scripted) ---------- */
const norm = s => s.toLowerCase().replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/(^|\s)ال/g, "$1");
const bot = $("#bot"), log = $("#botLog");
let greeted = false;
function say(html, who = "bot") {
  const m = document.createElement("div"); m.className = "msg msg--" + who; m.innerHTML = html; log.appendChild(m); log.scrollTop = log.scrollHeight;
}
function botReply(html) {
  const ty = document.createElement("div"); ty.className = "msg msg--bot typing"; ty.innerHTML = "<i></i><i></i><i></i>"; log.appendChild(ty); log.scrollTop = log.scrollHeight;
  setTimeout(() => { ty.remove(); say(html); }, RM ? 0 : 550);
}
const CHIPS = [["hours", "ساعات العمل", "Hours"], ["where", "العنوان", "Address"], ["depts", "الأقسام", "Departments"], ["docs", "الأطباء", "Doctors"], ["price", "الأسعار", "Prices"], ["online", "استشارة أونلاين", "Online consult"], ["book", "احجزي موعد", "Book a visit"]];
function renderBotChips() { $("#botChips").innerHTML = CHIPS.map(c => `<button type="button" data-q="${c[0]}">${t2(c[1], c[2])}</button>`).join(""); }
function answer(intent, raw) {
  const goBook = (lbl, attr = "") => `<button type="button" class="go" ${attr || "data-go-book"}>${lbl}</button>`;
  switch (intent) {
    case "hours": return t2("ساعات العمل حسب خرائط Google:\nالسبت – الخميس: ٨:٠٠ ص – ٩:٠٠ م\nالجمعة: مغلق", "Hours per Google Maps:\nSat – Thu: 8:00 AM – 9:00 PM\nFriday: closed");
    case "where": return t2(`وادي الثمامة، حي العليا، الرياض 12214 (PM3H+MJ).\n<a href="${D.maps}" target="_blank" rel="noopener">افتحي الموقع في خرائط Google</a>`, `Wadi Al Thumamah, Al Olaya, Riyadh 12214 (PM3H+MJ).\n<a href="${D.maps}" target="_blank" rel="noopener">Open in Google Maps</a>`);
    case "depts": return t2("أقسام باشن السبعة:\n", "Passion's seven departments:\n") + D.depts.map(d => "• " + t2(d.ar, d.en) + ` (${d.s.length})`).join("\n") + "\n" + goBook(t2("تصفحي الخدمات", "Browse services"), 'data-go="#departments"');
    case "docs": return t2("في باشن 14 من الأطباء والأخصائيين: جراحو تجميل، وطبيبات جلدية، واستشارية نساء وتجميل نسائي، وأخصائية تغذية.", "Passion has 14 doctors and specialists: plastic surgeons, dermatologists, a consultant in cosmetic gynecology and a nutritionist.") + "\n" + goBook(t2("شاهدي الأطباء", "See the doctors"), 'data-go="#doctors"');
    case "price": return t2("الأسعار غير منشورة على موقع العيادة، فلا أستطيع ذكر سعر. فريق الاستقبال يوضحها على <a href=\"tel:920017232\">920017232</a>.", "Prices aren't published on the clinic's site, so I can't quote one. Reception can advise on <a href=\"tel:920017232\">920017232</a>.");
    case "online": return t2("نعم، موقع العيادة فيه «العيادة الإلكترونية» لحجز استشارة أونلاين مع الأطباء.", "Yes — the clinic's site has an “E-Clinic” for online consultations with the doctors.");
    case "book": return t2("أكيد! اختاري الخدمة والطبيب والوقت، ويصلك تذكير على واتساب.", "Sure! Pick the service, doctor and time, and you'll get a WhatsApp reminder.") + "\n" + goBook(t2("ابدئي الحجز", "Start booking"));
    case "phone": return t2(`الرقم الموحد: <a href="tel:920017232">920017232</a>\nالبريد: ${D.email}`, `Unified number: <a href="tel:920017232">920017232</a>\nEmail: ${D.email}`);
  }
  // service / doctor search
  const q = norm(raw || "");
  const GEN = ["دكتور", "دكتوره", "طبيب", "طبيبه", "عندكم", "ابغي", "ابي", "هل", "يوجد", "عن", "the", "and", "for", "doctor"];
  const words = q.split(/[\s،,؟?.!]+/).filter(w => w.length > 2 && !GEN.includes(w));
  const dk = Object.keys(D.docs).find(k => words.some(w => norm(D.docs[k].ar).split(/\s+/).some(p => p.length > 2 && p.startsWith(w)) || D.docs[k].en.toLowerCase().split(/\s+/).some(p => p.length > 2 && p.startsWith(w))));
  if (dk) {
    const d = D.docs[dk];
    return `<b>${t2(d.ar, d.en)}</b>\n${t2(d.tAr, d.tEn)} · +${d.y} ${t2("سنة خبرة", "yrs")}\n${t2(d.cAr, d.cEn)}\n` + goBook(t2(FEM.includes(dk) ? "احجزي معها" : "احجزي معه", "Book"), `data-book-doc="${dk}"`);
  }
  const hits = allServices().filter(s => words.some(w => norm(s.ar).includes(w) || s.en.toLowerCase().includes(w))).slice(0, 4);
  if (hits.length) return t2("نعم، هذه خدمات منشورة لدى باشن:\n", "Yes, these are on Passion's service list:\n") + hits.map(s => `• ${t2(s.ar, s.en)} — ${t2(s.d.ar, s.d.en)} <button type="button" class="go" data-book-svc="${s.d.id}:${s.i}">${t2("احجزي", "Book")}</button>`).join("\n");
  return t2("ما عندي معلومة مؤكدة عن هذا من موقع العيادة. تقدرين تسألين عن الساعات، العنوان، الأقسام، الأطباء، أو تتصلين على <a href=\"tel:920017232\">920017232</a>.", "I don't have confirmed info on that from the clinic's site. Ask about hours, address, departments or doctors — or call <a href=\"tel:920017232\">920017232</a>.");
}
function detect(raw) {
  const q = norm(raw);
  if (/ساع|دوام|متي تفتح|مفتوح|hour|open/.test(q)) return "hours";
  if (/عنوان|موقع|وين|مكان|خريط|where|address|locat/.test(q)) return "where";
  if (/سعر|اسعار|بكم|كم سعر|تكلف|price|cost/.test(q)) return "price";
  if (/اونلاين|عن بعد|الكترون|online|e-clinic/.test(q)) return "online";
  if (/حجز|احجز|موعد|book|appoint/.test(q)) return "book";
  if (/رقم|اتصال|هاتف|جوال|phone|call|whats|واتس/.test(q)) return "phone";
  if (/^(اقسام|قسم|خدمات|departments?|services?)$/.test(q.trim())) return "depts";
  if (/^(اطباء|دكاتره|دكتور|doctors?)$/.test(q.trim())) return "docs";
  return null;
}
function ask(raw, intent) {
  say(raw.replace(/</g, "&lt;"), "me");
  botReply(answer(intent || detect(raw), raw));
}
function openBot() {
  bot.hidden = false; $("#botFab").style.display = "none";
  if (!greeted) { greeted = true; say(t2("أهلاً بك في باشن كلينكس 🌸\nأنا مساعد تجريبي أجيب من معلومات العيادة المنشورة فقط. كيف أقدر أساعدك؟", "Welcome to Passion Clinics 🌸\nI'm a demo assistant answering only from the clinic's published info. How can I help?")); }
  if (!matchMedia("(max-width:480px)").matches) setTimeout(() => $("#botInput").focus(), 50);
}
function closeBot() { bot.hidden = true; $("#botFab").style.display = ""; }
/* assistant button: hidden while the hero is on screen */
(() => {
  const fab = $("#botFab"), hero = $(".hero");
  if (!hero || !("IntersectionObserver" in window)) { fab.classList.remove("is-away"); return; }
  new IntersectionObserver(([en]) => fab.classList.toggle("is-away", en.isIntersecting), { rootMargin: "0px 0px -35% 0px" }).observe(hero);
})();
/* demo notice: compact card, dismissed for the session; full line stays in the footer */
(() => {
  const note = $("#demoNote"), root = document.documentElement;
  let off = false; try { off = sessionStorage.getItem("pc_note") === "1"; } catch (e) {}
  window.syncNote = () => { root.style.setProperty("--noteh", note.hidden ? "0px" : (note.offsetHeight + 10) + "px"); };
  const hide = () => { note.hidden = true; try { sessionStorage.setItem("pc_note", "1"); } catch (e) {} syncNote(); };
  note.hidden = off; syncNote();
  $("#demoOk").addEventListener("click", hide); $("#demoX").addEventListener("click", hide);
  addEventListener("resize", syncNote);
})();
document.addEventListener("click", e => {
  if (e.target.closest("[data-open-bot]")) { openBot(); return; }
  const g = e.target.closest("[data-go-book]"); if (g) { closeIfMobile(); startBooking(); return; }
  const go = e.target.closest("[data-go]"); if (go) { closeIfMobile(); scrollToEl(go.dataset.go); return; }
  if (e.target.closest("#bot [data-book-svc], #bot [data-book-doc]")) closeIfMobile();
});
function closeIfMobile() { if (matchMedia("(max-width:900px)").matches) closeBot(); }
$("#botX").addEventListener("click", closeBot);
$("#botChips").addEventListener("click", e => { const b = e.target.closest("[data-q]"); if (b) ask(b.textContent, b.dataset.q); });
$("#botForm").addEventListener("submit", e => { e.preventDefault(); const v = $("#botInput").value.trim(); if (!v) return; $("#botInput").value = ""; ask(v); });

/* ---------- render all ---------- */
function renderAll() { renderHeroBits(); renderJourney(); renderDepts(); renderDocs(); renderMisc(); renderBook(); renderBotChips(); if (window.ScrollTrigger) ScrollTrigger.refresh(); }
$("#langBtn").addEventListener("click", () => { L = L === "ar" ? "en" : "ar"; applyLang(); });

/* ---------- scroll + motion ---------- */
let lenis = null;
function scrollToEl(sel) {
  const el = typeof sel === "string" ? $(sel) : sel; if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.1 }); else el.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
}
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute("href"); if (id.length < 2) { e.preventDefault(); lenis ? lenis.scrollTo(0) : scrollTo(0, 0); return; }
  const el = $(id); if (el) { e.preventDefault(); scrollToEl(el); }
});
const nav = $("#hdr");
const onScroll = () => nav.classList.toggle("is-solid", scrollY > 30);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

applyLang();

/* film: load when near, play/pause */
const film = $("#film"), filmWrap = film.parentElement;
function loadFilm() { const so = film.querySelector("source[data-src]"); if (so) { so.src = so.dataset.src; so.removeAttribute("data-src"); film.load(); } }
function playFilm() { loadFilm(); const p = film.play(); if (p && p.catch) p.catch(() => {}); filmWrap.classList.add("is-playing"); $("#filmBtn use").setAttribute("href", "#i-pause"); }
function pauseFilm() { film.pause(); filmWrap.classList.remove("is-playing"); $("#filmBtn use").setAttribute("href", "#i-play"); }
$("#filmBtn").addEventListener("click", () => film.paused ? playFilm() : pauseFilm());
if ("IntersectionObserver" in window) {
  new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { if (!RM) playFilm(); else loadFilm(); } else if (!film.paused) pauseFilm(); }), { rootMargin: "200px 0px" }).observe(filmWrap);
}

/* count-up */
function countUp(el) {
  const to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), sep = !!el.dataset.sep;
  const fmt = v => { const n = dec ? v.toFixed(dec) : Math.round(v).toString(); return sep ? n.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : n; };
  if (RM || !window.gsap) { el.textContent = fmt(to); return; }
  const o = { v: 0 }; gsap.to(o, { v: to, duration: 1.6, ease: "power2.out", onUpdate: () => el.textContent = fmt(o.v) });
}

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  if (!RM && window.Lenis) {
    lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  if (!RM) {
    gsap.from(".hero__main, .hero__side > *", { y: 26, opacity: 0, duration: .9, stagger: .08, ease: "power3.out" });
    gsap.from(".strip", { x: () => (L === "ar" ? 30 : -30), opacity: 0, duration: .8, stagger: .08, delay: .25, ease: "power3.out" });
    $$(".sh, .intro, .about__text, .about__media, .tech__head, .svc-cards, .tech__cards, .faq__card, .bk-card, .map-card, .soc-card, .film, .counters, .quotes").forEach(el => el.classList.add("rv"));
    $$(".step, .gallery figure, .why__c, .tile").forEach(el => el.classList.add("rv"));
  }
  ScrollTrigger.batch(".rv", { start: "top 88%", once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .8, stagger: .07, ease: "power3.out", overwrite: true }) });
  $$("[data-count]").forEach(el => ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => countUp(el) }));
  addEventListener("load", () => ScrollTrigger.refresh());
} else { $$(".rv").forEach(el => { el.style.opacity = 1; el.style.transform = "none"; }); }
})();
