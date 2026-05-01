function initScrollAnimations() {
  const animatedElements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    animatedElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  animatedElements.forEach((element) => observer.observe(element));
}

function initWaveBackground() {
  const canvas = document.getElementById("waveCanvas");
  const context = canvas.getContext("2d");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let animationFrame = null;
  let time = 0;

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };

  const drawWave = ({ color, amplitude, frequency, speed, offset, yPosition }) => {
    context.beginPath();
    context.moveTo(0, height);

    for (let x = 0; x <= width; x += 8) {
      const y = yPosition
        + Math.sin(x * frequency + time * speed + offset) * amplitude
        + Math.sin(x * frequency * 0.46 + time * speed * 1.4) * (amplitude * 0.42);
      context.lineTo(x, y);
    }

    context.lineTo(width, height);
    context.closePath();
    context.fillStyle = color;
    context.fill();
  };

  const drawGrid = () => {
    context.save();
    context.globalAlpha = 0.12;
    context.strokeStyle = "#42A5F5";
    context.lineWidth = 1;

    for (let x = -80; x < width + 80; x += 80) {
      context.beginPath();
      context.moveTo(x + Math.sin(time * 0.4) * 18, 0);
      context.lineTo(x - 120, height);
      context.stroke();
    }

    context.restore();
  };

  const render = () => {
    context.clearRect(0, 0, width, height);

    const gradient = context.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "rgba(30, 136, 229, 0.08)");
    gradient.addColorStop(0.45, "rgba(0, 172, 193, 0.05)");
    gradient.addColorStop(1, "rgba(11, 17, 32, 0.1)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);

    drawGrid();
    drawWave({
      color: "rgba(30, 136, 229, 0.16)",
      amplitude: 38,
      frequency: 0.006,
      speed: 0.9,
      offset: 0,
      yPosition: height * 0.63,
    });
    drawWave({
      color: "rgba(0, 172, 193, 0.12)",
      amplitude: 30,
      frequency: 0.008,
      speed: 1.25,
      offset: 1.7,
      yPosition: height * 0.72,
    });
    drawWave({
      color: "rgba(66, 165, 245, 0.08)",
      amplitude: 46,
      frequency: 0.004,
      speed: 0.7,
      offset: 2.2,
      yPosition: height * 0.82,
    });

    time += 0.012;
    animationFrame = window.requestAnimationFrame(render);
  };

  resize();
  window.addEventListener("resize", resize);

  if (prefersReducedMotion) {
    render();
    window.cancelAnimationFrame(animationFrame);
    return;
  }

  render();
}
