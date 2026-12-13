(() => {
  "use strict";

  const years = window.achievementsByYear;
  const select = document.querySelector("#achievement-year");
  const content = document.querySelector("#annual-content");
  const sectionLinks = document.querySelector("#section-links");
  const availableYears = Object.keys(years).sort((a, b) => Number(b) - Number(a));
  const formatYear = year => Object.prototype.hasOwnProperty.call(years, year) ? year : availableYears[0];

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function safeUrl(value, image = false) {
    if (!value) return null;
    try {
      const url = new URL(value, document.baseURI);
      if (url.protocol === "https:" || url.protocol === "http:") return url.href;
      if (image && url.protocol === "file:" && location.protocol === "file:") return url.href;
    } catch { /* Incomplete evidence is omitted. */ }
    return null;
  }

  function addEvidence(card, item) {
    // LinkedIn post preview takes priority over images
    if (item.linkedinPost) {
      const postUrl = safeUrl(item.linkedinPost.url);
      const previewSrc = safeUrl(item.linkedinPost.preview, true);
      if (postUrl && previewSrc) {
        const container = element("div", "linkedin-preview-container");
        const img = element("img");
        img.src = previewSrc;
        img.alt = "LinkedIn post preview: " + (item.title || "Achievement");
        img.className = "linkedin-preview-image";
        img.loading = "lazy";
        container.append(img);
        const link = element("a", "linkedin-view-button", "View on LinkedIn");
        link.href = postUrl;
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
        const icon = element("i", "bx bxl-linkedin");
        icon.setAttribute("aria-hidden", "true");
        link.append(icon);
        container.append(link);
        card.append(container);
        return; // Skip images and links if LinkedIn preview exists
      }
    }
    
    for (const image of item.images || []) {
      const src = safeUrl(image.src, true);
      if (!src || !image.alt) continue;
      const figure = element("figure", "evidence-image");
      const img = element("img");
      img.src = src;
      img.alt = image.alt;
      img.loading = "lazy";
      figure.append(img);
      if (image.caption) figure.append(element("figcaption", "", image.caption));
      card.append(figure);
    }
    const links = element("div", "evidence-links");
    for (const evidence of item.links || []) {
      const href = safeUrl(evidence.url);
      if (!href || !evidence.label) continue;
      const link = element("a", "", evidence.label);
      link.href = href;
      const icon = element("i", "bi bi-arrow-up-right");
      icon.setAttribute("aria-hidden", "true");
      link.append(icon);
      links.append(link);
    }
    if (links.childElementCount) card.append(links);
  }

  function achievementCard(item) {
    const card = element("article", "achievement-card" + (item.featured ? " featured-card" : ""));
    card.append(element("p", "card-category", item.category), element("h3", "", item.title));
    if (item.description) card.append(element("p", "card-description", item.description));
    const details = element("dl", "achievement-details");
    for (const [key, label] of [["context", "Contexto"], ["contribution", "Minha contribuição"], ["result", "Resultado"]]) {
      if (!item[key]) continue;
      const group = element("div", key === "result" ? "result-detail" : "");
      group.append(element("dt", "", label), element("dd", "", item[key]));
      details.append(group);
    }
    if (details.childElementCount) card.append(details);
    if (item.tags?.length) {
      const tags = element("ul", "achievement-tags");
      tags.setAttribute("aria-label", "Temas");
      item.tags.forEach(tag => tags.append(element("li", "", tag)));
      card.append(tags);
    }
    addEvidence(card, item);
    return card;
  }

  function sectionHeader(number, kicker, title, description) {
    const header = element("header", "achievement-section-header");
    const index = element("span", "section-number", number);
    index.setAttribute("aria-hidden", "true");
    const copy = element("div");
    copy.append(element("p", "eyebrow", kicker), element("h2", "", title));
    if (description) copy.append(element("p", "section-description", description));
    header.append(index, copy);
    return header;
  }

  function navLink(id, label) {
    const link = element("a", "", label);
    link.href = "#" + id;
    sectionLinks.append(link);
  }

  let sectionObserver;
  function observeSections() {
    sectionObserver?.disconnect();
    const update = () => {
      const sections = [...content.querySelectorAll("section")];
      const current = sections.filter(section => section.getBoundingClientRect().top <= 160).pop() || sections[0];
      sectionLinks.querySelectorAll("a").forEach(link => {
        const active = link.hash === "#" + current.id;
        link.classList.toggle("is-current", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };
    sectionObserver = new IntersectionObserver(update, { rootMargin: "-100px 0px -55% 0px" });
    content.querySelectorAll("section").forEach(section => sectionObserver.observe(section));
    update();
  }

  function renderYear(value, announce = false) {
    const year = formatYear(value);
    const data = years[year];
    select.value = year;
    document.title = "Conquistas " + year + " | Ítalo Martins";
    document.querySelector("#year-title").textContent = year;
    document.querySelector("#year-watermark").textContent = year.slice(-2);
    document.querySelector("#closing-year").textContent = year;
    document.querySelector("#year-summary").textContent = data.summary;
    content.replaceChildren();
    sectionLinks.replaceChildren();
    navLink("resultados", "Visão geral");

    const overview = element("section", "achievement-section overview-section");
    overview.id = "resultados";
    overview.setAttribute("aria-label", "Resultados em destaque");
    overview.append(sectionHeader("01", "Resultados em destaque", "Impacto em números"));
    const metrics = element("div", "metrics-grid");
    data.metrics.forEach(metric => {
      const card = element("article", "metric-card");
      const icon = element("i", "bi " + metric.icon + " metric-icon");
      icon.setAttribute("aria-hidden", "true");
      card.append(icon, element("p", "metric-value", metric.value), element("h3", "", metric.label));
      if (metric.before && metric.after) {
        const comparison = element("p", "metric-comparison");
        comparison.append(element("span", "", metric.before), element("span", "comparison-arrow", "→"), element("strong", "", metric.after));
        comparison.setAttribute("aria-label", "De " + metric.before + " para " + metric.after);
        card.append(comparison);
      }
      card.append(element("p", "metric-description", metric.detail));
      const link = element("a", "metric-link", "Ver detalhes");
      link.href = "#" + metric.target;
      link.setAttribute("aria-label", "Ver detalhes: " + metric.label);
      link.append(element("span", "", " ↗"));
      card.append(link);
      metrics.append(card);
    });
    overview.append(metrics);
    content.append(overview);

    data.sections.forEach(group => {
      const section = element("section", "achievement-section");
      section.id = group.id;
      section.setAttribute("aria-label", group.title);
      section.append(sectionHeader(group.number, group.kicker, group.title, group.description));
      const grid = element("div", "achievement-grid");
      group.cards.forEach(item => grid.append(achievementCard(item)));
      section.append(grid);
      content.append(section);
      navLink(group.id, group.navigation);
    });
    observeSections();
    if (announce) document.querySelector("#year-announcement").textContent = "Exibindo conquistas de " + year + ".";
    return year;
  }

  select.replaceChildren(...availableYears.map(year => {
    const option = element("option", "", year);
    option.value = year;
    return option;
  }));

  renderYear(new URL(location.href).searchParams.get("ano"));
  select.addEventListener("change", () => {
    const year = renderYear(select.value, true);
    const url = new URL(location.href);
    url.searchParams.set("ano", year);
    url.hash = "";
    history.pushState(null, "", url);
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  window.addEventListener("popstate", () => {
    renderYear(new URL(location.href).searchParams.get("ano"), true);
  });
  // Wait until the data-backed sections exist before resolving a shared anchor.
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView());
  }

  const toggle = document.querySelector(".mobile-nav-toggle");
  const backdrop = document.querySelector(".nav-backdrop");
  const sidebar = document.querySelector("#header");
  const main = document.querySelector("#main");
  const footer = document.querySelector("#footer");

  function setMenu(open, restoreFocus = false) {
    document.body.classList.toggle("mobile-nav-active", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    toggle.firstElementChild.className = open ? "bi bi-x" : "bi bi-list";
    backdrop.hidden = !open;
    main.inert = open;
    footer.inert = open;
    sidebar.inert = !open && window.innerWidth < 1200;
    if (restoreFocus) toggle.focus();
  }
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  backdrop.addEventListener("click", () => setMenu(false, true));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setMenu(false, true);
  });
  window.matchMedia("(min-width: 1200px)").addEventListener("change", () => setMenu(false));
  setMenu(false);
})();
