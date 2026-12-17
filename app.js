// Portfolio v4 — bilingual EN/AR (full RTL flip), scroll reveals, count-ups,
// card spotlight, screenshot lightbox. No dependencies.
const AR = {
  skip: 'انتقل إلى المشاريع',
  brand: 'أحمد هاشم',
  nav_work: 'أعمالي', nav_about: 'عني', nav_skills: 'المهارات', nav_cv: 'السيرة', nav_contact: 'تواصل',
  cv_eyebrow: 'السيرة الذاتية', cv_title: 'سيرتي الذاتية في صفحة واحدة.',
  cv_sub: 'المشاريع والمهارات والخبرة بتنسيق واضح يناسب أنظمة فرز السير الذاتية (ATS). اعرضها بالحجم الكامل، أو حمّلها بصيغة PDF.',
  cv_m1: 'صفحة واحدة', cv_m2: 'متوافقة مع ATS', cv_m3: 'PDF · بالإنجليزية', cv_dl: 'حمّل السيرة الذاتية (PDF)', cv_view: 'اعرضها بالحجم الكامل',
  hero_pill: '<b>أحمد محمد هاشم</b> · متاح لوظائف هندسة البرمجيات',
  h1_a: 'أبني الأنظمة',
  h1_b: 'التي <em>تُدار بها</em> الأعمال.',
  hero_sub: 'مهندس برمجيات — أنظمة محاسبة وتشغيل، وتطبيقات ويب عربية أولاً، وتطبيقات Flutter والأنظمة الخلفية وراءها. تصميمٌ وتأمينٌ واختبارٌ وإطلاقٌ من البداية حتى النهاية.',
  cta_work: 'شاهد أعمالي', cta_email: 'راسلني', cta_cv: 'حمّل السيرة الذاتية', cta_wa: 'واتساب', wa_chat: 'كلّمني على واتساب',
  photo_tag: 'صلالة، عُمان',
  hero_lang: 'كل الواجهات بالعربية والإنجليزية، ومن اليمين لليسار من اليوم الأول',
  st_1: 'أنظمة صممتها وبنيتها', st_2: 'لغات في بوابة موظفين واحدة', st_3: 'اختبار آلي لقواعد البيانات', st_4: 'تقييم الوصولية في Lighthouse',
  work_eyebrow: 'أعمال مختارة',
  work_title: 'أنظمة حقيقية، لمستخدمين حقيقيين.',
  work_sub: 'كل مشروع هنا بُني لأشخاص حقيقيين — شركات وعملاء ومجتمعات — وليس مجرد تمرين.',
  pill_dev: 'مشروع لعميل', pill_wip: 'قيد التطوير', pill_prod: 'في الإنتاج', pill_live: 'يعمل الآن', pill_grad: 'مشروع التخرج',
  p5_name: 'RED — نظام محاسبة عقارات',
  p5_desc: 'نظام محاسبي كامل بالقيد المزدوج لشركة إدارة عقارات في عُمان: دليل الحسابات، والبنايات والوحدات، والمستأجرين والملاك، وعمولات الإدارة، وترحيل القيود، وإقفال الفترات، والتقارير المالية. تُحفظ المبالغ كأعداد صحيحة بالبيسة العُمانية دون أي كسور تقريبية، ويمر كل تغيير مالي عبر دالة في قاعدة البيانات تتحقق من الصلاحية وتسجّله في سجل مراجعة لا يمكن تعديله أو حذفه.',
  p5_f1: 'محرك قيود مزدوجة مع فحص التوازن', p5_f2: 'ترقيم قيود آمن مع العمليات المتزامنة', p5_f3: 'فترات مقفولة وسجل مراجعة ثابت',
  p5_note: 'مستودع خاص بالعميل — لقطات من البرنامج الحقيقي ببيانات وهمية بالكامل.',
  p1_name: 'مطلوب — لوحة التشغيل وبوابة الموظفين',
  p1_desc: 'منصة تشغيل متكاملة لشركة خدمات تنظيف: الطلبات والعقود، وجدولة العمال، وتوجيه السائقين مع مراقبة سعة السيارات، والمدفوعات والاسترجاعات والتقارير المالية — إضافة إلى بوابة خدمة ذاتية للموظفين بـ 7 لغات يرى فيها كل عامل وسائق جدوله فقط. عربية أولاً، وRTL بالكامل، وقيد الاستخدام اليومي.',
  p1_f1: 'قيد الاستخدام اليومي في الإنتاج', p1_f2: 'بوابة موظفين للموبايل بـ 7 لغات (PWA)', p1_f3: 'الجدولة والتوجيه والمالية في مكان واحد',
  p1_note: 'مستودع خاص (إنتاج) — يسعدني استعراض الكود في المقابلة.',
  p6_name: 'RED — مخزن العمارات وطلبات الصيانة',
  p6_desc: 'منصة مخزن وطلبات داخلية لمحفظة من نحو 40 عمارة سكنية. يطلب موظفو العمارات المستلزمات — جديدة أو بديلة أو شراءً خارجياً — مع صور إثبات، وتسير الموافقات حسب الدور والعمارة: الموافقة تحجز من المخزون والصرف يخصم منه، ولا يستطيع أحد اعتماد طلبه بنفسه. ويتابع نظام الصيانة كل مهمة عبر خمس مراحل بالصور والأولوية والتحديث اللحظي، مع إيصالات PDF وتقارير لكل عمارة.',
  p6_f1: 'أمان على مستوى الصفوف حسب الدور والعمارة', p6_f2: 'حجز المخزون عند الموافقة وخصمه عند الصرف', p6_f3: 'نحو 500 اختبار لسير العمل في قاعدة البيانات',
  p6_note: 'مستودع خاص بالعميل — لقطات من البرنامج الحقيقي ببيانات وهمية بالكامل.',
  p4_name: 'معهد التقوى للتدريب — موقع ثنائي اللغة',
  p4_desc: 'موقع عربي أولاً بدعم RTL كامل لمعهد تدريب مرخّص في صلالة، بُني وسُلّم لعميل حقيقي. ثماني صفحات دورات تُولَّد من مصدر بيانات واحد ببايثون، ونموذج استفسار ثنائي اللغة بالتحقق من المدخلات، وتهيئة كاملة لمحركات البحث ببيانات schema.org. الصور والخطوط مستضافة ذاتياً، وسياسة أمان محتوى صارمة، و100/100 في Lighthouse للوصولية وأفضل الممارسات وSEO.',
  p4_f1: '100/100 في Lighthouse', p4_f2: 'صفحات تُولَّد من مصدر بيانات واحد', p4_f3: 'صفر طلبات لجهات خارجية',
  p4_link: 'زر الموقع',
  p2_name: 'بوت إدارة القيلدات على Discord مع لوحة تحكم ويب',
  p2_desc: 'منتج Discord متعدد المستأجرين يخدم عدة قيلدات: جدولة أحداث الحروب باستطلاعات تلقائية وتذكيرات حسب المنطقة الزمنية، وملفات اللاعبين ولوحة الصدارة، ولوحة تحكم ويب بتسجيل دخول Discord OAuth2 وجلسات موقّعة وتحديد معدل الطلبات واشتراكات مدفوعة.',
  p2_f1: 'متعدد المستأجرين، عدة قيلدات في آن واحد', p2_f2: 'لوحة تحكم OAuth2 بجلسات موقّعة', p2_f3: 'اشتراكات مدفوعة وتحديد معدل الطلبات',
  p2_note: 'مستودع خاص — بنيته ونشرته وأديره بمفردي.',
  p3_name: 'كشف وتتبع الأجسام في الوقت الفعلي',
  p3_desc: 'كشف وتتبع متعدد الأجسام في الوقت الفعلي: خادم استدلال YOLO + DeepSORT عبر FastAPI (بحاويات Docker ومنشور على Fly.io)، يستهلكه تطبيق Flutter — بمعرّفات تتبع ثابتة ورسم كامل لمسار الحركة.',
  p3_f1: 'معرّفات ثابتة عبر الإطارات', p3_f2: 'واجهة استدلال في Docker', p3_f3: 'تطبيق موبايل بـ Flutter',
  p3_link: 'شاهده على GitHub',
  about_eyebrow: 'عني',
  about_title: 'لقب مبتدئ، وعادات محترف.',
  about_body: 'مهندس برمجيات حاصل على بكالوريوس علوم الحاسب (جامعة MTI، 2025)، مقيم في صلالة، عُمان. أدير فعلياً أنظمة في بيئة الإنتاج بمستخدمين حقيقيين يومياً — منصة تشغيل للشركة التي أعمل بها، ومنتج Discord متعدد المستأجرين بنيته بمفردي — وأبني أنظمة محاسبة ومخازن متكاملة لشركة عقارات. أهتم بالصورة الكاملة: معمارية نظيفة، وأمان مُطبَّق بشكل صحيح، وواجهات عربية أولاً، وبرمجيات يستخدمها الناس فعلاً كل يوم.',
  pr1_t: 'الأمان في قاعدة البيانات', pr1_d: 'القواعد على الخادم — أمان على مستوى الصفوف ودوال تتحقق من الصلاحيات — وليس في المتصفح فقط.',
  pr2_t: 'عربي أولاً، فعلاً', pr2_d: 'من اليمين إلى اليسار منذ اليوم الأول، والإنجليزية بجانبها — لا ترجمة تُضاف في النهاية.',
  pr3_t: 'مختبَر من البداية حتى النهاية', pr3_d: 'اختبارات قاعدة بيانات واختبارات متصفح وتجربة على أجهزة حقيقية قبل أن يصل أي شيء إلى المستخدمين.',
  skills_eyebrow: 'الأدوات', skills_title: 'أدواتي في العمل.',
  sk_web: 'الويب', sk_backend: 'الخلفية والبيانات', sk_mobile: 'الموبايل', sk_other: 'النشر والاختبار', sk_rtl: 'RTL وتعدد اللغات',
  contact_eyebrow: 'تواصل',
  contact_title: 'لنبنِ شيئاً <em>حقيقياً.</em>',
  contact_body: 'متاح لوظائف هندسة البرمجيات والمشاريع الجادة.',
  copy: 'انسخ البريد',
  footer: '© 2026 أحمد محمد هاشم',
  to_top: 'إلى الأعلى ↑',
};
const AR_ARIA = {
  mock_acc_aria: 'رسم توضيحي لبرنامج المحاسبة ببيانات وهمية',
  mock_store_aria: 'رسم توضيحي لبرنامج المخزن والطلبات ببيانات وهمية',
  mock_track_aria: 'رسم توضيحي لمربعات الكشف ومسارات التتبع',
  close: 'إغلاق',
  wa_aria: 'تواصل على واتساب',
  cv_aria: 'افتح السيرة الذاتية بالحجم الكامل',
};
const MSG = { en: { copied: 'Email copied ✓', failed: 'Copy failed — select the address above' },
              ar: { copied: 'تم نسخ البريد ✓', failed: 'تعذّر النسخ — انسخ العنوان أعلاه' } };

