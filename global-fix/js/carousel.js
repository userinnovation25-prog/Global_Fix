const PROYECTOS = [
  {
    titulo: "Renovación Integral - Barcelona",
    descripcion: "Reforma completa de piso con cocina abierta, carpintería a medida y acabados premium.",
    imagen: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80",
    ubicacion: "Barcelona, España",
  },
  {
    titulo: "Cocina Contemporánea - Madrid",
    descripcion: "Rediseño funcional con isla central, iluminación técnica y superficies de alta resistencia.",
    imagen: "https://images.unsplash.com/photo-1556909114-44e3c6f6c0c4?w=1200&auto=format&fit=crop&q=80",
    ubicacion: "Madrid, España",
  },
  {
    titulo: "Ático Luminoso - Valencia",
    descripcion: "Optimización de distribución, cerramientos eficientes y terraza integrada al salón.",
    imagen: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&auto=format&fit=crop&q=80",
    ubicacion: "Valencia, España",
  },
  {
    titulo: "Baño Spa - Málaga",
    descripcion: "Microcemento, grifería empotrada y soluciones antihumedad para una experiencia cálida.",
    imagen: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&auto=format&fit=crop&q=80",
    ubicacion: "Málaga, España",
  },
  {
    titulo: "Apartamento Turístico - Lisboa",
    descripcion: "Actualización para alquiler de alta rotación con materiales duraderos y mantenimiento simple.",
    imagen: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&auto=format&fit=crop&q=80",
    ubicacion: "Lisboa, Portugal",
  },
];

function initProjectCarousel() {
  const track = document.querySelector("[data-project-track]");
  const prevButton = document.querySelector("[data-project-prev]");
  const nextButton = document.querySelector("[data-project-next]");

  if (!track) return;

  track.innerHTML = PROYECTOS.map(
    (proyecto) => `
      <article class="project-card reveal" tabindex="0">
        <img src="${proyecto.imagen}" alt="${proyecto.titulo}" loading="lazy" width="1200" height="900" />
        <div class="project-card__content">
          <span class="project-card__location">${proyecto.ubicacion}</span>
          <h3>${proyecto.titulo}</h3>
          <p>${proyecto.descripcion}</p>
        </div>
      </article>
    `
  ).join("");

  let isPointerDown = false;
  let startX = 0;
  let startScrollLeft = 0;

  const getStep = () => {
    const firstCard = track.querySelector(".project-card");
    if (!firstCard) return 320;

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 16;
    return firstCard.getBoundingClientRect().width + gap;
  };

  const moveByCard = (direction) => {
    track.scrollBy({ left: getStep() * direction, behavior: "smooth" });
  };

  prevButton?.addEventListener("click", () => moveByCard(-1));
  nextButton?.addEventListener("click", () => moveByCard(1));

  track.addEventListener("pointerdown", (event) => {
    isPointerDown = true;
    startX = event.clientX;
    startScrollLeft = track.scrollLeft;
    track.classList.add("is-dragging");
    track.setPointerCapture(event.pointerId);
  });

  track.addEventListener("pointermove", (event) => {
    if (!isPointerDown) return;
    const distance = event.clientX - startX;
    track.scrollLeft = startScrollLeft - distance;
  });

  const endDrag = (event) => {
    if (!isPointerDown) return;
    isPointerDown = false;
    track.classList.remove("is-dragging");

    if (track.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId);
    }
  };

  track.addEventListener("pointerup", endDrag);
  track.addEventListener("pointercancel", endDrag);
  track.addEventListener("pointerleave", endDrag);

  track.addEventListener("wheel", (event) => {
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    event.preventDefault();
    track.scrollLeft += event.deltaY;
  }, { passive: false });
}
