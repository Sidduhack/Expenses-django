document.addEventListener("DOMContentLoaded", () => {
  const dock = document.querySelector(".spotlight-dock");
  if (!dock) return;

  const tabs = [...dock.querySelectorAll("[data-spotlight-tab]")];

  const currentIndex = () => {
    if (window.location.pathname.startsWith("/admin/")) return 3;
    if (window.location.hash === "#transactions") return 1;
    if (window.location.hash === "#analytics") return 2;
    return 0;
  };

  const setActive = (index) => {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle("is-active", active);

      if (active) {
        tab.setAttribute("aria-current", "page");
      } else {
        tab.removeAttribute("aria-current");
      }
    });
  };

  setActive(currentIndex());
  window.addEventListener("hashchange", () => setActive(currentIndex()));
});