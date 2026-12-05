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
