/* Draws every page from the files settings.js, text.js, content.js and articles.js.
   You normally do NOT need to edit this file. */
"use strict";
(() => {
  const app = document.getElementById("app");
  const S = window.SETTINGS, C = window.CONTENT, A = window.ARTICLES, TEXT = window.TEXT, ICONS = window.ICONS;

  const broken = [["settings.js", S], ["text.js", TEXT], ["content.js", C], ["articles.js", A]]
    .filter(([, value]) => !value).map(([file]) => file);
  if (broken.length) {
    app.innerHTML = `<p class="placeholder wrap">There is a typing mistake in js/${broken.join(", js/")}. ` +
      "Undo your last change, or look for a missing quote mark or comma.</p>";
    return;
  }

  const query = new URLSearchParams(location.search);
  const lang = query.get("lang") === "ne" ? "ne" : "en";
  const page = document.body.dataset.page;
  const id = query.get("id") || "";
  const t = TEXT[lang];

  // ---------- small helpers ----------
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tr = (value) => (value ? value[lang] || value.en : "");
  const e = (value) => esc(tr(value));
  const icon = (name) => ICONS[name] || "";

  const link = (file, itemId, toLang = lang, extra = {}) => {
    const p = new URLSearchParams(extra);
    if (itemId) p.set("id", itemId);
    if (toLang === "ne") p.set("lang", "ne");
    const s = p.toString();
    return esc(`${file}.html${s ? "?" + s : ""}`);
  };

  const validPhone = (n) => (/^\+[1-9]\d{7,14}$/.test(n || "") ? n : "");
  const phone = validPhone(S.phone);
  const phone2 = validPhone(S.phone2);
  const showPhone = (n) => esc(n.startsWith("+977") ? "+977 " + n.slice(4) : n);
  const safeUrl = (u) => (/^https:\/\//i.test(u || "") ? u : "");
  const name = tr(S.name);

    const img = (file, alt, cls = "") =>
    `<img src="images/${esc(file)}" alt="${esc(alt)}" width="800" height="600" loading="lazy" decoding="async"${cls ? ` class="${cls}"` : ""}>`;

  const social = () => {
    const links = ["facebook", "instagram", "tiktok", "youtube"]
      .map((key) => [key, safeUrl(S.social[key])]).filter(([, url]) => url);
    if (!links.length) return "";
    return `<ul class="social">${links.map(([key, url]) =>
      `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${key} (${esc(t.common.new_tab)})">${icon(key)}</a></li>`).join("")}</ul>`;
  };

  const callButton = (label) => phone
    ? `<a class="button gold" href="tel:${phone}">${icon("phone")} ${esc(label)}</a>`
    : `<a class="button outline" href="${link("contact")}">${icon("info")} ${esc(t.common.contact_details)}</a><span class="note">${esc(t.common.phone_soon)}</span>`;

  const price = (p) => (p.price ? `NPR ${Number(p.price.amount_npr).toLocaleString("en-US")} / ${e(p.price.unit)}` : esc(t.products.no_price));

  const productCard = (p) => `<article class="card">${img(p.image, tr(p.name))}<div class="card-body">
    <h3><a href="${link("product", p.slug)}">${e(p.name)}</a></h3>
    <p>${e(p.short_description)}</p><p class="price">${price(p)}</p>
    ${phone ? `<a class="button small gold" href="tel:${phone}">${icon("phone")} ${esc(t.common.call_product)}</a>` : ""}
  </div></article>`;

  const linkCard = (href, image, title, text) =>
    `<article class="card">${img(image, "")}<div class="card-body"><h3><a href="${href}">${esc(title)}</a></h3><p>${esc(text)}</p></div></article>`;

  const list = (items) => `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const grid = (html) => `<div class="grid">${html}</div>`;
  const more = (href, label) => `<p class="more"><a href="${href}">${esc(label)} ${icon("arrow-right")}</a></p>`;

  const products = [...C.products].sort((a, b) => a.order - b.order);
  const articles = Object.entries(A)
    .map(([slug, a]) => ({ slug, ...a }))
    .filter((a) => a.status === "reviewed" || S.showDraftArticles)
    .sort((a, b) => a.order - b.order);

  const location_ = () => `<div class="location">
    <div class="location-card"><h3>${esc(name)}</h3>
      <p>${icon("map-pin")} ${S.address ? e(S.address) : esc(t.contact.address_soon)}</p>
      <a class="button primary" href="${esc(safeUrl(S.map.directions))}" target="_blank" rel="noopener noreferrer">${icon("navigation")} ${esc(t.common.get_directions)}<span class="sr-only"> (${esc(t.common.new_tab)})</span></a>
    </div>
    <iframe src="${esc(safeUrl(S.map.embed))}" title="${esc(t.contact.map_title)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
  </div>`;

  const galleryGrid = (items) => `<ul class="gallery-grid">${items.map((g) => `<li data-category="${esc(g.category)}"><figure>
      ${g.video
        ? `<video controls preload="none" poster="images/${esc(g.image)}" src="images/${esc(g.video)}" aria-label="${e(g.alt)}"></video>`
        : `<a class="lightbox-link" href="images/${esc(g.image)}" data-caption="${e(g.caption)}">${img(g.image, tr(g.alt))}</a>`}
      <figcaption>${e(g.caption)}</figcaption>
    </figure></li>`).join("")}</ul>
    <dialog class="lightbox" aria-label="${esc(t.gallery.viewer)}">
      <button type="button" class="lb-close">${icon("x")}<span class="sr-only">${esc(t.gallery.close)}</span></button>
      <button type="button" class="lb-prev">${icon("chevron-left")}<span class="sr-only">${esc(t.gallery.previous)}</span></button>
      <figure><img alt=""><figcaption></figcaption></figure>
      <button type="button" class="lb-next">${icon("chevron-right")}<span class="sr-only">${esc(t.gallery.next)}</span></button>
    </dialog>`;

  // Simple article formatting: "## Heading", "- list item", **bold**.
  const formatArticle = (body) => {
    const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    let html = "", items = [], lines = [];
    const flush = () => {
      if (items.length) html += `<ul>${items.map((x) => `<li>${inline(x)}</li>`).join("")}</ul>`;
      if (lines.length) html += `<p>${inline(lines.join(" "))}</p>`;
      items = []; lines = [];
    };
    for (const raw of body.split("\n")) {
      const line = raw.trim();
      if (!line) flush();
      else if (line.startsWith("## ")) { flush(); html += `<h2>${inline(line.slice(3))}</h2>`; }
      else if (line.startsWith("- ")) { if (lines.length) flush(); items.push(line.slice(2)); }
      else { if (items.length) flush(); lines.push(line); }
    }
    flush();
    return html;
  };

  // ---------- pages: each returns {title, description, html, crumbs, section} ----------
  const simple = (key, html) => ({
    title: t.seo[key].title, description: t.seo[key].description, section: key, html,
    crumbs: key === "home" ? [] : [[t.nav.home, "index"], [t.nav[key]]],
  });
  const notFound = () => ({ title: "404", description: "", section: "", crumbs: [],
    html: `<div class="wrap page"><h1>404</h1><p>${esc(t.common.not_found)}</p><p><a href="${link("index")}">${esc(t.nav.home)}</a></p></div>` });
  const wrapPage = (title, lead, body) => `<div class="wrap page"><h1>${esc(title)}</h1><p class="lead">${esc(lead)}</p>${body}</div>`;

  const pages = {
    home: () => simple("home", `
      <section class="hero"><div class="wrap hero-grid"><div>
        <p class="eyebrow">${esc(t.home.eyebrow)}</p><h1>${esc(name)}</h1><p class="lead">${esc(t.home.intro)}</p>
        <div class="actions">
          <a class="button primary" href="${link("products")}">${esc(t.home.explore)} ${icon("arrow-right")}</a>
          <a class="button outline" href="${link("about")}">${esc(t.home.learn)}</a>
          ${phone ? `<a class="button gold" href="tel:${phone}">${icon("phone")} ${esc(t.common.call_now)}</a>` : ""}
        </div></div>
        <figure>${img(S.pictures.hero, t.home.hero_alt).replace('loading="lazy"', 'fetchpriority="high"')}</figure></div></section>
      ${S.pictures.heroVideo ? `<section class="section tinted"><div class="wrap"><h2>${esc(t.home.video_title)}</h2><p class="section-intro">${esc(t.home.video_text)}</p><div class="feature-video"><video controls muted loop playsinline preload="metadata" poster="images/${esc(S.pictures.farm)}" src="images/${esc(S.pictures.heroVideo)}"></video></div></div></section>` : ""}
      <section class="section wrap"><h2>${esc(t.home.featured)}</h2>${grid(products.filter((p) => p.featured).map(productCard).join(""))}${more(link("products"), t.home.all_products)}</section>
      <section class="section tinted"><div class="wrap split">${img(S.pictures.farm, t.home.farm_alt)}
        <div><h2>${esc(t.home.farm_title)}</h2><p>${esc(t.home.farm_text)}</p><a class="button outline" href="${link("about")}">${esc(t.home.learn)}</a></div></div></section>
      ${S.statistics.length ? `<section class="section wrap"><dl class="stats">${S.statistics.map((x) => `<div><dt>${e(x.label)}</dt><dd>${esc(x.value)}</dd></div>`).join("")}</dl></section>` : ""}
      <section class="section wrap"><h2>${esc(t.home.services)}</h2><ul class="tiles">${C.services.map((s) => `<li><a href="${link("service", s.slug)}"><h3>${e(s.title)}</h3><p>${e(s.description)}</p></a></li>`).join("")}</ul></section>
      <section class="section tinted"><div class="wrap"><h2>${esc(t.home.process_title)}</h2><p class="section-intro">${esc(t.home.process_note)}</p>
        <ol class="steps">${t.home.process.map((x) => `<li><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`).join("")}</ol></div></section>
      <section class="section wrap"><h2>${esc(t.home.knowledge_title)}</h2>
        ${articles.length ? grid(articles.slice(0, 3).map((a) => linkCard(link("article", a.slug), a.image, a[lang].title, a[lang].description)).join("")) : `<p class="section-intro">${esc(t.knowledge.preparing)}</p>`}
        ${more(link("knowledge"), t.home.visit_knowledge)}</section>
      <section class="section tinted"><div class="wrap"><h2>${esc(t.home.why_title)}</h2><ul class="points">${t.home.why.map((x) => `<li>${icon("check")}<div><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div></li>`).join("")}</ul></div></section>
      <section class="section wrap"><h2>${esc(t.home.gallery_title)}</h2>${galleryGrid(C.gallery.slice(0, 4))}${more(link("gallery"), t.home.view_gallery)}</section>
      <section class="section band"><div class="wrap"><h2>${esc(t.wholesale.title)}</h2><p>${esc(t.wholesale.intro)}</p><div class="actions">
        <a class="button gold" href="${link("wholesale")}">${esc(t.home.wholesale_more)}</a>
        ${phone ? `<a class="button light" href="tel:${phone}">${icon("phone")} ${esc(t.common.call_wholesale)}</a>` : ""}</div></div></section>
      ${C.testimonials.length ? `<section class="section wrap"><h2>${esc(t.home.testimonials)}</h2>${grid(C.testimonials.map((x) => `<blockquote class="card card-body"><p>${e(x.quote)}</p><footer>${esc(x.name)}</footer></blockquote>`).join(""))}</section>` : ""}
      ${social() ? `<section class="section wrap"><h2>${esc(t.home.social_title)}</h2><p>${esc(t.home.social_text)}</p>${social()}</section>` : ""}
      <section class="section tinted"><div class="wrap"><h2>${esc(t.home.contact_title)}</h2><p class="section-intro">${esc(t.home.contact_text)}</p><div class="actions">${callButton(t.common.contact_team)}</div></div></section>
      <section class="section wrap"><h2>${esc(t.home.location_title)}</h2>${location_()}</section>`),

    about: () => simple("about", wrapPage(t.about.title, t.about.lead, `
      <figure class="wide">${img(S.pictures.farm, t.home.farm_alt)}</figure>
      ${["introduction", "history", "founder", "mission", "vision", "values", "philosophy"].filter((key) => C.company[key]).map((key) =>
        `<section><h2>${esc(t.about.headings[key])}</h2>${key === "founder" && C.company.founderPhoto
          ? `<figure class="founder">${img(C.company.founderPhoto, t.about.founder_alt)}</figure>` : ""}<p>${e(C.company[key])}</p></section>`).join("")}
      <section><h2>${esc(t.about.activities)}</h2><ul>${C.services.map((s) => `<li><a href="${link("service", s.slug)}">${e(s.title)}</a></li>`).join("")}</ul></section>
      <section><h2>${esc(t.about.environment_title)}</h2><p>${esc(t.about.environment)}</p></section>
      ${S.registration ? `<section><h2>${esc(t.about.registration)}</h2><p>${e(S.registration)}</p></section>` : ""}`)),

    products: () => {
      const category = C.categories.find((c) => c.slug === query.get("category"));
      const chips = `<nav aria-label="${esc(t.products.categories)}"><ul class="chips">${C.categories.map((c) =>
        `<li><a href="${link("products", "", lang, { category: c.slug })}"${category === c ? ' aria-current="page"' : ""}>${e(c.name)}</a></li>`).join("")}</ul></nav>`;
      const shown = category ? products.filter((p) => p.category === category.slug) : products;
      const body = `${chips}<h2 class="sr-only">${esc(t.products.all)}</h2>${shown.length ? grid(shown.map(productCard).join("")) : `<p class="placeholder">${esc(t.products.empty)}</p>`}`;
      if (!category) return simple("products", wrapPage(t.products.title, t.products.lead, body));
      return { title: `${tr(category.name)} (${t.products.category_label})`, description: tr(category.summary), section: "products",
        crumbs: [[t.nav.home, "index"], [t.nav.products, "products"], [tr(category.name)]],
        html: wrapPage(tr(category.name), tr(category.summary), body + more(link("products"), t.home.all_products)) };
    },

    product: () => {
      const p = products.find((x) => x.slug === id);
      if (!p) return notFound();
      const category = C.categories.find((c) => c.slug === p.category) || { slug: "", name: p.name };
      const related = products.filter((x) => x !== p).sort((a, b) => (b.category === p.category) - (a.category === p.category)).slice(0, 3);
      const photos = [p.image, ...(p.gallery || [])].map((file) =>
        `<figure>${img(file, tr(p.name))}</figure>`).join("");
      const specs = (p.specifications || []).map((s) => `<div><dt>${e(s.label)}</dt><dd>${e(s.value)}</dd></div>`).join("");
      return { title: tr(p.seo_title), description: tr(p.seo_description), section: "products",
        crumbs: [[t.nav.home, "index"], [t.nav.products, "products"], [tr(category.name), "products", { category: category.slug }], [tr(p.name)]],
        html: `<div class="wrap page"><div class="split top"><div class="photos">${photos}</div><div>
          <p class="eyebrow">${e(category.name)}</p><h1>${e(p.name)}</h1><p class="lead">${e(p.full_description)}</p><p class="price">${price(p)}</p>
          <dl class="facts"><div><dt>${esc(t.products.availability)}</dt><dd>${esc(t.products.status[p.availability] || t.products.status.contact)}</dd></div>
          <div><dt>${esc(t.products.wholesale)}</dt><dd>${esc(p.wholesale === true ? t.products.yes : p.wholesale === false ? t.products.no : t.products.ask)}</dd></div></dl>
          <p><strong>${esc(t.products.interested)}</strong></p><div class="actions">${callButton(t.common.call_product)}</div></div></div>
          ${p.uses ? `<section><h2>${esc(t.products.uses)}</h2>${list(tr(p.uses))}</section>` : ""}
          <section><h2>${esc(t.products.specifications)}</h2>${p.variants ? list(tr(p.variants)) : ""}${specs ? `<dl class="facts">${specs}</dl>` : ""}
          ${!p.variants && !specs ? `<p>${esc(t.products.specs_pending)}</p>` : ""}</section>
          <section><h2>${esc(t.products.related)}</h2>${grid(related.map(productCard).join(""))}</section></div>` };
    },

    services: () => simple("services", wrapPage(t.services.title, t.services.lead,
      `<h2 class="sr-only">${esc(t.services.all)}</h2>${grid(C.services.map((s) => linkCard(link("service", s.slug), s.image, tr(s.title), tr(s.description))).join(""))}`)),

    service: () => {
      const s = C.services.find((x) => x.slug === id);
      if (!s) return notFound();
      return { title: tr(s.title), description: tr(s.seo_description), section: "services",
        crumbs: [[t.nav.home, "index"], [t.nav.services, "services"], [tr(s.title)]],
        html: `<div class="wrap page"><div class="split top"><figure>${img(s.image, tr(s.title))}</figure>
          <div><h1>${e(s.title)}</h1><p class="lead">${e(s.description)}</p><div class="actions">${callButton(tr(s.call_label))}</div></div></div>
          <section><h2>${esc(t.services.involves)}</h2>${list(tr(s.involves))}</section>
          <section><h2>${esc(t.services.audience)}</h2><p>${e(s.audience)}</p></section>
          <section><h2>${esc(t.services.important)}</h2><p>${e(s.important)}</p></section>
          ${more(link("services"), t.services.back)}</div>` };
    },

    knowledge: () => simple("knowledge", wrapPage(t.knowledge.title, t.knowledge.lead,
      (articles.length ? "" : `<p class="placeholder">${esc(t.knowledge.preparing)}</p>`) +
      ["bees", "beekeeping", "pollination", "health"].map((key) => {
        const group = articles.filter((a) => a.category === key);
        return group.length ? `<section><h2>${esc(t.knowledge.categories[key])}</h2>${grid(group.map((a) => linkCard(link("article", a.slug), a.image, a[lang].title, a[lang].description)).join(""))}</section>` : "";
      }).join(""))),

    article: () => {
      const a = articles.find((x) => x.slug === id);
      if (!a) return notFound();
      const v = a[lang];
      const refs = (a.references || []).filter((r) => safeUrl(r.url)).map((r) =>
        `<li><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)}<span class="sr-only"> (${esc(t.common.new_tab)})</span></a></li>`).join("");
      return { title: v.title, description: v.description, section: "knowledge",
        crumbs: [[t.nav.home, "index"], [t.nav.knowledge, "knowledge"], [v.title]],
        html: `<article class="wrap page prose"><p class="eyebrow">${esc(t.knowledge.categories[a.category])}</p><h1>${esc(v.title)}</h1>
          <p class="note">${esc(v.author)} · ${esc(a.date)}</p>${a.status !== "reviewed" ? `<p class="placeholder">${esc(t.knowledge.draft)}</p>` : ""}
          <figure class="wide">${img(a.image, "")}</figure>${formatArticle(v.body)}<p class="notice">${esc(t.knowledge.disclaimer)}</p>
          ${refs ? `<h2>${esc(t.knowledge.references)}</h2><ul>${refs}</ul>` : ""}${more(link("knowledge"), t.knowledge.back)}</article>` };
    },

    gallery: () => simple("gallery", wrapPage(t.gallery.title, t.gallery.lead, `
      <div class="chips filters" role="group" aria-label="${esc(t.gallery.filter)}" hidden>
        <button type="button" data-filter="all" aria-pressed="true">${esc(t.gallery.all)}</button>
        ${C.galleryCategories.map((c) => `<button type="button" data-filter="${esc(c.slug)}" aria-pressed="false">${e(c.name)}</button>`).join("")}
      </div><p class="placeholder gallery-empty" role="status" hidden>${esc(t.gallery.empty)}</p>
      <h2 class="sr-only">${esc(t.gallery.all)}</h2>${galleryGrid(C.gallery)}`)),

    wholesale: () => simple("wholesale", wrapPage(t.wholesale.title, t.wholesale.intro, `
      <div class="actions">${callButton(t.common.call_wholesale)}</div>
      <section><h2>${esc(t.wholesale.audiences_title)}</h2><ul class="chips static">${t.wholesale.audiences.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>
      <section><h2>${esc(t.wholesale.categories_title)}</h2><ul class="tiles">${C.categories.map((c) => `<li><a href="${link("products", "", lang, { category: c.slug })}"><h3>${e(c.name)}</h3><p>${e(c.summary)}</p></a></li>`).join("")}</ul></section>
      <section><h2>${esc(t.wholesale.business_title)}</h2><p>${esc(t.wholesale.business_text)}</p></section>
      <section><h2>${esc(t.wholesale.how_title)}</h2><p>${esc(t.wholesale.how_intro)}</p>${list(t.wholesale.how)}</section>`)),

    contact: () => simple("contact", wrapPage(t.contact.title, t.contact.lead, `
      <div class="grid">
        <section class="card card-body"><h2>${esc(t.contact.phone)}</h2>
          ${phone ? `<p class="big"><a href="tel:${phone}">${showPhone(phone)}</a></p>${phone2 ? `<p class="big"><a href="tel:${phone2}">${showPhone(phone2)}</a></p>` : ""}
            <a class="button gold" href="tel:${phone}">${icon("phone")} ${esc(t.common.call_now)}</a>` : `<p class="placeholder">${esc(t.common.phone_soon)}</p>`}
          ${validPhone(S.whatsapp) ? `<p><a href="https://wa.me/${S.whatsapp.slice(1)}" target="_blank" rel="noopener noreferrer">${icon("whatsapp")} WhatsApp</a></p>` : ""}
          ${validPhone(S.viber) ? `<p><a href="viber://chat?number=%2B${S.viber.slice(1)}">${icon("viber")} Viber</a></p>` : ""}
          ${S.email ? `<p><a href="mailto:${esc(S.email)}">${icon("mail")} ${esc(S.email)}</a></p>` : ""}
        </section>
        <section class="card card-body"><h2>${esc(t.contact.address)}</h2><p>${S.address ? e(S.address) : esc(t.contact.address_soon)}</p>
          <h2>${esc(t.contact.hours)}</h2><p>${S.openingHours ? e(S.openingHours) : esc(t.contact.hours_soon)}</p></section>
        <section class="card card-body"><h2>${esc(t.contact.visit)}</h2><p>${S.visitingInfo ? e(S.visitingInfo) : esc(t.contact.visit_soon)}</p>
          ${social() ? `<h2>${esc(t.contact.social)}</h2>${social()}` : ""}</section>
      </div>
      <section><h2>${esc(t.home.location_title)}</h2>${location_()}</section>`)),
  };

  // ---------- put the page together ----------
  const view = (pages[page] || notFound)();
  const nav = [["home", "index"], ["about"], ["products"], ["services"], ["knowledge"], ["gallery"], ["wholesale"], ["contact"]];
  const navLinks = (current) => nav.map(([key, file = key]) =>
    `<li><a href="${link(file)}"${current === key ? ' aria-current="page"' : ""}>${esc(t.nav[key])}</a></li>`).join("");
  const other = lang === "en" ? "ne" : "en";
  const same = new URLSearchParams(location.search);
  if (other === "ne") same.set("lang", "ne"); else same.delete("lang");
  const file = page === "home" ? "index" : page;
  const otherHref = esc(`${file}.html${same.toString() ? "?" + same : ""}`);

  app.innerHTML = `
    <a class="skip" href="#main">${esc(t.common.skip)}</a>
    <header class="site-header">
      ${lang === "ne" && !S.nepaliReviewed ? `<p class="banner">${esc(t.common.translation_notice)}</p>` : ""}
      <div class="wrap header-row">
        <a class="logo" href="${link("index")}"><img src="images/logo.png" alt="" width="56" height="56"><span>${esc(name)}</span></a>
        <button class="menu-button" type="button" aria-expanded="false" aria-controls="site-menu" hidden>
          <span class="open-icon">${icon("menu")}</span><span class="close-icon">${icon("x")}</span><span class="sr-only">${esc(t.common.menu)}</span></button>
        <div class="menu" id="site-menu"><nav aria-label="${esc(t.common.main_nav)}"><ul>${navLinks(view.section)}</ul></nav>
          <div class="header-tools"><a class="lang" href="${otherHref}" lang="${other}">${icon("globe")} ${esc(t.common.other_language)}</a>${social()}</div></div>
      </div>
    </header>
    <main id="main">
      ${view.crumbs.length ? `<nav class="breadcrumbs wrap" aria-label="${esc(t.common.breadcrumb)}"><ol>${view.crumbs.map(([label, to, extra], i) =>
        `<li>${i === view.crumbs.length - 1 ? `<span aria-current="page">${esc(label)}</span>` : `<a href="${link(to, "", lang, extra)}">${esc(label)}</a>`}</li>`).join("")}</ol></nav>` : ""}
      ${view.html}
    </main>
    <footer class="site-footer">
      <div class="wrap footer-grid">
        <div><img src="images/logo.png" alt="" width="112" height="112" loading="lazy"><p class="footer-name">${esc(name)}</p><p>${esc(t.common.footer_about)}</p>${social()}</div>
        <nav aria-label="${esc(t.common.footer_nav)}"><h2>${esc(t.common.explore)}</h2><ul>${navLinks("")}</ul></nav>
        <div><h2>${esc(t.nav.products)}</h2><ul>${C.categories.map((c) => `<li><a href="${link("products", "", lang, { category: c.slug })}">${e(c.name)}</a></li>`).join("")}</ul></div>
        <div><h2>${esc(t.nav.contact)}</h2>
          <p>${phone ? `<a href="tel:${phone}">${showPhone(phone)}</a>` : esc(t.common.phone_soon)}</p>
          ${S.address ? `<p>${e(S.address)}</p>` : ""}
          <p><a href="${esc(safeUrl(S.map.directions))}" target="_blank" rel="noopener noreferrer">${esc(t.common.view_on_map)}<span class="sr-only"> (${esc(t.common.new_tab)})</span></a></p></div>
      </div>
      <p class="wrap legal">© ${esc(name)}</p>
      ${phone ? `<a class="callbar" href="tel:${phone}">${icon("phone")} ${esc(t.common.call_now)}</a>` : ""}
    </footer>`;

  // ---------- page details for the browser and search engines ----------
  document.documentElement.lang = lang;
  document.body.classList.toggle("has-callbar", Boolean(phone));
  document.title = page === "home" ? `${name} | ${t.common.tagline}` : `${view.title} | ${name}`;
  document.querySelector('meta[name="description"]').content = view.description;

  const business = { "@context": "https://schema.org", "@type": phone && S.address ? "LocalBusiness" : "Organization",
    name: S.name.en, alternateName: [S.name.ne, "Prapti Bee House"] };
  if (phone && S.address) {
    Object.assign(business, { telephone: phone, address: tr(S.address),
      geo: { "@type": "GeoCoordinates", latitude: S.map.latitude, longitude: S.map.longitude } });
  }
  if (safeUrl(S.siteUrl)) {
    business.url = S.siteUrl;
    const canonical = document.createElement("link");
    canonical.rel = "canonical";
    canonical.href = S.siteUrl.replace(/\/$/, "") + "/" + (file === "index" && !location.search ? "" : `${file}.html${location.search}`);
    document.head.append(canonical);
  }
  const data = document.createElement("script");
  data.type = "application/ld+json";
  data.textContent = JSON.stringify(business);
  document.head.append(data);
})();
