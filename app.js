(() => {
  "use strict";
  const S = window.SITE || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const safe = u => typeof u === "string" && /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(u.trim());
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };


  // ===== دوزبانه فارسی / English =====
  const I18N = {
    fa: {
      docTitle: "RASTIN DEV | راستین جهان‌بختی — طراح و توسعه‌دهنده ربات‌های تلگرام",
      docDesc: "راستین جهان‌بختی؛ طراحی ربات تلگرام اختصاصی، فروشگاهی، ثبت سفارش، پشتیبانی و مدیریت گروه و کانال.",
      skip: "رفتن به محتوا", logoAria: "RASTIN DEV — بازگشت به ابتدای صفحه", langAria: "تغییر زبان",
      navAria: "منوی اصلی", navAbout: "درباره", navSkills: "مهارت‌ها", navServices: "خدمات", navProjects: "نمونه‌کار", navContact: "تماس",
      menuOpen: "باز کردن منوی ناوبری", menuClose: "بستن منوی ناوبری",
      heroName: "راستین جهان‌بختی",
      heroRole: "طراح و توسعه‌دهنده <span>ربات‌های تلگرام</span>",
      heroLead: "ربات‌های اختصاصی می‌سازم که سفارش، پشتیبانی و مدیریت کسب‌وکار شما را ساده می‌کنند.",
      heroProjects: "مشاهده نمونه‌کارها", heroContact: "ارتباط با من",
      heroTagsAria: "حوزه‌های تخصصی", tag1: "ربات اختصاصی", tag2: "پنل مدیریت", tag3: "اتصال به دیتابیس",
      photoAlt: "تصویر راستین جهان‌بختی", statsAria: "آمار",
      stat1n: "۱۶+", stat1l: "مهارت تخصصی", stat2n: "۸", stat2l: "خدمت حرفه‌ای",
      stat3n: "۳", stat3l: "نمونه‌کار", stat4l: "پشتیبانی آنلاین",
      aboutTitle: "درباره من",
      aboutText: "طراح و توسعه‌دهنده ربات‌های تلگرام با تخصص در ساخت ربات‌های اختصاصی، فروشگاهی، ثبت سفارش، پشتیبانی و مدیریت گروه و کانال. مسلط به طراحی پنل مدیریت و اتصال ربات به دیتابیس، با تمرکز بر کیفیت، عملکرد و نیاز مشتری.",
      factName: "نام", factNameVal: "راستین جهان‌بختی", factLoc: "موقعیت", factLocVal: "سرخس، ایران",
      factEdu: "تحصیلات", factEduVal: "پایه نهم – در حال تحصیل", factLang: "زبان", factLangVal: "فارسی",
      factCollab: "همکاری", factCollabVal: "پروژه‌ای – امکان انجام روزانه یک پروژه",
      skillsTitle: "مهارت‌ها",
      skill1: "طراحی ربات تلگرام", skill2: "برنامه‌نویسی ربات تلگرام", skill3: "توسعه ربات اختصاصی", skill4: "ربات فروشگاهی",
      skill5: "ربات ثبت سفارش", skill6: "ربات پشتیبانی", skill7: "ربات آپلودر موزیک", skill8: "ربات مدیریت گروه",
      skill9: "ربات مدیریت کانال", skill10: "طراحی پنل مدیریت", skill11: "اتصال به دیتابیس", skill12: "مدیریت شبکه‌های اجتماعی",
      skill13: "ادمینی تلگرام", skill14: "ادمینی اینستاگرام", skill15: "پاسخگویی به مشتریان", skill16: "ثبت و درج محصولات",
      servicesTitle: "خدمات",
      serv1t: "طراحی ربات تلگرام اختصاصی", serv1p: "رباتی دقیقاً مطابق روند کار و نیاز شما.",
      serv2t: "ساخت ربات فروشگاهی", serv2p: "نمایش محصولات و دریافت سفارش داخل تلگرام.",
      serv3t: "ساخت ربات ثبت سفارش", serv3p: "فرم سفارش مرحله‌به‌مرحله و اطلاع‌رسانی به مدیر.",
      serv4t: "طراحی ربات پشتیبانی", serv4p: "پیام‌های مشتریان، مرتب و در یک جا.",
      serv5t: "ساخت ربات مدیریت گروه و کانال", serv5p: "قوانین، ضداسپم و انتشار زمان‌بندی‌شده.",
      serv6t: "طراحی پنل مدیریت", serv6p: "کنترل محصولات، کاربران و سفارش‌ها.",
      serv7t: "اتصال ربات به دیتابیس", serv7p: "ذخیرهٔ امن و منظم اطلاعات.",
      serv8t: "اتوماسیون و مدیریت خدمات", serv8p: "کارهای تکراری را به ربات بسپارید.",
      projectsTitle: "نمونه‌کارها",
      projectsNote: "کارت‌های دارای برچسب «نمونه» پروژهٔ انجام‌شده نیستند.",
      projectsNoJs: "برای دیدن نمونه‌کارها جاوااسکریپت را فعال کنید.",
      sample: "نمونه", viewProject: "مشاهده پروژه", projectSoon: "لینک پروژه: به‌زودی",
      noProjects: "نمونه‌کاری برای نمایش ثبت نشده است.",
      contactTitle: "ارتباط با من",
      contactLead: "ایده‌ات را بگو تا درباره ساخت ربات آن صحبت کنیم.",
      socialAria: "راه‌های ارتباطی",
      c1b: "تلگرام اصلی", c1s: "ورود به تلگرام", c1aria: "ارتباط در تلگرام با Dr Force",
      c2b: "پشتیبانی تلگرام", c2s: "ورود به تلگرام", c2aria: "ورود به پشتیبانی تلگرام",
      c3b: "پشتیبانی روبیکا", c3s: "ورود به روبیکا", c3aria: "ورود به پشتیبانی روبیکا",
      c4b: "پرامپت", c4s: "ورود به تلگرام", c4aria: "ارتباط در تلگرام برای پرامپت",
      c5b: "اینستاگرام", c5s: "مشاهده صفحه", c5aria: "ورود به اینستاگرام",
      c6b: "گیت‌هاب سازنده", c6s: "مشاهده پروفایل", c6aria: "ورود به گیت‌هاب سازنده",
      available: "آماده دریافت پروژه", unavailable: "فعلاً ظرفیت تکمیل است",
      linkMissing: "آدرس {name} هنوز ثبت نشده است.", telegramName: "تلگرام", instagramName: "اینستاگرام", contactName: "تماس",
      footerName: "راستین جهان‌بختی"
    },
    en: {
      docTitle: "RASTIN DEV | Rastin Jahanbakhti — Telegram Bot Designer & Developer",
      docDesc: "Rastin Jahanbakhti; custom Telegram bots for shops, orders, support, and group & channel management.",
      skip: "Skip to content", logoAria: "RASTIN DEV — back to top", langAria: "Change language",
      navAria: "Main menu", navAbout: "About", navSkills: "Skills", navServices: "Services", navProjects: "Projects", navContact: "Contact",
      menuOpen: "Open navigation menu", menuClose: "Close navigation menu",
      heroName: "Rastin Jahanbakhti",
      heroRole: "Designer & Developer of <span>Telegram Bots</span>",
      heroLead: "I build custom bots that simplify orders, support, and managing your business.",
      heroProjects: "View Projects", heroContact: "Contact Me",
      heroTagsAria: "Areas of expertise", tag1: "Custom Bots", tag2: "Admin Panel", tag3: "Database Integration",
      photoAlt: "Portrait of Rastin Jahanbakhti", statsAria: "Stats",
      stat1n: "16+", stat1l: "Specialized Skills", stat2n: "8", stat2l: "Professional Services",
      stat3n: "3", stat3l: "Projects", stat4l: "Online Support",
      aboutTitle: "About Me",
      aboutText: "Telegram bot designer and developer specializing in custom, shop, order, support, and group & channel management bots. Skilled in admin panel design and connecting bots to databases, with a focus on quality, performance, and client needs.",
      factName: "Name", factNameVal: "Rastin Jahanbakhti", factLoc: "Location", factLocVal: "Sarakhs, Iran",
      factEdu: "Education", factEduVal: "9th grade – currently studying", factLang: "Language", factLangVal: "Persian",
      factCollab: "Collaboration", factCollabVal: "Project-based – one project per day",
      skillsTitle: "Skills",
      skill1: "Telegram Bot Design", skill2: "Telegram Bot Programming", skill3: "Custom Bot Development", skill4: "Shop Bots",
      skill5: "Order Bots", skill6: "Support Bots", skill7: "Music Uploader Bots", skill8: "Group Manager Bots",
      skill9: "Channel Manager Bots", skill10: "Admin Panel Design", skill11: "Database Integration", skill12: "Social Media Management",
      skill13: "Telegram Admin", skill14: "Instagram Admin", skill15: "Customer Support", skill16: "Product Listing",
      servicesTitle: "Services",
      serv1t: "Custom Telegram Bot Design", serv1p: "A bot built exactly around your workflow and needs.",
      serv2t: "Shop Bot Development", serv2p: "Showcase products and take orders inside Telegram.",
      serv3t: "Order Bot Development", serv3p: "Step-by-step order forms with admin notifications.",
      serv4t: "Support Bot Design", serv4p: "Customer messages, organized in one place.",
      serv5t: "Group & Channel Manager Bots", serv5p: "Rules, anti-spam, and scheduled posting.",
      serv6t: "Admin Panel Design", serv6p: "Control products, users, and orders.",
      serv7t: "Bot Database Integration", serv7p: "Safe, organized data storage.",
      serv8t: "Automation & Service Management", serv8p: "Hand repetitive tasks over to a bot.",
      projectsTitle: "Projects",
      projectsNote: "Cards labeled “Sample” are not completed projects.",
      projectsNoJs: "Enable JavaScript to see the projects.",
      sample: "Sample", viewProject: "View Project", projectSoon: "Project link: coming soon",
      noProjects: "No projects to display yet.",
      contactTitle: "Contact Me",
      contactLead: "Tell me your idea and let's talk about building its bot.",
      socialAria: "Contact channels",
      c1b: "Main Telegram", c1s: "Open Telegram", c1aria: "Contact Dr Force on Telegram",
      c2b: "Telegram Support", c2s: "Open Telegram", c2aria: "Open Telegram support",
      c3b: "Rubika Support", c3s: "Open Rubika", c3aria: "Open Rubika support",
      c4b: "Prompt", c4s: "Open Telegram", c4aria: "Contact on Telegram for prompts",
      c5b: "Instagram", c5s: "View Page", c5aria: "Open Instagram",
      c6b: "Creator GitHub", c6s: "View Profile", c6aria: "Open the creator's GitHub",
      available: "Available for new projects", unavailable: "Currently fully booked",
      linkMissing: "The {name} address is not set yet.", telegramName: "Telegram", instagramName: "Instagram", contactName: "contact",
      footerName: "Rastin Jahanbakhti"
    }
  };
  let lang = "fa";
  try { if (localStorage.getItem("rastin-lang") === "en") lang = "en"; } catch (e) { /* حافظه در دسترس نیست */ }
  const t = key => (I18N[lang] && I18N[lang][key]) || I18N.fa[key] || key;
  const faNum = n => String(n).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);

  // اطلاعات متنی پیکربندی
  $$("[data-f]").forEach(d => {
    const v = S[d.dataset.f];
    const dd = $("dd", d);
    if (v && dd) dd.textContent = v;
    else d.remove();
  });

  // تصویر پروفایل (اولویت با نسخه داخلی، سپس فایل profile.jpg در صورت وجود)
  const photo = $("#photo");
  if (photo) {
    photo.addEventListener("error", () => photo.remove(), { once: true });
    if (window.RASTIN_ASSETS && window.RASTIN_ASSETS.profile) photo.src = window.RASTIN_ASSETS.profile;
  }

  // تصویرسازی برداری اختصاصی برای کارت‌هایی که تصویر ندارند
  const thumbArt = kind => {
    const svg = {
      shop: `<rect x="38" y="30" width="150" height="110" rx="14" fill="rgba(5,16,36,.85)" stroke="rgba(85,184,255,.35)"/><rect x="50" y="44" width="126" height="10" rx="5" fill="rgba(85,184,255,.22)"/><rect x="50" y="68" width="36" height="42" rx="8" fill="rgba(85,184,255,.18)"/><rect x="95" y="68" width="36" height="42" rx="8" fill="rgba(156,214,255,.26)"/><rect x="140" y="68" width="36" height="42" rx="8" fill="rgba(79,90,240,.28)"/><rect x="50" y="120" width="60" height="8" rx="4" fill="rgba(85,184,255,.45)"/>`,
      support: `<rect x="36" y="28" width="154" height="112" rx="14" fill="rgba(5,16,36,.85)" stroke="rgba(85,184,255,.35)"/><rect x="50" y="44" width="82" height="20" rx="10" fill="rgba(85,184,255,.28)"/><rect x="92" y="72" width="84" height="20" rx="10" fill="rgba(79,90,240,.35)"/><rect x="50" y="100" width="98" height="20" rx="10" fill="rgba(85,184,255,.2)"/>`,
      group: `<circle cx="80" cy="62" r="16" fill="rgba(85,184,255,.32)"/><circle cx="140" cy="62" r="16" fill="rgba(156,214,255,.24)"/><rect x="48" y="88" width="64" height="28" rx="14" fill="rgba(85,184,255,.22)"/><rect x="108" y="88" width="64" height="28" rx="14" fill="rgba(79,90,240,.28)"/><rect x="66" y="126" width="88" height="8" rx="4" fill="rgba(85,184,255,.35)"/>`
    }[kind] || "";
    return `<svg class="thumb-art" viewBox="0 0 225 165" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><circle cx="112" cy="82" r="74" fill="rgba(85,184,255,.06)"/>${svg}</svg>`;
  };

  const list = $("#list");
  let projectsRendered = false;
  function renderProjects() {
    if (!list) return;
    list.innerHTML = "";
    (S.projects || []).forEach((p, idx) => {
      if (!p) return;
      const title = (lang === "en" && p.titleEn) || p.title || "";
      const desc = (lang === "en" && p.descEn) || p.desc || "";
      const tech = (lang === "en" && Array.isArray(p.techEn) && p.techEn.length) ? p.techEn : (Array.isArray(p.tech) ? p.tech : []);
      const card = el("article", "glass card project-card tilt reveal");
      if (projectsRendered) card.classList.add("in", "done");
      const thumb = el("div", "thumb");
      thumb.innerHTML = thumbArt(idx === 0 ? "shop" : idx === 1 ? "support" : "group");
      if (p.image) {
        const img = el("img");
        img.loading = "lazy";
        img.decoding = "async";
        img.alt = title;
        img.onerror = () => img.remove();
        img.src = p.image;
        img.onload = () => thumb.replaceChildren(img);
        thumb.append(img);
      }
      const body = el("div", "project-body");
      if (p.sample) body.append(el("span", "badge", t("sample")));
      body.append(el("h3", "", title), el("p", "", desc));
      const tags = el("div", "tags");
      tech.forEach(x => tags.append(el("span", "", x)));
      body.append(tags);
      const foot = el("div", "project-foot");
      if (safe(p.link)) {
        const a = el("a", "btn glass", t("viewProject"));
        a.href = p.link.trim();
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        foot.append(a);
      } else {
        foot.append(el("small", "", t("projectSoon")));
      }
      body.append(foot);
      card.append(thumb, body);
      list.append(card);
      if (projectsRendered && !reduce && finePointer) bindTilt(card, 8, 11);
    });
    if (!list.children.length) list.append(el("p", "note", t("noProjects")));
    projectsRendered = true;
  }

  // وضعیت همکاری
  const st = $("#status");
  function renderStatus() {
    if (!st) return;
    st.textContent = S.available ? t("available") : t("unavailable");
    st.classList.toggle("off", !S.available);
  }

  // لینک‌های تماس (بدون آدرس جعلی؛ در صورت خالی بودن پیام صادقانه نمایش داده می‌شود)
  const linkNames = () => ({ telegram: t("telegramName"), instagram: t("instagramName") });
  $$("[data-link]").forEach(a => {
    const key = a.dataset.link;
    const url = S[key];
    if (safe(url)) {
      a.href = url.trim();
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    } else {
      a.href = "#contact";
      a.addEventListener("click", e => {
        e.preventDefault();
        const msg = $("#msg");
        if (msg) msg.textContent = t("linkMissing").replace("{name}", linkNames()[key] || t("contactName"));
      });
    }
  });

  // منوی موبایل
  const menuBtn = $("#menuBtn");
  const mainNav = $("#mainNav");
  const closeMenu = () => {
    if (!menuBtn || !mainNav) return;
    mainNav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", t("menuOpen"));
  };
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? t("menuClose") : t("menuOpen"));
    });
    $$("a", mainNav).forEach(a => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", e => { if (e.key === "Escape" && mainNav.classList.contains("open")) { closeMenu(); menuBtn.focus(); } });
    document.addEventListener("pointerdown", e => {
      if (!mainNav.classList.contains("open")) return;
      if (!mainNav.contains(e.target) && !menuBtn.contains(e.target)) closeMenu();
    });
    window.addEventListener("resize", () => { if (window.innerWidth > 820) closeMenu(); }, { passive: true });
  }

  // هایلایت لینک بخش فعال
  const links = $$("nav a[href^='#']");
  if ("IntersectionObserver" in window && links.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
        }
      });
    }, { rootMargin: "-40% 0px -52% 0px" });
    $$("main section").forEach(s => io.observe(s));
  }

  // اعمال زبان و منوی زبان شیشه‌ای
  const langBtn = $("#langBtn");
  const langMenu = $("#langMenu");
  const langCurrent = $("#langCurrent");
  function applyLang(next) {
    lang = next === "en" ? "en" : "fa";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
    document.title = t("docTitle");
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("docDesc"));
    $$("[data-i18n]").forEach(n => { n.textContent = t(n.dataset.i18n); });
    $$("[data-i18n-html]").forEach(n => { n.innerHTML = t(n.dataset.i18nHtml); });
    $$("[data-i18n-aria]").forEach(n => { n.setAttribute("aria-label", t(n.dataset.i18nAria)); });
    $$("[data-i18n-alt]").forEach(n => { n.setAttribute("alt", t(n.dataset.i18nAlt)); });
    $$("[data-num]").forEach(n => { const v = String(n.dataset.num).padStart(2, "0"); n.textContent = lang === "en" ? v : faNum(v); });
    if (langCurrent) langCurrent.textContent = lang === "en" ? "English" : "فارسی";
    $$(".lang-option").forEach(o => {
      const selected = o.dataset.lang === lang;
      o.setAttribute("aria-selected", String(selected));
      o.classList.toggle("selected", selected);
    });
    if (menuBtn && mainNav) menuBtn.setAttribute("aria-label", mainNav.classList.contains("open") ? t("menuClose") : t("menuOpen"));
    renderProjects();
    renderStatus();
    try { localStorage.setItem("rastin-lang", lang); } catch (e) { /* حافظه در دسترس نیست */ }
  }
  function closeLangMenu() {
    if (!langBtn || !langMenu) return;
    langMenu.hidden = true;
    langBtn.setAttribute("aria-expanded", "false");
  }
  if (langBtn && langMenu) {
    langBtn.addEventListener("click", e => {
      e.stopPropagation();
      const open = langMenu.hidden;
      langMenu.hidden = !open;
      langBtn.setAttribute("aria-expanded", String(open));
    });
    $$(".lang-option", langMenu).forEach(o => o.addEventListener("click", () => { applyLang(o.dataset.lang); closeLangMenu(); langBtn.focus(); }));
    document.addEventListener("pointerdown", e => {
      if (!langMenu.hidden && !langMenu.contains(e.target) && !langBtn.contains(e.target)) closeLangMenu();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && !langMenu.hidden) { closeLangMenu(); langBtn.focus(); }
    });
  }
  applyLang(lang);

  // انیمیشن ظاهرشدن هنگام اسکرول، بدون وابستگی به CDN خارجی
  const revealEls = $$(".reveal");
  if (!reduce && "IntersectionObserver" in window && revealEls.length) {
    document.documentElement.classList.add("js-reveal");
    const rio = new IntersectionObserver(entries => {
      entries.forEach((en, i) => {
        if (en.isIntersecting) {
          const delay = Math.min(i, 5) * 45;
          en.target.style.transitionDelay = delay + "ms";
          en.target.classList.add("in");
          rio.unobserve(en.target);
          window.setTimeout(() => { en.target.classList.add("done"); en.target.style.transitionDelay = ""; }, 780 + delay);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    revealEls.forEach(n => rio.observe(n));
    // شبکه اطمینان: هیچ محتوایی برای همیشه پنهان نمی‌ماند
    window.setTimeout(() => revealEls.forEach(n => n.classList.add("in", "done")), 5000);
  }

  // کج‌شدن سه‌بعدی نرم فقط با ماوس دقیق
  function bindTilt(node, maxX, maxY) {
    if (!node || node.dataset.tiltBound) return;
    node.dataset.tiltBound = "1";
    node.addEventListener("pointermove", e => {
      const r = node.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      node.style.setProperty("--gx", ((x + .5) * 100).toFixed(1) + "%");
      node.style.setProperty("--gy", ((y + .5) * 100).toFixed(1) + "%");
      node.style.transform = `perspective(950px) rotateX(${(-y * maxX).toFixed(2)}deg) rotateY(${(x * maxY).toFixed(2)}deg) translateY(-3px) scale(1.018)`;
    }, { passive: true });
    ["pointerleave", "pointercancel"].forEach(ev => node.addEventListener(ev, () => { node.style.transform = ""; }));
  }
  if (!reduce && finePointer) {
    $$(".tilt").forEach(n => bindTilt(n, 8, 11));
    if ($("#stage")) bindTilt($("#stage"), 9, 9);
  }

  // نور محیطی دنبال‌کننده ماوس (بهینه با requestAnimationFrame)
  if (!reduce && finePointer) {
    let pending = false, px = 75, py = 20;
    window.addEventListener("pointermove", e => {
      px = (e.clientX / window.innerWidth * 100).toFixed(1);
      py = (e.clientY / window.innerHeight * 100).toFixed(1);
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--mx", px + "%");
        document.documentElement.style.setProperty("--my", py + "%");
        pending = false;
      });
    }, { passive: true });
  }

  // پارالاکس لایه‌های هیرو با حرکت اشاره‌گر
  const stageEl = $("#stage");
  if (!reduce && finePointer && stageEl) {
    window.addEventListener("pointermove", e => {
      stageEl.style.setProperty("--px", (e.clientX / window.innerWidth - .5).toFixed(3));
      stageEl.style.setProperty("--py", (e.clientY / window.innerHeight - .5).toFixed(3));
    }, { passive: true });
  }

  // نوار پیشرفت اسکرول
  const progress = $("#progress");
  if (progress) {
    let ticking = false;
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(updateProgress); }
    }, { passive: true });
    updateProgress();
  }

  // پس‌زمینه ذرات سه‌بعدی سبک (بدون کتابخانه)
  const c = $("#bg");
  const ctx = c && c.getContext("2d");
  if (!ctx) return;
  const weak = (navigator.hardwareConcurrency || 4) <= 2 || Boolean(navigator.connection && navigator.connection.saveData);
  const N = weak ? 18 : window.innerWidth < 700 ? 26 : 44;
  const pts = Array.from({ length: N }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() * 2 - 1 }));
  let w = 0, h = 0, mx = 0, my = 0, rafId = 0;
  const resize = () => {
    const d = Math.min(window.devicePixelRatio || 1, 1);
    w = window.innerWidth;
    h = window.innerHeight;
    c.width = Math.round(w * d);
    c.height = Math.round(h * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    draw(0);
  };
  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    const a = t * .00005 + mx, cos = Math.cos(a), sin = Math.sin(a), size = Math.max(w, h) * .6;
    ctx.fillStyle = "#55B8FF";
    for (const p of pts) {
      const x = p.x * cos - p.z * sin, z = p.x * sin + p.z * cos;
      const s = 2 / (2.8 + z);
      const y = (((p.y - window.scrollY * .00018) % 2) + 2) % 2 - 1;
      ctx.globalAlpha = Math.max(.06, .5 - z * .3);
      ctx.beginPath();
      ctx.arc(w / 2 + x * s * size, h / 2 + (y + my) * s * size, Math.max(.6, s * 1.5), 0, 6.2832);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  let lastFrame = 0;
  const loop = t => {
    if (t - lastFrame >= 33) { lastFrame = t; draw(t); }
    rafId = document.hidden ? 0 : requestAnimationFrame(loop);
  };
  let resizeQueued = false;
  window.addEventListener("resize", () => {
    if (resizeQueued) return;
    resizeQueued = true;
    requestAnimationFrame(() => { resizeQueued = false; resize(); });
  }, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (reduce) return;
    if (document.hidden) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    } else if (!rafId && !weak) {
      rafId = requestAnimationFrame(loop);
    }
  });
  if (!reduce && finePointer) {
    window.addEventListener("pointermove", e => {
      mx = (e.clientX / window.innerWidth - .5) * .25;
      my = (e.clientY / window.innerHeight - .5) * .04;
    }, { passive: true });
  }
  resize();
  if (!reduce && !weak) rafId = requestAnimationFrame(loop);
})();
