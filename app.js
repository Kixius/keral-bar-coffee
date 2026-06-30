/* ============================================================
   KERAL — Bar & Coffee · Interactions, i18n & menu rendering
   Default language: Macedonian (mk). Toggle to English (en).
   ============================================================ */
(function () {
  "use strict";
  const DATA = window.KERAL_MENU || { brand: {}, sections: [] };
  const SECTIONS = DATA.sections || [];
  const CURRENCY = DATA.currency || "ден";
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

  /* ---------- small helpers ---------- */
  const esc = (str) => String(str ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tidy = (str) => String(str ?? "").replace(/\s+/g, " ").trim();
  const trimDesc = (str, n = 165) => {
    const s = tidy(str);
    return s.length > n ? s.slice(0, n).replace(/\s+\S*$/, "") + "…" : s;
  };
  const fmtPrice = (n) => Number(n || 0).toLocaleString("en-US");

  const ICONS = {
    fb: '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7h2.3l.4-2.8h-2.7V9.4c0-.8.2-1.4 1.4-1.4h1.4V5.5c-.7-.1-1.4-.1-2.1-.1-2.1 0-3.5 1.3-3.5 3.6v2H8.3V14h2.3v7h2.9z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>'
  };

  /* ============================================================
     TRANSLATIONS
     ============================================================ */
  const I18N = {
    mk: {
      "nav.home": "Дома",
      "nav.story": "Приказна",
      "nav.menu": "Мени",
      "nav.visit": "Посета",
      "nav.viewMenu": "Види мени",
      "hero.kicker": "Охрид · рустик-шик",
      "hero.tagline": "Специјално кафе преку ден. Врвни пијалоци и вино преку ноќ.<br />Пријатен агол на Охрид — издлабен во камен и топла светлина.",
      "hero.explore": "Истражете го менито",
      "hero.findus": "Најдете не",
      "story.eyebrow": "Нашата приказна",
      "story.title": "Каде денот<br/>се задржува во ноќта.",
      "story.p1": "Скриен во вековна камена куќа во стариот дел на Охрид, КЕРАЛ е место за средба на бавни утра и долги вечери. Изложени греди, рачно нанесени камени ѕидови и меки кадифени фотели ја создаваат сцената — топла, интимна просторија што изгледа откриена, а не дизајнирана.",
      "story.p2": "Од првите зраци точиме богато италијанско еспресо и Vergnano класици, а подоцна во ноќта точиме Macallan, едносортни македонски вина и вистинска ракија. Една просторија, две атмосфери — дојдете какви што сте.",
      "story.stat1": "пијалоци во менито",
      "story.stat2": "виски и слад",
      "story.stat3": "македонски вина",
      "gallery.eyebrow": "Атмосферата",
      "gallery.title": "Камен, дрво и килибарова светлина",
      "gallery.cap1": "Барот",
      "gallery.cap2": "Аголот",
      "gallery.cap3": "Маса за средби",
      "gallery.cap4": "Ноќно точење",
      "menu.eyebrow": "Менито",
      "menu.title": "Кафе, коктели и сè помеѓу",
      "menu.note": "Цените се во македонски денари (ден / MKD). Изберете категорија за да истражувате.",
      "menu.coffee": "Кафе",
      "menu.bar": "Бар",
      "menu.all": "Сите",
      "menu.allChip": "Сите",
      "menu.items": "артикли",
      "menu.empty": "Нема артикли во оваа категорија.",
      "visit.eyebrow": "Посетете нè",
      "visit.title": "Најдете го вашето место",
      "visit.address": "Адреса",
      "visit.hours": "Работно време",
      "visit.contact": "Контакт",
      "visit.maps": "Отвори во Google Maps",
      "footer.rights": "Сите права задржани.",
      "footer.credit": "Изработено со топлина во Охрид, Северна Македонија."
    },
    en: {
      "nav.home": "Home",
      "nav.story": "Story",
      "nav.menu": "Menu",
      "nav.visit": "Visit",
      "nav.viewMenu": "View Menu",
      "hero.kicker": "Ohrid · Est. rustic-chic",
      "hero.tagline": "Specialty coffee by day. Premium spirits &amp; wine by night.<br />A cozy corner of Ohrid, carved in stone and warm light.",
      "hero.explore": "Explore the Menu",
      "hero.findus": "Find Us",
      "story.eyebrow": "Our story",
      "story.title": "Where the day<br/>lingers into night.",
      "story.p1": "Tucked into a centuries-old stone house in the old town of Ohrid, KERAL is a meeting place for slow mornings and long evenings. Exposed beams, hand-laid stone walls and tufted velvet armchairs set the stage — a warm, intimate room that feels discovered, not designed.",
      "story.p2": "We pour rich Italian espresso and Vergnano classics from first light, then pour Macallan, single-vineyard Macedonian wines and honest rakija well past dark. One room, two moods — come as you are.",
      "story.stat1": "drinks on the menu",
      "story.stat2": "whiskies &amp; malts",
      "story.stat3": "Macedonian wines",
      "gallery.eyebrow": "The atmosphere",
      "gallery.title": "Stone, wood &amp; amber light",
      "gallery.cap1": "The bar",
      "gallery.cap2": "Corner nook",
      "gallery.cap3": "Gathering table",
      "gallery.cap4": "Late-night pour",
      "menu.eyebrow": "The menu",
      "menu.title": "Coffee, cocktails &amp; everything between",
      "menu.note": "Prices in Macedonian denar (ден / MKD). Tap a category to explore.",
      "menu.coffee": "Coffee",
      "menu.bar": "Bar",
      "menu.all": "All",
      "menu.allChip": "All",
      "menu.items": "items",
      "menu.empty": "No items in this category.",
      "visit.eyebrow": "Visit us",
      "visit.title": "Find your seat",
      "visit.address": "Address",
      "visit.hours": "Opening hours",
      "visit.contact": "Contact",
      "visit.maps": "Open in Google Maps",
      "footer.rights": "All rights reserved.",
      "footer.credit": "Crafted with warmth in Ohrid, North Macedonia."
    }
  };

  const DEFAULT_LANG = "mk";
  let currentLang = DEFAULT_LANG;
  const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || (I18N.en[key] || key);

  function applyLang(lang) {
    if (!I18N[lang]) lang = DEFAULT_LANG;
    currentLang = lang;
    document.documentElement.lang = lang;
    try { localStorage.setItem("keral-lang", lang); } catch (e) {}

    // text nodes
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    // html nodes
    $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });

    // language toggle active state
    $$("#langToggle button").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.lang === lang)
    );

    // re-render menu labels in the active language
    renderChips();
    renderList();
  }

  /* ============================================================
     1. POPULATE VISIT / BRAND INFO
     ============================================================ */
  function renderBrand() {
    const b = DATA.brand || {};
    if (b.address) $("#vAddress").textContent = b.address;
    if (b.email || b.phone) $("#vContact").innerHTML = [b.phone, b.email].filter(Boolean).map(esc).join("<br/>");

    if (b.hours && b.hours.length) {
      $("#vHours").innerHTML = b.hours
        .map((h) => `<div><span>${esc(h.d)}</span><span>${esc(h.h)}</span></div>`)
        .join("");
    }

    if (b.social && b.social.maps) $("#vMapsBtn").href = b.social.maps;

    const s = b.social || {};
    const links = [];
    if (s.facebook) links.push(`<a href="${esc(s.facebook)}" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.fb}</a>`);
    if (s.instagram) links.push(`<a href="${esc(s.instagram)}" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.ig}</a>`);
    if (s.maps) links.push(`<a href="${esc(s.maps)}" target="_blank" rel="noopener" aria-label="Google Maps">${ICONS.pin}</a>`);
    $("#vSocial").innerHTML = links.join("");

    const y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ============================================================
     2. MENU RENDERING
     ============================================================ */
  const state = { group: "coffee", chip: "all" };

  // which category title to show as primary in the active language
  const catPrimary = (sec) => (currentLang === "mk" ? (sec.titleMk || sec.title) : sec.titleEn) || sec.titleEn || sec.title;
  const catSub = (sec) => (currentLang === "mk" ? sec.titleEn : (sec.titleMk || sec.title));

  function sectionsForGroup(group) {
    if (group === "all") return SECTIONS;
    return SECTIONS.filter((s) => s.group === group);
  }

  function renderChips() {
    const wrap = $("#menuChips");
    if (!wrap) return;
    const list = sectionsForGroup(state.group);
    const chips = [`<button class="chip ${state.chip === "all" ? "is-active" : ""}" data-chip="all">${esc(t("menu.allChip"))}</button>`]
      .concat(
        list.map(
          (s) =>
            `<button class="chip ${state.chip === s.id ? "is-active" : ""}" data-chip="${esc(s.id)}">${esc(s.emoji || "")} ${esc(catPrimary(s))}</button>`
        )
      )
      .join("");
    wrap.innerHTML = chips;
    $$(".chip", wrap).forEach((btn) =>
      btn.addEventListener("click", () => {
        state.chip = btn.dataset.chip;
        renderChips();
        renderList();
      })
    );
  }

  function itemCard(it) {
    const hasImg = !!it.img;
    const thumb = hasImg
      ? `<div class="item__thumb" style="background-image:url('${esc(it.img)}')"></div>`
      : `<div class="item__thumb is-empty">·</div>`;
    const star = it.featured ? ` <span class="item__star" title="Signature">★</span>` : "";
    const amount = it.amount ? `<span class="item__amount">${esc(it.amount)}</span>` : "";
    const name = currentLang === "mk" ? (it.nameMk || it.name) : it.name;
    const descSrc = currentLang === "mk" ? (it.descMk || it.desc) : it.desc;
    const desc = descSrc ? `<p class="item__desc">${esc(trimDesc(descSrc))}</p>` : "";
    return `
      <article class="item">
        ${thumb}
        <div class="item__body">
          <div class="item__top">
            <span class="item__name">${esc(tidy(name))}${star}</span>
            <span class="item__dots"></span>
            <span class="item__price">${fmtPrice(it.price)}<small>${esc(CURRENCY)}</small></span>
          </div>
          ${desc}
          ${amount}
        </div>
      </article>`;
  }

  function categoryBlock(sec) {
    const count = sec.items.length;
    const sub = catSub(sec);
    const subHtml = sub ? `<small>${esc(sub)}</small>` : "";
    return `
      <div class="menu__cat">
        <h3>${esc(catPrimary(sec))}${subHtml}</h3>
        <span class="menu__cat-line"></span>
        <span class="menu__cat-count">${count} ${esc(t("menu.items"))}</span>
      </div>
      <div class="menu__items">${sec.items.map(itemCard).join("")}</div>`;
  }

  function renderList() {
    const list = $("#menuList");
    if (!list) return;
    let secs = sectionsForGroup(state.group);
    if (state.chip !== "all") secs = secs.filter((s) => s.id === state.chip);

    const totalItems = secs.reduce((a, s) => a + s.items.length, 0);
    $("#menuEmpty").hidden = totalItems > 0;
    list.innerHTML = secs.map(categoryBlock).join("");

    $$(".item, .menu__cat", list).forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(12px)";
      requestAnimationFrame(() => {
        el.style.transition = "opacity .5s ease, transform .5s ease";
        el.style.transitionDelay = Math.min(i * 22, 300) + "ms";
        el.style.opacity = "1";
        el.style.transform = "none";
      });
    });
  }

  function initMenu() {
    if (!SECTIONS.length) return;
    $$("#menuToggle button").forEach((btn) =>
      btn.addEventListener("click", () => {
        $$("#menuToggle button").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        state.group = btn.dataset.group;
        state.chip = "all";
        renderChips();
        renderList();
      })
    );
  }

  /* ============================================================
     3. LANGUAGE TOGGLE
     ============================================================ */
  function initLang() {
    const saved = (() => { try { return localStorage.getItem("keral-lang"); } catch (e) { return null; } })();
    applyLang(saved && I18N[saved] ? saved : DEFAULT_LANG);

    const toggle = $("#langToggle");
    if (toggle) {
      toggle.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-lang]");
        if (btn && btn.dataset.lang !== currentLang) applyLang(btn.dataset.lang);
      });
    }
  }

  /* ============================================================
     4. NAV + MOBILE MENU
     ============================================================ */
  function initNav() {
    const nav = $("#nav");
    const toggle = $("#navToggle");
    const links = $("#navLinks");

    const onScroll = () => {
      nav.classList.toggle("is-scrolled", window.scrollY > 40);
      const top = $("#toTop");
      if (top) top.classList.toggle("is-visible", window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const closeMenu = () => {
      toggle.classList.remove("is-open");
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    $$("a", links).forEach((a) => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
  }

  /* ============================================================
     5. BACK TO TOP
     ============================================================ */
  function initToTop() {
    const top = $("#toTop");
    if (!top) return;
    top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ============================================================
     6. SCROLL REVEAL
     ============================================================ */
  function initReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  /* ---------- init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderBrand();
    initLang();   // applies default language (mk) + renders menu
    initMenu();
    initNav();
    initToTop();
    initReveal();
  });
})();
