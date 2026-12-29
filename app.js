(() => {
  "use strict";
  const S = window.SITE || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const safe = u => typeof u === "string" && /^https?:\/\/[a-z0-9.-]+/i.test(u.trim());
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };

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
    if (window.RASTIN_ASSETS && window.RASTIN_ASSETS.profile) photo.src = window.RASTIN_ASSETS.profile;
    photo.addEventListener("error", () => photo.remove(), { once: true });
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
  (S.projects || []).forEach((p, idx) => {
    if (!list || !p) return;
    const card = el("article", "glass card project-card tilt reveal");
    const thumb = el("div", "thumb");
    thumb.innerHTML = thumbArt(idx === 0 ? "shop" : idx === 1 ? "support" : "group");
    if (p.image) {
      const img = el("img");
      img.loading = "lazy";
      img.decoding = "async";
      img.alt = p.title || "";
      img.src = p.image;
      img.onload = () => thumb.replaceChildren(img);
      thumb.append(img);
    }
    const body = el("div", "project-body");
    if (p.sample) body.append(el("span", "badge", "نمونه"));
    body.append(el("h3", "", p.title || ""), el("p", "", p.desc || ""));
    const tags = el("div", "tags");
    (Array.isArray(p.tech) ? p.tech : []).forEach(t => tags.append(el("span", "", t)));
    body.append(tags);
    const foot = el("div", "project-foot");
    if (safe(p.link)) {
      const a = el("a", "btn glass", "مشاهده پروژه");
      a.href = p.link.trim();
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      foot.append(a);
    } else {
      foot.append(el("small", "", "لینک پروژه: به‌زودی"));
    }
    body.append(foot);
    card.append(thumb, body);
    list.append(card);
  });

  // وضعیت همکاری
  const st = $("#status");
  if (st) {
    st.textContent = S.available ? "آماده دریافت پروژه" : "فعلاً ظرفیت تکمیل است";
    st.classList.toggle("off", !S.available);
  }

  // لینک‌های تماس (بدون آدرس جعلی؛ در صورت خالی بودن پیام صادقانه نمایش داده می‌شود)
  const linkNames = { telegram: "تلگرام", instagram: "اینستاگرام" };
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
        if (msg) msg.textContent = `آدرس ${linkNames[key] || "تماس"} هنوز ثبت نشده است.`;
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
    menuBtn.setAttribute("aria-label", "باز کردن منوی ناوبری");
  };
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "بستن منوی ناوبری" : "باز کردن منوی ناوبری");
    });
    $$("a", mainNav).forEach(a => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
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

  // انیمیشن‌های GSAP؛ در غیاب GSAP یا کاهش حرکت، محتوا کاملاً دیده می‌ماند
  if (window.gsap && window.ScrollTrigger && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".intro-item", { y: 28, autoAlpha: 0, duration: .75, stagger: .09, ease: "power3.out", clearProps: "opacity,visibility,transform" });
    gsap.from("#stage", { scale: .88, autoAlpha: 0, duration: 1, ease: "power3.out", clearProps: "opacity,visibility,transform" });
    gsap.set(".reveal", { autoAlpha: 0, y: 30 });
    ScrollTrigger.batch(".reveal", {
      start: "top 90%",
      once: true,
      onEnter: b => gsap.to(b, { autoAlpha: 1, y: 0, duration: .65, stagger: .07, ease: "power3.out", overwrite: true, clearProps: "opacity,visibility,transform" })
    });
    // شبکه اطمینان برای دیده‌شدن تمام محتوا حتی در صورت پرش لینک یا توقف تایم‌لاین
    window.setTimeout(() => {
      $$(".reveal").forEach(n => {
        if (Number(getComputedStyle(n).opacity) < 0.05) gsap.set(n, { autoAlpha: 1, y: 0, clearProps: "opacity,visibility,transform" });
      });
    }, 6000);
    addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
  }
 else if (!reduce && "IntersectionObserver" in window) {
    // جایگزین سبک بدون GSAP در صورت عدم دسترسی به CDN
    document.documentElement.classList.add("no-gsap");
    const fio = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("in"); fio.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach(n => fio.observe(n));
  }

  // کج‌شدن سه‌بعدی نرم فقط با ماوس دقیق
  if (!reduce && finePointer) {
    const targets = [...$$(".tilt").map(n => [n, 5, 12.5]), ...($("#stage") ? [[$("#stage"), 8, 8]] : [])];
    targets.forEach(([node, maxX, maxY]) => {
      if (!node) return;
      node.addEventListener("pointermove", e => {
        const r = node.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        node.style.transform = `perspective(1000px) rotateX(${(-y * maxX).toFixed(2)}deg) rotateY(${(x * maxY).toFixed(2)}deg)`;
      }, { passive: true });
      ["pointerleave", "pointercancel"].forEach(t => node.addEventListener(t, () => { node.style.transform = ""; }));
    });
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

  // پس‌زمینه ذرات سه‌بعدی سبک (بدون کتابخانه)
  const c = $("#bg");
  const ctx = c && c.getContext("2d");
  if (!ctx) return;
  const weak = (navigator.hardwareConcurrency || 4) <= 2;
  const N = weak ? 28 : window.innerWidth < 700 ? 42 : 72;
  const pts = Array.from({ length: N }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() * 2 - 1 }));
  let w = 0, h = 0, mx = 0, my = 0, rafId = 0;
  const resize = () => {
    const d = Math.min(window.devicePixelRatio || 1, 1.25);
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
  const loop = t => {
    draw(t);
    rafId = document.hidden ? 0 : requestAnimationFrame(loop);
  };
  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (reduce) return;
    if (document.hidden) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    } else if (!rafId) {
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
  if (!reduce) rafId = requestAnimationFrame(loop);
})();
