// Footer year.
const yearTarget = document.querySelector("[data-year]");
if (yearTarget) {
  yearTarget.textContent = String(new Date().getFullYear());
}

// Collapse the news list to the six newest items once it grows longer than that.
const NEWS_VISIBLE = 6;
const news = document.querySelector("[data-news]");
const newsCount = news ? news.children.length : 0;

if (news && newsCount > NEWS_VISIBLE) {
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "news-toggle";

  const render = (collapsed) => {
    news.classList.toggle("is-collapsed", collapsed);
    toggle.setAttribute("aria-expanded", String(!collapsed));
    toggle.textContent = collapsed ? "See more" : "See less";
  };

  toggle.addEventListener("click", () => {
    render(!news.classList.contains("is-collapsed"));
  });

  news.after(toggle);
  render(true);
}

// Publications page: filter papers by topic tag (?tag=slug).
const pubFilter = document.querySelector("[data-pub-filter]");

if (pubFilter) {
  const papers = [...document.querySelectorAll("[data-pub-tags]")];
  const years = [...document.querySelectorAll("[data-pub-year]")];
  const status = document.querySelector("[data-pub-status]");
  const filterLinks = [...pubFilter.querySelectorAll("a[data-tag]")];
  const labels = new Map(filterLinks.map((link) => [link.dataset.tag, link.textContent.trim()]));

  const tagFromUrl = () => new URLSearchParams(window.location.search).get("tag") ?? "";

  const apply = (requested) => {
    const tag = labels.has(requested) ? requested : "";
    let shown = 0;

    papers.forEach((paper) => {
      const match = tag === "" || paper.dataset.pubTags.split(" ").includes(tag);
      paper.hidden = !match;
      if (match) shown += 1;
    });

    years.forEach((year) => {
      year.hidden = !year.querySelector("[data-pub-tags]:not([hidden])");
    });

    filterLinks.forEach((link) => {
      link.setAttribute("aria-current", String(link.dataset.tag === tag));
    });

    const noun = (n) => (n === 1 ? "paper" : "papers");
    status.textContent = tag
      ? `${shown} of ${papers.length} ${noun(papers.length)} tagged “${labels.get(tag)}”`
      : `${papers.length} ${noun(papers.length)}`;
  };

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-tag]");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();

    const tag = link.dataset.tag;
    const url = new URL(window.location.href);
    if (tag) {
      url.searchParams.set("tag", tag);
    } else {
      url.searchParams.delete("tag");
    }
    try {
      window.history.pushState({}, "", url);
    } catch {
      // Some browsers block history changes on file:// pages; filtering still works.
    }

    apply(tag);
    if (!pubFilter.contains(link)) {
      pubFilter.scrollIntoView({ block: "start" });
    }
  });

  window.addEventListener("popstate", () => apply(tagFromUrl()));
  apply(tagFromUrl());
}
