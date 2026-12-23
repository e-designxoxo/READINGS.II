/**
 * Fiche de lectures — V5.3.1
 * Page navigation, paginated indexes, progress and the existing backup format.
 * Educational content is maintained separately in data.js.
 * No framework, external network requests or runtime package dependencies.
 */
"use strict";

(() => {
  const { domains, priorities, books, weeks, tips, controversies, sources } = READING_DATA;

  // Public storage contract: do not rename, or V3 users lose their local history.
  const STORAGE_KEY = "lect-dec26";
  const BACKUP_VERSION = 1;
  const MAX_IMPORT_BYTES = 64 * 1024;
  const CIRCUMFERENCE = 2 * Math.PI * 15;
  const PAGE_SIZE = { book: 8, source: 8, controversy: 6 };
  const bookIds = new Set(books.map(book => book.id));
  const domainColors = new Map(Object.values(domains).map(({ label, color }) => [label, color]));

  const $ = selector => document.querySelector(selector);
  const elements = {
    books: $("#books"),
    sources: $("#src"),
    bookCount: $("#bookCount"),
    sourceCount: $("#sourceCount"),
    progress: $("#pct"),
    arc: $("#arc"),
    storageStatus: $("#storageStatus"),
    syncMessage: $("#syncMsg"),
    backupField: $("#tCode"),
    fileInput: $("#fImp")
  };

  const filters = {
    priority: "",
    domain: "",
    sourceType: "",
    sourceDomain: "",
    completion: "",
    bookQuery: "",
    sourceQuery: ""
  };

  // Pagination is session-only. The reader's permanent completion state keeps
  // the existing V3/V4 localStorage key and exchange format.
  const pages = { book: 1, source: 1, controversy: 1 };

  /* 01. Progress storage and backup validation ------------------------------ */

  function showStorageWarning() {
    elements.storageStatus.hidden = false;
    elements.storageStatus.textContent =
      "La sauvegarde locale est indisponible. Exportez votre progression avant de fermer la page.";
  }

  function loadProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

      if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
        return new Set();
      }

      // Version 3 stored a map of stable E-identifiers to boolean values.
      return new Set(books.filter(book => raw[book.id] === true).map(book => book.id));
    } catch {
      showStorageWarning();
      return new Set();
    }
  }

  const completed = loadProgress();

  function saveProgress() {
    try {
      const snapshot = Object.fromEntries([...completed].map(id => [id, true]));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
      elements.storageStatus.hidden = true;
      return true;
    } catch {
      showStorageWarning();
      return false;
    }
  }

  function updateProgress() {
    const total = books.length;
    const count = completed.size;
    elements.progress.textContent = count + " / " + total;
    elements.arc.style.strokeDasharray = String(CIRCUMFERENCE);
    elements.arc.style.strokeDashoffset = String(total ? CIRCUMFERENCE * (1 - count / total) : CIRCUMFERENCE);
    $("#navProgress").textContent = count + " / " + total + " lus";
    $("#dashboardBooks").textContent = count + " / " + total + " ouvrages lus";
    $("#dashboardSources").textContent = sources.length + " sources à consulter";
    updateResume();
    updateInsights();
  }

  function createBackup() {
    return JSON.stringify({
      v: BACKUP_VERSION,
      done: books.filter(book => completed.has(book.id)).map(book => book.id)
    });
  }

  function importBackup(text) {
    // Validate the entire input before modifying progress. Import is a union,
    // not a replacement, preserving the original cross-device merge semantics.
    if (typeof text !== "string" || text.length > MAX_IMPORT_BYTES) {
      throw new Error("Fichier trop volumineux.");
    }

    const backup = JSON.parse(text);
    if (!backup || (backup.v !== undefined && backup.v !== BACKUP_VERSION) ||
        !Array.isArray(backup.done) || !backup.done.every(id => typeof id === "string")) {
      throw new Error("Format de sauvegarde non reconnu.");
    }

    const before = completed.size;
    let unknown = 0;

    for (const id of new Set(backup.done)) {
      if (bookIds.has(id)) completed.add(id);
      else unknown += 1;
    }

    const persisted = saveProgress();
    renderBooks();
    updateProgress();
    setMessage(
      (completed.size - before) + " ouvrage(s) ajouté(s) à la progression." +
      (unknown ? " " + unknown + " identifiant(s) inconnu(s) ignoré(s)." : "") +
      (persisted ? "" : " Progression en mémoire uniquement : exportez-la.")
    );
  }

  /* 02. Safe, small DOM helpers ---------------------------------------------- */

  function make(tag, options = {}) {
    const node = document.createElement(tag);
    if (options.className) node.className = options.className;
    if (options.text !== undefined) node.textContent = options.text;
    if (options.color) node.style.setProperty("--c", options.color);
    return node;
  }

  function paragraph(label, text) {
    const node = make("p");
    node.append(make("b", { text: label }), document.createTextNode(text));
    return node;
  }

  function emptyMessage(container, text) {
    container.replaceChildren(make("p", { className: "empty-state", text }));
  }

  function normalized(value) {
    return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function matchesQuery(haystack, query) {
    const terms = normalized(query).trim().split(/\s+/).filter(Boolean);
    return terms.every(term => haystack.includes(term));
  }

  // One source of truth for the E/A relationships. Exact IDs prevent
  // accidental matches (e.g. E01 versus E10). The source index stays intact.
  const sourceIds = source => (source.related.match(/\bE\d+\b/g) || []).filter(id => bookIds.has(id));
  const sourcesByBook = new Map(books.map(book => [book.id, []]));
  for (const source of sources) {
    for (const id of new Set(sourceIds(source))) sourcesByBook.get(id).push(source);
  }

  // Precompute searchable strings once; typing never re-normalizes the catalog.
  const bookIndex = books.map(book => ({
    book,
    search: normalized([book.id, book.author, book.title, book.reading,
      domains[book.domain].label, priorities[book.priority].label,
      ...sourcesByBook.get(book.id).map(source => source.id + " " + source.title)].join(" "))
  }));

  const sourceIndex = sources.map(source => ({
    source,
    search: normalized([source.id, source.domain, source.type, source.author,
      source.title, source.date, source.related, source.usage].join(" "))
  }));

  /* 03. Navigation and filters -----------------------------------------------
     Fragment routing means each view has a link, browser Back/Forward works,
     and GitHub Pages/file:// need no rewrite rules or framework. */

  const routes = {
    accueil: "Accueil",
    plan: "Plan",
    bibliotheque: "Bibliothèque",
    analyses: "Sources & analyses",
    methode: "Méthode",
    droit: "Droit positif",
    controverses: "Controverses",
    sauvegarde: "Sauvegarde"
  };
  const studyRoutes = new Set(["methode", "droit", "controverses"]);
  const views = [...document.querySelectorAll("[data-view]")];
  const navLinks = [...document.querySelectorAll("[data-nav]")];
  const studyLinks = [...document.querySelectorAll("[data-study]")];
  let activeRoute = "accueil";

  function showRoute(moveFocus = false) {
    const requested = location.hash.slice(1);
    const route = Object.prototype.hasOwnProperty.call(routes, requested) ? requested : "accueil";
    activeRoute = route;
    $("#main-content").setAttribute("data-active-view", route);
    $("#bookFilters").open = false;
    $("#sourceFilters").open = false;
    const study = studyRoutes.has(route);

    for (const view of views) view.hidden = view.dataset.view !== route;
    $("#studyNav").hidden = !study;

    for (const link of navLinks) {
      const current = link.dataset.nav === (study ? "etude" : route);
      if (current) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }

    for (const link of studyLinks) {
      if (link.dataset.study === route) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }

    document.title = routes[route] + " — Lectures de décembre";
    if (moveFocus) {
      $("#" + route).focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  function goTo(route) {
    if (activeRoute === route && location.hash === "#" + route) showRoute(true);
    else location.hash = route;
  }

  function mountNavigation() {
    window.addEventListener("hashchange", () => showRoute(true));
    $(".skip-link").addEventListener("click", event => {
      event.preventDefault();
      $("#main-content").focus();
    });
    showRoute();
  }

  function mountSelect(selector, items, stateKey, onChange) {
    const select = $(selector);
    for (const { value, label } of items) {
      const option = make("option", { text: label });
      option.value = value;
      select.append(option);
    }
    select.value = filters[stateKey];
    select.addEventListener("change", event => {
      filters[stateKey] = event.target.value;
      onChange();
    });
  }

  function refreshBooks() {
    pages.book = 1;
    updateFilterSummary();
    renderBooks();
  }

  function refreshSources() {
    pages.source = 1;
    updateFilterSummary();
    renderSources();
  }

  function updateFilterSummary() {
    const bookLabels = [
      filters.priority ? priorities[filters.priority].label : "",
      filters.domain ? domains[filters.domain].label : "",
      filters.completion ? (filters.completion === "read" ? "Lus" : "À lire") : ""
    ].filter(Boolean);
    const sourceLabels = [filters.sourceType, filters.sourceDomain].filter(Boolean);

    for (const [prefix, labels] of [["book", bookLabels], ["source", sourceLabels]]) {
      const badge = $("#" + prefix + "FilterBadge");
      const summary = $("#" + prefix + "ActiveFilters");
      badge.hidden = labels.length === 0;
      badge.textContent = String(labels.length);
      summary.hidden = labels.length === 0;
      summary.textContent = labels.join(" · ");
    }
    updateInsights();
  }

  function closeFilterPanel(prefix) {
    $("#" + prefix + "Filters").open = false;
    $("#" + prefix + "FilterSummary").focus();
  }

  function mountFilterPanels() {
    $("#bookReset").addEventListener("click", () => {
      filters.priority = filters.domain = filters.completion = "";
      $("#fp").value = $("#fd").value = $("#fc").value = "";
      refreshBooks();
    });
    $("#sourceReset").addEventListener("click", () => {
      filters.sourceType = filters.sourceDomain = "";
      $("#fs").value = $("#sd").value = "";
      refreshSources();
    });

    document.addEventListener("pointerdown", event => {
      for (const prefix of ["book", "source"]) {
        const panel = $("#" + prefix + "Filters");
        if (panel.open && !panel.contains(event.target)) panel.open = false;
      }
    });

    for (const prefix of ["book", "source"]) {
      $("#" + prefix + "CloseFilters").addEventListener("click", () => closeFilterPanel(prefix));
      $("#" + prefix + "Filters").addEventListener("keydown", event => {
        if (event.key === "Escape") {
          event.preventDefault();
          closeFilterPanel(prefix);
        }
      });
    }
  }

  function mountTheme() {
    const control = $("#themeChoice");
    const allowed = new Set(["auto", "light", "dark"]);
    const themeKey = "lect-dec26-theme";
    let saved = "auto";
    try { saved = localStorage.getItem(themeKey) || "auto"; } catch {}
    control.value = allowed.has(saved) ? saved : "auto";

    function applyTheme() {
      if (control.value === "auto") document.documentElement.removeAttribute("data-theme");
      else document.documentElement.setAttribute("data-theme", control.value);

      for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
        const dark = control.value === "dark" ||
          (control.value === "auto" && (meta.getAttribute("media") || "").includes("dark"));
        meta.setAttribute("content", dark ? "#1b221e" : "#f8f7f2");
      }
    }

    applyTheme();
    control.addEventListener("change", () => {
      applyTheme();
      try { localStorage.setItem(themeKey, control.value); } catch {}
    });
  }

  function mountFilterControls() {
    mountSelect("#fp", [
      { value: "", label: "Toutes" },
      ...Object.entries(priorities).map(([id, entry]) => ({ value: id, label: entry.label }))
    ], "priority", refreshBooks);

    mountSelect("#fd", [
      { value: "", label: "Tous domaines" },
      ...Object.entries(domains).map(([id, entry]) => ({ value: id, label: entry.label }))
    ], "domain", refreshBooks);

    mountSelect("#fc", [
      { value: "", label: "Tous" },
      { value: "unread", label: "À lire" },
      { value: "read", label: "Lus" }
    ], "completion", refreshBooks);

    const sourceTypes = [...new Set(sources.map(source => source.type))];
    mountSelect("#fs", [
      { value: "", label: "Toutes natures" },
      ...sourceTypes.map(type => ({ value: type, label: type }))
    ], "sourceType", refreshSources);

    mountSelect("#sd", [
      { value: "", label: "Tous domaines" },
      ...sourceGroups.map(({ key, label }) => ({ value: key, label }))
    ], "sourceDomain", refreshSources);

    $("#bookSearch").addEventListener("input", event => {
      filters.bookQuery = event.target.value;
      refreshBooks();
    });

    $("#sourceSearch").addEventListener("input", event => {
      filters.sourceQuery = event.target.value;
      refreshSources();
    });

    // A suggested next reading is deterministic: first unread priority-1 item,
    // then the first remaining item. It is not a new editorial ranking.
    $("#resumeBook").addEventListener("click", () => {
      const book = nextReading();
      if (!book) return;
      openBook(book.id, "unread");
    });
  }

  // Shared navigation for the dashboard and backlinks in research records.
  function openBook(id, completion = "") {
    filters.priority = filters.domain = "";
    filters.completion = completion;
    filters.bookQuery = id;
    $("#fp").value = $("#fd").value = "";
    $("#fc").value = completion;
    $("#bookSearch").value = id;
    refreshBooks();
    goTo("bibliotheque");
  }

  function nextReading() {
    return books.find(book => book.priority === 1 && !completed.has(book.id)) ||
      books.find(book => !completed.has(book.id));
  }

  function updateResume() {
    const next = nextReading();
    $("#resumeLabel").textContent = next?.priority === 1 ? "Prochaine lecture fondamentale" : "Prochaine lecture";
    $("#resumeTitle").textContent = next ? next.title : "Toutes les lectures sont terminées.";
    $("#resumeAuthor").textContent = next ? next.author + " · " + next.id : "";
    $("#resumeBook").disabled = !next;
  }

  /* 04. Catalogue insights -------------------------------------------------
     The graphs use the entire catalogue as their denominator. Clickable
     domain rows share the native filter state rather than a second filter
     system. Only bar lengths and labels update, preserving keyboard focus. */

  const bookGroups = Object.entries(domains).map(([key, domain]) => ({
    key, label: domain.label, color: domain.color,
    items: books.filter(book => book.domain === key)
  })).filter(group => group.items.length);

  const sourceGroups = [...new Set(sources.map(source => source.domain))].map(label => ({
    key: label, label, color: domainColors.get(label) || "var(--d-law)",
    items: sources.filter(source => source.domain === label)
  }));

  const insightRows = [];

  function mountInsights() {
    for (const [groups, stateKey, select, container, refresh] of [
      [bookGroups, "domain", "#fd", "#bookChart", refreshBooks],
      [sourceGroups, "sourceDomain", "#sd", "#sourceChart", refreshSources]
    ]) {
      const isBook = stateKey === "domain";
      const max = Math.max(1, ...groups.map(group => group.items.length));
      for (const group of groups) {
        const button = make("button", { className: "insight-row", color: group.color });
        button.type = "button";
        const label = make("span", { className: "insight-label", text: group.label });
        const count = make("span", { className: "insight-count" });
        const track = make("span", { className: "insight-track" });
        track.setAttribute("aria-hidden", "true");
        const fill = make("span", { className: "insight-fill" });
        track.append(fill);
        button.append(label, count, track);
        button.addEventListener("click", () => {
          filters[stateKey] = filters[stateKey] === group.key ? "" : group.key;
          $(select).value = filters[stateKey];
          refresh();
        });
        $(container).append(button);
        insightRows.push({ group, stateKey, button, count, fill, isBook, max });
      }
    }
  }

  function updateInsights() {
    for (const { group, stateKey, button, count, fill, isBook, max } of insightRows) {
      const total = group.items.length;
      const value = isBook ? group.items.filter(book => completed.has(book.id)).length : total;
      count.textContent = isBook ? value + " / " + total : String(total);
      fill.style.width = 100 * value / (isBook ? total : max) + "%";
      button.setAttribute("aria-pressed", String(filters[stateKey] === group.key));
      button.setAttribute("aria-label", group.label + " : " +
        (isBook ? value + " ouvrages lus sur " + total : total + " sources") +
        ". Filtrer par ce domaine.");
    }
  }

  /* Motion is decorative: no animation library, timer or scroll listener. */
  function mountCloudControl() {
    const control = $("#cloudPause");
    const cover = $("#heroCover");
    control.addEventListener("click", () => {
      const paused = control.getAttribute("aria-pressed") !== "true";
      control.setAttribute("aria-pressed", String(paused));
      cover.setAttribute("data-cloud-paused", String(paused));
    });
  }

  /* 05. Pagination ----------------------------------------------------------
     Keep pages small on all screens. Recalculate boundaries after filters,
     search or progress changes; no blank final pages after an item disappears. */

  function paginate(key, entries) {
    const size = PAGE_SIZE[key];
    const total = Math.max(1, Math.ceil(entries.length / size));
    pages[key] = Math.min(Math.max(1, pages[key]), total);
    const start = (pages[key] - 1) * size;
    $("#" + key + "Pagination").hidden = total === 1;
    $("#" + key + "Prev").disabled = pages[key] === 1;
    $("#" + key + "Next").disabled = pages[key] === total;
    $("#" + key + "Page").textContent = "Page " + pages[key] + " / " + total;
    return { start, entries: entries.slice(start, start + size) };
  }

  function mountPaginator(key, render, countSelector) {
    for (const [direction, suffix] of [[-1, "Prev"], [1, "Next"]]) {
      $("#" + key + suffix).addEventListener("click", () => {
        pages[key] += direction;
        render();
        const count = $(countSelector);
        count.focus({ preventScroll: true });
        count.scrollIntoView({ block: "start" });
      });
    }
  }

  /* 06. Book rendering ------------------------------------------------------ */

  function createBookRow(book) {
    const row = make("article", {
      className: completed.has(book.id) ? "book done" : "book"
    });

    const checkbox = make("input");
    checkbox.type = "checkbox";
    checkbox.checked = completed.has(book.id);
    checkbox.setAttribute("aria-label", "Ouvrage lu : " + book.title + " — " + book.author);

    const body = make("div", { className: "book-main" });
    const priority = make("span", { className: "p priority-tag", text: priorities[book.priority].label });
    priority.setAttribute("data-priority", String(book.priority));

    body.append(
      make("div", { className: "t book-title", text: book.title }),
      make("div", { className: "a book-author", text: book.author + " · " + book.id })
    );

    row.append(
      checkbox,
      body,
      priority,
      make("div", { className: "r book-reading", text: book.reading }),
      createBookAccess(book)
    );

    // Updating one row does not destroy filters, scroll position or other rows.
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) completed.add(book.id);
      else completed.delete(book.id);
      saveProgress();
      row.classList.toggle("done", checkbox.checked);
      updateProgress();
      // Checked items disappear only if a completion filter requests that.
      if (filters.completion) {
        renderBooks();
        elements.bookCount.focus({ preventScroll: true });
      }
    });

    return row;
  }

  function externalLink(url, label, className) {
    const href = safeLink(url);
    if (!href) return null;
    const link = make("a", { text: label, className });
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  function createBookAccess(book) {
    const access = make("div", { className: "book-access" });
    const [label, url, provider] = BOOK_ACCESS[book.id] || [];
    const primary = externalLink(url, label, "book-access-link");
    if (primary) {
      primary.setAttribute("aria-label", label + " — " + book.title + " (" + provider + ", nouvel onglet)");
      primary.title = provider + " — nouvel onglet";
      access.append(primary);
    }
    const related = sourcesByBook.get(book.id);
    if (related.length) {
      const details = make("details", { className: "book-sources" });
      const summary = make("summary", {
        text: related.length + (related.length === 1 ? " source liée" : " sources liées")
      });
      const list = make("ul", { className: "book-source-list" });
      for (const source of related) {
        const item = make("li");
        const link = externalLink(source.url, source.title, "book-source-link");
        item.append(
          link || make("span", { text: source.title }),
          make("span", { className: "book-source-meta", text: source.id + " · " + source.author + " · " + source.access }),
          make("p", { className: "book-source-usage", text: source.usage })
        );
        if (source.caution) item.append(make("p", {
          className: "book-source-caution", text: "Précaution : " + source.caution
        }));
        list.append(item);
      }
      details.append(summary, list);
      access.append(details);
    }
    return access;
  }

  function domainHeading(label, color) {
    return make("h2", { className: "domain-heading", text: label, color });
  }

  function appendGrouped(fragment, entries, describe, render) {
    let previous = null;
    for (const entry of entries) {
      const domain = describe(entry);
      if (domain.label !== previous) {
        fragment.append(domainHeading(domain.label, domain.color));
        previous = domain.label;
      }
      fragment.append(render(entry));
    }
  }

  function renderBooks() {
    const visible = bookIndex.filter(({ book, search }) =>
      (!filters.priority || String(book.priority) === filters.priority) &&
      (!filters.domain || book.domain === filters.domain) &&
      (!filters.completion || completed.has(book.id) === (filters.completion === "read")) &&
      (/^E\d+$/i.test(filters.bookQuery.trim())
        ? book.id.toLowerCase() === filters.bookQuery.trim().toLowerCase()
        : matchesQuery(search, filters.bookQuery))
    );

    const page = paginate("book", visible);
    $("#bookColumns").hidden = visible.length === 0;
    elements.bookCount.textContent = visible.length
      ? (page.start + 1) + "–" + (page.start + page.entries.length) + " sur " + visible.length + " ouvrages"
      : "0 ouvrage";

    if (!visible.length) {
      emptyMessage(elements.books, "Aucun ouvrage correspondant. Modifiez la recherche ou les filtres.");
      return;
    }

    const fragment = document.createDocumentFragment();
    appendGrouped(fragment, page.entries,
      ({ book }) => domains[book.domain],
      ({ book }) => createBookRow(book));
    elements.books.replaceChildren(fragment);
  }

  /* 07. Sources, study plan and exercises ----------------------------------- */

  function createNote(entry, className) {
    const note = make("article", { className, color: entry.color });
    note.append(make("h3", { text: entry.title }), make("p", { text: entry.text }));
    return note;
  }

  function safeLink(url) {
    try {
      const parsed = new URL(url);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") return parsed.href;
    } catch {
      // Invalid source URLs are not rendered as actionable links.
    }
    return null;
  }

  function createSource(source) {
    const details = make("details", { className: "source-entry" });
    const summary = make("summary", { className: "entry-summary" });
    const identity = make("div", { className: "entry-identity" });
    identity.append(
      make("span", { className: "entry-title", text: source.title }),
      make("span", { className: "entry-meta", text: source.author + " · " + source.date + " · " + source.id })
    );
    summary.append(identity, make("span", { className: "source-type", text: source.type }));
    const content = make("div", { className: "entry-body" });
    const related = make("div", { className: "source-backlinks" });
    related.append(make("b", { text: "Ouvrages liés" }));
    for (const id of [...new Set(sourceIds(source))]) {
      const book = books.find(entry => entry.id === id);
      const button = make("button", { className: "source-book-link", text: id + " · " + book.title });
      button.type = "button";
      button.addEventListener("click", () => openBook(id));
      related.append(button);
    }
    content.append(
      related,
      paragraph("Accès : ", source.access),
      paragraph("Usage : ", source.usage),
      paragraph("Précaution : ", source.caution)
    );
    details.append(summary, content);

    const link = externalLink(source.url, "Ouvrir la source", "source-open-link");
    if (link) {
      const line = make("p");
      line.append(link);
      content.append(line);
    }

    return details;
  }

  function renderSources() {
    const visible = sourceIndex.filter(({ source, search }) =>
      (!filters.sourceType || filters.sourceType === source.type) &&
      (!filters.sourceDomain || filters.sourceDomain === source.domain) &&
      matchesQuery(search, filters.sourceQuery)
    );

    const page = paginate("source", visible);
    elements.sourceCount.textContent = visible.length
      ? (page.start + 1) + "–" + (page.start + page.entries.length) + " sur " + visible.length + " sources"
      : "0 source";

    if (!visible.length) {
      emptyMessage(elements.sources, "Aucune source correspondante. Modifiez la recherche ou le filtre.");
      return;
    }

    const fragment = document.createDocumentFragment();
    appendGrouped(fragment, page.entries,
      ({ source }) => ({ label: source.domain, color: domainColors.get(source.domain) || "var(--d-law)" }),
      ({ source }) => createSource(source));
    elements.sources.replaceChildren(fragment);
  }

  function renderStudyNotes() {
    $("#weeks").replaceChildren(...weeks.map(entry => createNote(entry, "wk")));
    $("#tips").replaceChildren(...tips.map(entry => createNote(entry, "tip")));

    renderControversies();
  }

  function renderControversies() {
    const page = paginate("controversy", controversies);
    $("#controversyCount").textContent = (page.start + 1) + "–" + (page.start + page.entries.length) + " sur " + controversies.length + " exercices";
    $("#cont").replaceChildren(...page.entries.map((entry, index) => {
      const details = make("details", { className: "controversy-entry" });
      const summary = make("summary", { className: "entry-summary" });
      const identity = make("div", { className: "entry-identity" });
      identity.append(
        make("span", { className: "entry-title", text: entry.title }),
        make("span", { className: "entry-meta", text: entry.authors })
      );
      summary.append(make("span", {
        className: "exercise-number",
        text: String(page.start + index + 1).padStart(2, "0")
      }), identity);
      const content = make("div", { className: "entry-body" });
      content.append(paragraph("Exercice : ", entry.exercise));
      details.append(summary, content);
      return details;
    }));
  }

  /* 08. Backup controls ----------------------------------------------------- */

  function setMessage(text) {
    elements.syncMessage.textContent = text;
  }

  function tryImport(text) {
    try {
      importBackup(text);
    } catch {
      setMessage("Code ou fichier non reconnu, ou trop volumineux : rien n’a été modifié.");
    }
  }

  function mountBackupControls() {
    $("#bCopy").addEventListener("click", async () => {
      const backup = createBackup();
      try {
        await navigator.clipboard.writeText(backup);
        setMessage("Code copié.");
      } catch {
        elements.backupField.value = backup;
        elements.backupField.focus();
        elements.backupField.select();
        setMessage("Copie automatique impossible : copiez le code sélectionné.");
      }
    });

    $("#bDl").addEventListener("click", () => {
      const url = URL.createObjectURL(new Blob([createBackup()], { type: "application/json" }));
      const link = make("a");
      link.href = url;
      link.download = "progression-lectures.json";
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setMessage("Fichier de progression préparé.");
    });

    $("#bFile").addEventListener("click", () => elements.fileInput.click());

    elements.fileInput.addEventListener("change", async () => {
      const file = elements.fileInput.files[0];
      if (!file) return;
      try {
        if (file.size > MAX_IMPORT_BYTES) throw new Error("Fichier trop volumineux.");
        tryImport(await file.text());
      } catch {
        setMessage("Impossible de lire ce fichier, ou fichier trop volumineux.");
      } finally {
        elements.fileInput.value = "";
      }
    });

    $("#bImp").addEventListener("click", () => tryImport(elements.backupField.value.trim()));
  }

  /* 09. Startup and PWA registration ---------------------------------------- */

  renderStudyNotes();
  mountFilterControls();
  mountInsights();
  mountCloudControl();
  mountFilterPanels();
  mountTheme();
  updateFilterSummary();
  mountBackupControls();
  renderBooks();
  renderSources();
  updateProgress();
  mountPaginator("book", renderBooks, "#bookCount");
  mountPaginator("source", renderSources, "#sourceCount");
  mountPaginator("controversy", renderControversies, "#controversyCount");
  mountNavigation();

  // Keep the app usable from file://. Service workers require a secure context
  // (HTTPS, or localhost for development). Register without blocking the UI.
  if ("serviceWorker" in navigator && window.isSecureContext && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register("sw.js").catch(error => {
      console.warn("Mode hors ligne indisponible :", error);
    });
  }
})();
