const SERVICIOS = [
  {
    titulo: "Reformas Integrales",
    descripcion: "Planificación, demolición, instalaciones y acabados coordinados por un único equipo técnico.",
    icono: "home",
  },
  {
    titulo: "Cocinas y Baños",
    descripcion: "Espacios de alto uso con ergonomía, iluminación precisa y materiales preparados para durar.",
    icono: "tool",
  },
  {
    titulo: "Locales Comerciales",
    descripcion: "Adaptación de negocios, oficinas y hospitality con entregas ágiles y normativa europea.",
    icono: "briefcase",
  },
  {
    titulo: "Eficiencia Energética",
    descripcion: "Aislamiento, cerramientos y soluciones que reducen consumo sin sacrificar diseño.",
    icono: "bolt",
  },
];

const TESTIMONIOS = [
  {
    texto: "Global Fix gestionó nuestra reforma de principio a fin con una comunicación impecable. El piso quedó más luminoso, funcional y listo antes de lo previsto.",
    nombre: "Marina Soler",
    ciudad: "Barcelona",
  },
  {
    texto: "Necesitábamos renovar un local sin cerrar demasiado tiempo. Coordinaron gremios, permisos y acabados con una precisión que se nota en el resultado.",
    nombre: "Javier Ortega",
    ciudad: "Madrid",
  },
  {
    texto: "Nos ayudaron a elegir materiales, optimizar presupuesto y mejorar el aislamiento de la vivienda. El trato fue cercano y muy profesional.",
    nombre: "Clara Mendes",
    ciudad: "Lisboa",
  },
];

const ICONS = {
  home: `
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="m3 10.5 9-7 9 7" />
      <path d="M5 10v10h14V10" />
      <path d="M9 20v-6h6v6" />
    </svg>
  `,
  tool: `
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14.7 6.3a4 4 0 0 0-5 5L3 18v3h3l6.7-6.7a4 4 0 0 0 5-5l-2.4 2.4-3-3 2.4-2.4Z" />
    </svg>
  `,
  briefcase: `
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 13h18" />
    </svg>
  `,
  bolt: `
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M13 2 4 14h7l-1 8 10-13h-7l0-7Z" />
    </svg>
  `,
  arrowLeft: `
    <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="m15 18-6-6 6-6" />
    </svg>
  `,
  arrowRight: `
    <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="m9 18 6-6-6-6" />
    </svg>
  `,
};

function renderHero() {
  document.getElementById("hero").innerHTML = `
    <div class="hero__content">
      <span class="eyebrow reveal">España y mercado europeo</span>
      <h1 class="reveal">Transformamos Espacios, Creamos Valor</h1>
      <p class="reveal">
        Global Fix diseña y ejecuta reformas integrales para viviendas, locales y espacios profesionales con una gestión clara, acabados duraderos y mirada técnica.
      </p>
      <div class="hero__actions reveal">
        <a class="button" href="#" onclick="window.open('https://wa.me/+34670504544', '_blank'); return false;">Solicitar Presupuesto</a>
        <a class="button button--ghost" href="#proyectos">Ver proyectos</a>
      </div>
    </div>

    <div class="hero__visual reveal" data-parallax>
      <img
        class="hero__image"
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&auto=format&fit=crop&q=82"
        alt="Interior moderno reformado por Global Fix"
        width="1400"
        height="1000"
        fetchpriority="high"
      />
      
    </div>
  `;
}

function renderServices() {
  document.getElementById("servicios").innerHTML = `
    <div class="section-head reveal">
      <span class="eyebrow">Servicios</span>
      <h2 id="servicios-title" class="section-title">Reformas con método, diseño y control técnico</h2>
      <p class="section-copy">
        Unimos oficio, planificación y estética contemporánea para entregar espacios listos para habitar, vender o explotar.
      </p>
    </div>

    <div class="services__grid">
      ${SERVICIOS.map(
        (servicio) => `
          <article class="service-card reveal">
            <span class="service-card__icon">${ICONS[servicio.icono]}</span>
            <h3>${servicio.titulo}</h3>
            <p>${servicio.descripcion}</p>
          </article>
        `
      ).join("")}
    </div>
  `;
}

function renderProjects() {
  document.getElementById("proyectos").innerHTML = `
    <div class="section-head reveal">
      <span class="eyebrow">Proyectos</span>
      <h2 id="proyectos-title" class="section-title">Obras recientes con identidad europea</h2>
      <p class="section-copy">
        Reformas residenciales, comerciales y turísticas con decisiones materiales pensadas para durar.
      </p>
    </div>

    <div class="project-controls reveal" aria-label="Controles de proyectos">
      <button class="icon-button" type="button" data-project-prev aria-label="Proyecto anterior">${ICONS.arrowLeft}</button>
      <button class="icon-button" type="button" data-project-next aria-label="Proyecto siguiente">${ICONS.arrowRight}</button>
    </div>

    <div class="projects__viewport">
      <div class="projects__track" data-project-track aria-label="Carrusel horizontal de proyectos"></div>
    </div>
  `;
}