const EN = {}, EN_ARIA = {};
document.querySelectorAll('[data-i18n]').forEach(el => { EN[el.dataset.i18n] = el.innerHTML; });
document.querySelectorAll('[data-i18n-aria]').forEach(el => { EN_ARIA[el.dataset.i18nAria] = el.getAttribute('aria-label'); });

const params = new URLSearchParams(location.search);
let lang = params.get('lang') || localStorage.getItem('pf_lang') || 'en';
const btn = document.getElementById('lang-toggle');

function apply() {
  const dict = lang === 'ar' ? AR : EN, aria = lang === 'ar' ? AR_ARIA : EN_ARIA;
  document.querySelectorAll('[data-i18n]').forEach(el => { const v = dict[el.dataset.i18n]; if (v !== undefined) el.innerHTML = v; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { const v = aria[el.dataset.i18nAria]; if (v) el.setAttribute('aria-label', v); });
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  btn.textContent = lang === 'ar' ? 'EN' : 'عربي';
  btn.setAttribute('aria-label', lang === 'ar' ? 'Switch language to English' : 'التبديل إلى العربية');
  const waText = lang === 'ar' ? 'مرحباً أحمد، اطّلعت على موقعك وأودّ التواصل معك.' : 'Hi Ahmed, I saw your portfolio and would like to talk.'
  document.querySelectorAll('.wa-link').forEach((l) => { l.href = `https://wa.me/96871226102?text=${encodeURIComponent(waText)}` })
  document.title = lang === 'ar' ? 'أحمد هاشم — مهندس برمجيات' : 'Ahmed Hashim — Software Engineer';
}
btn.addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('pf_lang', lang); apply(); });
apply();

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Staggered reveal on scroll.
document.querySelectorAll('.stats, .projects, .principles, .skills').forEach(group => {
  [...group.querySelectorAll(':scope > .reveal')].forEach((el, i) => el.style.setProperty('--d', `${Math.min(i, 5) * 0.08}s`));
});
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('in'));
setTimeout(() => document.querySelectorAll('.reveal:not(.in)').forEach(el => el.classList.add('in')), 2500);

