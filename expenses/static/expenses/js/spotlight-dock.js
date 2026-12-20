document.addEventListener("DOMContentLoaded", () => {
  const dock = document.querySelector(".spotlight-dock");
  if (!dock) return;

  const tabs = [...dock.querySelectorAll("[data-spotlight-tab]")];
  const beam = dock.querySelector(".spotlight-beam");
  const trigger = dock.querySelector(".spotlight-add");
  const orbit = dock.querySelector(".radial-orbit");
  const backdrop = document.querySelector(".radial-backdrop");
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
  const closeOrbit = () => {
    dock.classList.remove("is-radial-open");
    orbit?.classList.remove("is-open");
    backdrop?.classList.remove("is-active");
    trigger?.setAttribute("aria-expanded", "false");
    orbit?.setAttribute("aria-hidden", "true");
    orbit?.querySelectorAll(".radial-action").forEach((item) => item.setAttribute("tabindex", "-1"));
  };
  const toggleOrbit = () => {
    const opening = !dock.classList.contains("is-radial-open");
    if (!opening) { closeOrbit(); return; }
    dock.classList.add("is-radial-open");
    orbit?.classList.add("is-open");
    backdrop?.classList.add("is-active");
    trigger?.setAttribute("aria-expanded", "true");
    orbit?.setAttribute("aria-hidden", "false");
    orbit?.querySelectorAll(".radial-expense").forEach((item) => item.setAttribute("tabindex", "0"));
  };

  setActive(currentIndex(), false);
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      closeOrbit();
      setActive(index);
      window.location.assign(targets[index]);
    });
  });
  trigger?.addEventListener("click", toggleOrbit);
  backdrop?.addEventListener("click", closeOrbit);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeOrbit();
  });
  window.addEventListener("hashchange", () => setActive(currentIndex(), false));
  window.addEventListener("resize", () => { if (window.innerWidth > 850) closeOrbit(); });
});