function renderTestimonials() {
  document.getElementById("testimonios").innerHTML = `
    <div class="section-head reveal">
      <span class="eyebrow">Clientes</span>
      <h2 id="testimonios-title" class="section-title">Confianza construida obra a obra</h2>
      <p class="section-copy">
        Experiencias reales de clientes que necesitaban claridad, cumplimiento y acabados profesionales.
      </p>
    </div>

    <div class="testimonials__shell reveal">
      <div data-testimonial-list>
        ${TESTIMONIOS.map(
          (testimonio, index) => `
            <article class="testimonial ${index === 0 ? "is-active" : ""}" data-testimonial="${index}">
              <p class="testimonial__quote">“${testimonio.texto}”</p>
              <div class="testimonial__person">
                <h3>${testimonio.nombre}</h3>
                <span>${testimonio.ciudad}</span>
              </div>
            </article>
          `
        ).join("")}
      </div>
      <div class="testimonial__dots" data-testimonial-dots aria-label="Selector de testimonios">
        ${TESTIMONIOS.map(
          (_, index) => `
            <button class="testimonial__dot ${index === 0 ? "is-active" : ""}" type="button" data-testimonial-dot="${index}" aria-label="Ver testimonio ${index + 1}"></button>
          `
        ).join("")}
      </div>
    </div>
  `;
}

function renderFooter() {
  const basePath = window.GLOBAL_FIX_BASE || "";

  document.getElementById("footer").innerHTML = `
    <div class="footer__inner">
      <div class="footer__grid">
        <div class="footer__brand">
          <img class="footer__logo" src="${basePath}assets/images/logo.jpeg" alt="Global Fix" width="62" height="62" loading="lazy" />
          <h2>Global Fix</h2>
          <p>Especialistas en reformas integrales, remodelaciones y adecuación de espacios para España y Europa.</p>
        </div>

        <div class="footer__col">
          <h3>Enlaces</h3>
          <a class="footer__link" href="#hero">Inicio</a>
          <a class="footer__link" href="#servicios">Servicios</a>
          <a class="footer__link" href="#proyectos">Proyectos</a>
          <a class="footer__link" href="#testimonios">Testimonios</a>
        </div>

        <div class="footer__col">
          <h3>Contacto</h3>
          <a class="footer__link" href="mailto:contacto@globalfix.es">contacto@globalfix.es</a>
          <a class="footer__link" href="tel:+34900123456">+34 900 123 456</a>
          <span class="footer__link">Madrid, España</span>
        </div>

        <div class="footer__col">
          <h3>Redes</h3>
          <div class="socials">
            <a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram"><i class="fab fa-instagram"></i
            ></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fab fa-tiktok"></i></a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook"><i class="fab fa-facebook"></i
            ></a>
          </div>
        </div>
      </div>

      <div class="footer__bottom">
        <span>© <span id="year"></span> Global Fix. Todos los derechos reservados.</span>
        <span>Reformas profesionales en España y Europa.</span>
      </div>
    </div>
  `;

  document.getElementById("year").textContent = new Date().getFullYear();
}

function initTestimonials() {
  const testimonials = document.querySelectorAll("[data-testimonial]");
  const dots = document.querySelectorAll("[data-testimonial-dot]");
  let current = 0;
  let timer = null;

  const show = (index) => {
    current = index;
    testimonials.forEach((testimonial, testimonialIndex) => {
      testimonial.classList.toggle("is-active", testimonialIndex === current);
    });
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === current);
    });
  };

  const start = () => {
    timer = window.setInterval(() => {
      show((current + 1) % testimonials.length);
    }, 5200);
  };

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      window.clearInterval(timer);
      show(Number(dot.dataset.testimonialDot));
      start();
    });
  });

  start();
}

function initParallax() {
  const panels = document.querySelectorAll("[data-parallax]");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    panels.forEach((panel) => {
      const image = panel.querySelector("img");
      if (!image) return;
      image.style.transform = `translateY(${scrollY * 0.035}px) scale(1.04)`;
    });
  }, { passive: true });
}

document.addEventListener("DOMContentLoaded", () => {
  renderHero();
  renderServices();
  renderProjects();
  renderTestimonials();
  renderFooter();
  initNavbar();
  initProjectCarousel();
  initTestimonials();
  initScrollAnimations();
  initWaveBackground();
  initParallax();
});
