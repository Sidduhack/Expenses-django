document.addEventListener("DOMContentLoaded", () => {
  const dock = document.querySelector(".spotlight-dock");
  if (!dock) return;

  const tabs = [...dock.querySelectorAll("[data-spotlight-tab]")];
  const beam = dock.querySelector(".spotlight-beam");
  const targets = ["/expenses/", "/expenses/#transactions", "/expenses/#analytics", "/admin/"];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const currentIndex = () => {
    if (window.location.pathname.startsWith("/admin/")) return 3;
    if (window.location.hash === "#transactions") return 1;
    if (window.location.hash === "#analytics") return 2;
    return 0;
  };

  const setActive = (index, animate = true) => {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-current", active ? "page" : "false");
    });
    dock.dataset.active = String(index);
    if (beam) {
      beam.style.transitionDuration = animate && !reducedMotion.matches ? "680ms" : "0ms";
      beam.style.transform = `translateX(${index * 100}%)`;
    }
  };

  setActive(currentIndex(), false);
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      setActive(index);
      window.location.assign(targets[index]);
    });
  });

  window.addEventListener("hashchange", () => setActive(currentIndex(), false));
});