// Count-up numbers.
const cio = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.to;
    if (reduce) return;
    const t0 = performance.now(), dur = 1400;
    const tick = t => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    el.textContent = '0'; requestAnimationFrame(tick);
    setTimeout(() => { el.textContent = to; }, dur + 200); // final value even if rAF is paused
  });
}, { threshold: 0.6 });
document.querySelectorAll('.count').forEach(el => cio.observe(el));

// Nav state, progress bar, active section.
const nav = document.querySelector('.nav'), bar = document.querySelector('.progress');
const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
let ticking = false;
function onScroll() {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  nav.classList.toggle('scrolled', y > 12);
  bar.style.setProperty('--p', h > 0 ? (y / h).toFixed(4) : 0);
  let cur = '';
  document.querySelectorAll('main section[id]').forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = s.id; });
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

// Cursor spotlight on project cards (pointer devices only).
if (!reduce && matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.proj').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

// Lightbox for screenshots and the CV (anything with data-full).
const lb = document.getElementById('lightbox'), lbImg = lb.querySelector('img');
document.querySelectorAll('[data-full]').forEach(s => s.addEventListener('click', () => {
  lbImg.src = s.dataset.full; lbImg.alt = s.dataset.alt || s.querySelector('img')?.alt || '';
  lb.classList.toggle('tall', s.dataset.full.includes('cv-')); lb.showModal();
}));
lb.querySelector('.lb-close').addEventListener('click', () => lb.close());
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });

// Copy email.
const toast = document.getElementById('toast');
document.getElementById('copy-email').addEventListener('click', async e => {
  try { await navigator.clipboard.writeText(e.currentTarget.dataset.email); toast.textContent = MSG[lang].copied; }
  catch { toast.textContent = MSG[lang].failed; }
  clearTimeout(toast._t); toast._t = setTimeout(() => { toast.textContent = ''; }, 2600);
});

// CV paper: tilts toward the pointer (pointer devices, motion allowed).
const paper = document.querySelector('.cv-paper');
if (paper && !reduce && matchMedia('(hover: hover)').matches) {
  paper.addEventListener('pointermove', e => {
    const r = paper.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    paper.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
    paper.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`);
  });
  paper.addEventListener('pointerleave', () => { paper.style.removeProperty('--rx'); paper.style.removeProperty('--ry'); });
}
