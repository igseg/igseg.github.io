(function () {
  "use strict";

  const loaded = Array.isArray(window.PAPERS);
  const papers = loaded ? window.PAPERS : [];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
    );

  const formatText = (value) => escapeHtml(value).replace(/\*([^*]+)\*/g, "<em>$1</em>");

  const link = (label, url) => `<a href="${escapeHtml(url)}">${escapeHtml(label)}</a>`;

  const topicKey = (topic) => String(topic).trim().toLowerCase();

  function coauthorLine(coauthors) {
    const names = (coauthors || []).map((c) =>
      typeof c === "string" ? escapeHtml(c) : c.url ? link(c.name, c.url) : escapeHtml(c.name)
    );
    if (names.length === 0) return "";
    if (names.length === 1) return `with ${names[0]}`;
    if (names.length === 2) return `with ${names[0]} and ${names[1]}`;
    return `with ${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
  }

  function venueLine(paper) {
    const parts = [];
    if (paper.journal) {
      parts.push(`<em>${escapeHtml(paper.journal)}</em>` + (paper.details ? `, ${escapeHtml(paper.details)}` : ""));
    } else if (paper.details) {
      parts.push(escapeHtml(paper.details));
    }
    if (paper.note) parts.push(formatText(paper.note));
    return parts.join(" · ");
  }

  function yearRank(label) {
    if (label === "") return -Infinity;
    const year = Number(label);
    return Number.isFinite(year) ? year : Infinity;
  }

  const topicLabels = new Map();
  const topicCounts = new Map();
  papers.filter((paper) => !paper.jobMarketPaper).forEach((paper) => {
    new Set((paper.topics || []).map(topicKey)).forEach((key) => {
      if (!key) return;
      topicCounts.set(key, (topicCounts.get(key) || 0) + 1);
    });
    (paper.topics || []).forEach((topic) => {
      const key = topicKey(topic);
      if (key && !topicLabels.has(key)) topicLabels.set(key, String(topic).trim());
    });
  });

  const topicButton = (key, label) =>
    `<button type="button" class="topic" data-topic="${escapeHtml(key)}" aria-pressed="false">${escapeHtml(label)}</button>`;

  function paperHtml(paper, index, featured = false) {
    const abstractId = `abstract-${index + 1}`;
    const links = Object.entries(paper.links || {}).map(([label, url]) => link(label, url));
    if (paper.abstract && !featured) {
      links.push(
        `<button type="button" class="abstract-toggle" aria-expanded="false" aria-controls="${abstractId}">Abstract</button>`
      );
    }
    const authors = coauthorLine(paper.coauthors);
    const venue = venueLine(paper);
    const topics = featured ? [] : Array.from(new Set((paper.topics || []).map(topicKey))).filter(Boolean);
    const abstract = paper.abstract
      ? String(paper.abstract)
          .split(/\n\s*\n/)
          .map((para) => `<p>${formatText(para.trim())}</p>`)
          .join("")
      : "";

    return `
      <li class="paper">
        <p class="paper-title">${formatText(paper.title || "Untitled")}</p>
        ${authors ? `<p class="paper-authors">${authors}</p>` : ""}
        ${venue ? `<p class="paper-venue">${venue}</p>` : ""}
        ${links.length ? `<p class="paper-links">${links.join('<span class="sep" aria-hidden="true">·</span>')}</p>` : ""}
        ${abstract ? `<div class="paper-abstract" id="${abstractId}"${featured ? "" : " hidden"}>${abstract}</div>` : ""}
        ${
          topics.length
            ? `<ul class="paper-topics" aria-label="Topics">${topics
                .map((key) => `<li>${topicButton(key, topicLabels.get(key))}</li>`)
                .join("")}</ul>`
            : ""
        }
      </li>`;
  }

  const sections = Array.from(document.querySelectorAll("section[data-status]"));

  sections.forEach((section) => {
    const status = section.dataset.status;
    const items = [];
    papers.forEach((paper, index) => {
      if (!paper.jobMarketPaper && (paper.status || "working") === status) items.push({ paper, index });
    });

    if (items.length === 0) {
      if (loaded) section.hidden = true;
      return;
    }

    const groups = new Map();
    items.forEach((item) => {
      const label = item.paper.year == null ? "" : String(item.paper.year).trim();
      if (!groups.has(label)) groups.set(label, []);
      groups.get(label).push(item);
    });
    const labels = Array.from(groups.keys()).sort((a, b) => yearRank(b) - yearRank(a));

    section.querySelector(".paper-groups").innerHTML = labels
      .map(
        (label) => `
        <div class="year-group">
          ${label ? `<h3 class="year">${escapeHtml(label)}</h3>` : ""}
          <ol class="papers">${groups
            .get(label)
            .map(({ paper, index }) => paperHtml(paper, index))
            .join("")}</ol>
        </div>`
      )
      .join("");
  });

  const jobMarket = document.getElementById("job-market-paper");
  const jobMarketPapers = [];
  papers.forEach((paper, index) => {
    if (paper.jobMarketPaper) jobMarketPapers.push({ paper, index });
  });
  if (jobMarket && jobMarketPapers.length) {
    jobMarket.querySelector(".paper-groups").innerHTML = `<ol class="papers">${jobMarketPapers
      .map(({ paper, index }) => paperHtml(paper, index, true))
      .join("")}</ol>`;
    jobMarket.hidden = false;
  }

  document.querySelectorAll('.jump a[href^="#"]').forEach((navLink) => {
    const target = document.getElementById(navLink.getAttribute("href").slice(1));
    if (target && target.hidden) navLink.hidden = true;
  });

  if (!loaded) {
    console.error("papers.js did not load or has a typo. Open papers.js and check the line shown above.");
    const note = sections.length && sections[0].querySelector(".empty-note");
    if (note) {
      note.textContent = "The list of papers could not be loaded.";
      note.hidden = false;
    }
  }

  const filterBar = document.getElementById("topic-filter");
  const topicKeys = Array.from(topicLabels.keys()).sort(
    (a, b) => topicCounts.get(b) - topicCounts.get(a) || topicLabels.get(a).localeCompare(topicLabels.get(b))
  );

  if (filterBar && topicKeys.length) {
    filterBar.querySelector(".topic-list").innerHTML =
      `<li>${topicButton("", "All")}</li>` +
      topicKeys.map((key) => `<li>${topicButton(key, topicLabels.get(key))}</li>`).join("");
    filterBar.hidden = false;
  }

  const records = Array.from(document.querySelectorAll("section[data-status] .paper")).map((el) => ({
    el,
    keys: new Set(Array.from(el.querySelectorAll(".paper-topics .topic"), (b) => b.dataset.topic)),
  }));

  let active = "";

  function applyFilter(key) {
    active = topicLabels.has(key) ? key : "";

    records.forEach(({ el, keys }) => {
      el.hidden = active !== "" && !keys.has(active);
    });
    document.querySelectorAll(".year-group").forEach((group) => {
      group.hidden = !group.querySelector(".paper:not([hidden])");
    });
    sections.forEach((section) => {
      const note = section.querySelector(".empty-note");
      if (note && loaded) note.hidden = Boolean(section.querySelector(".paper:not([hidden])"));
    });
    document.querySelectorAll(".topic").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.topic === active));
    });

    try {
      const url = new URL(window.location.href);
      if (active) url.searchParams.set("topic", active);
      else url.searchParams.delete("topic");
      window.history.replaceState(null, "", url);
    } catch (error) {
    }
  }

  document.addEventListener("click", (event) => {
    const toggle = event.target.closest(".abstract-toggle");
    if (toggle) {
      const open = toggle.getAttribute("aria-expanded") === "true";
      const box = document.getElementById(toggle.getAttribute("aria-controls"));
      toggle.setAttribute("aria-expanded", String(!open));
      if (box) box.hidden = open;
      return;
    }

    const tag = event.target.closest(".topic");
    if (!tag) return;
    const key = tag.dataset.topic;
    applyFilter(key === active ? "" : key);

    if (filterBar && !filterBar.contains(tag) && filterBar.getBoundingClientRect().top < 0) {
      filterBar.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
    }
  });

  const requested = new URLSearchParams(window.location.search).get("topic");
  applyFilter(requested ? topicKey(requested) : "");

  const wrap = document.getElementById("last-updated-wrap");
  const updated = new Date(document.lastModified);
  if (wrap && !Number.isNaN(updated.getTime())) {
    document.getElementById("last-updated").textContent = updated.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
    wrap.hidden = false;
  }
})();
