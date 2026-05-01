function initNavbar() {
  const navbar = document.getElementById("navbar");
  const basePath = window.GLOBAL_FIX_BASE || "";

  navbar.innerHTML = `
    <nav class="nav" aria-label="Navegación principal">
      <a class="brand" href="#hero" aria-label="Global Fix - Inicio">
        <img class="brand__mark" src="${basePath}assets/images/logo_nav.jpeg" alt="Global Fix" width="48" height="48" />
        <span class="brand__text">
          <span class="brand__name">Global Fix</span>
          <span class="brand__tagline">Reformas europeas</span>
        </span>
      </a>

      <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Abrir menú">
        <span></span>
      </button>

      <div id="nav-menu" class="nav__menu">
        <a class="nav__link" href="#hero">Inicio</a>
        <a class="nav__link" href="#servicios">Servicios</a>
        <a class="nav__link" href="#proyectos">Proyectos</a>
        <a class="nav__link" href="#footer">Contacto</a>
      </div>
    </nav>
  `;

  const toggle = navbar.querySelector(".nav__toggle");
  const menu = navbar.querySelector(".nav__menu");
  const links = navbar.querySelectorAll(".nav__link");

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menú");
    menu.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";

    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
    menu.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  links.forEach((link) => link.addEventListener("click", closeMenu));

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) closeMenu();
  });
}
