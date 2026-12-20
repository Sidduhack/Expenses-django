document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.getElementById("appSidebar");
    const toggle = document.getElementById("menuToggle");
    const backdrop = document.getElementById("sidebarBackdrop");
    if (!sidebar || !toggle || !backdrop) return;

    const mobileQuery = window.matchMedia("(max-width: 850px)");
    const closeSidebar = () => {
        sidebar.classList.remove("is-open");
        backdrop.classList.remove("is-active");
        backdrop.setAttribute("aria-hidden", "true");
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("sidebar-open");
    };
    const openSidebar = () => {
        sidebar.classList.add("is-open");
        backdrop.classList.add("is-active");
        backdrop.setAttribute("aria-hidden", "false");
        toggle.setAttribute("aria-expanded", "true");
        document.body.classList.add("sidebar-open");
    };

    toggle.addEventListener("click", () => {
        sidebar.classList.contains("is-open") ? closeSidebar() : openSidebar();
    });
    backdrop.addEventListener("click", closeSidebar);
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && sidebar.classList.contains("is-open")) {
            closeSidebar();
            toggle.focus();
        }
    });
    sidebar.querySelectorAll(".nav-link").forEach((link) => link.addEventListener("click", closeSidebar));
    mobileQuery.addEventListener("change", (event) => {
        if (!event.matches) closeSidebar();
    });
});