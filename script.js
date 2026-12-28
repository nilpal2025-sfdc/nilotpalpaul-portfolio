document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  });
});

const sectionLinks = [...navigation.querySelectorAll('a[href^="#"]')];
const sections = sectionLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach((link) => {
        const active = link.getAttribute("href") === "#" + entry.target.id;
        link.classList.toggle("active", active);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => observer.observe(section));
}


// Writing topic filters.
const writingFilters = [...document.querySelectorAll(".writing-filter")];
const writingCards = [...document.querySelectorAll(".writing-card[data-category]")];
const writingCount = document.getElementById("writingResultCount");
writingFilters.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visible = 0;
    writingFilters.forEach(option => {
      const active = option === button;
      option.classList.toggle("active", active);
      option.setAttribute("aria-pressed", String(active));
    });
    writingCards.forEach(card => {
      const show = filter === "all" || card.dataset.category === filter;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (writingCount) writingCount.textContent = visible + (visible === 1 ? " article" : " articles");
  });
});

// Reading progress and accessible back-to-top control.
const progressBar = document.getElementById("readingProgressBar");
const backToTop = document.getElementById("backToTop");
const updateScrollUI = () => {
  const root = document.documentElement;
  const scrollable = Math.max(0, root.scrollHeight - window.innerHeight);
  const percent = scrollable ? Math.min(100, Math.max(0, window.scrollY / scrollable * 100)) : 0;
  if (progressBar) progressBar.style.width = percent + "%";
  if (backToTop) backToTop.hidden = window.scrollY < 650;
};
window.addEventListener("scroll", updateScrollUI, { passive: true });
window.addEventListener("resize", updateScrollUI);
backToTop?.addEventListener("click", () => {
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
});
updateScrollUI();
