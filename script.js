const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
      siteNav.classList.remove("is-open");
    }
  });
}

const autoReveal = [
  [".section-heading > div, .faq-heading", "reveal-left"],
  [".section-heading > p", "reveal-right"],
  [".service-card, .step, .faq-chat, .game-card, .game-heading, .ebook-card, .ebooks-heading", "reveal-up"],
  [".contact-card, .site-footer", "reveal-zoom"],
];
autoReveal.forEach(([selector, effect]) => {
  document.querySelectorAll(selector).forEach((el, index) => {
    el.classList.add("reveal", effect);
    if (effect === "reveal-up") el.style.setProperty("--delay", `${(index % 3) * 0.15}s`);
  });
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const year = document.querySelector("#current-year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const U = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;
const galleries = [
  [
    { src: U("photo-1606811971618-4486d14f3f99"), alt: "Atención odontológica en un consultorio" },
    { src: "image/hero-nino-brackets.jpg", alt: "Niño sonriendo con brackets" },
    { src: U("photo-1606811841689-23dfddce3e95"), alt: "Consultorio preparado para una atención dental" },
  ],
  [
    { src: U("photo-1609840114035-3c981b782dfe"), alt: "Profesional realizando una revisión dental" },
    { src: "image/hero-nino-brackets.jpg", alt: "Niño sonriendo con brackets" },
    { src: U("photo-1606811971618-4486d14f3f99"), alt: "Atención odontológica en un consultorio" },
  ],
  [
    { src: U("photo-1606811841689-23dfddce3e95"), alt: "Consultorio preparado para una atención dental" },
    { src: U("photo-1609840114035-3c981b782dfe"), alt: "Profesional realizando una revisión dental" },
    { src: "image/hero-nino-brackets.jpg", alt: "Niño sonriendo con brackets" },
  ],
];

const lightbox = document.querySelector("#lightbox");
if (lightbox) {
  const stageImg = lightbox.querySelector(".lightbox-img");
  const count = lightbox.querySelector(".lightbox-count");
  const thumbs = lightbox.querySelector(".lightbox-thumbs");
  let items = [];
  let current = 0;
  let opener = null;

  const show = (index) => {
    current = (index + items.length) % items.length;
    stageImg.classList.remove("is-in");
    stageImg.src = items[current].src;
    stageImg.alt = items[current].alt;
    count.textContent = `${current + 1} / ${items.length}`;
    thumbs.querySelectorAll("button").forEach((b, i) => b.classList.toggle("is-active", i === current));
    requestAnimationFrame(() => stageImg.classList.add("is-in"));
  };

  const open = (trigger) => {
    items = galleries[Number(trigger.dataset.gallery)] || [];
    if (!items.length) return;
    opener = trigger;
    thumbs.innerHTML = "";
    items.forEach((item, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", `Ver imagen ${i + 1}`);
      b.innerHTML = `<img src="${item.src}" alt="" />`;
      b.addEventListener("click", () => show(i));
      thumbs.appendChild(b);
    });
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    show(0);
    lightbox.querySelector(".lightbox-close").focus();
  };

  const close = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (opener) opener.focus();
  };

  document.querySelectorAll("[data-gallery]").forEach((el) => {
    el.addEventListener("click", () => open(el));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open(el);
      }
    });
  });

  lightbox.querySelector(".lightbox-close").addEventListener("click", close);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => show(current - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => show(current + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
}
// Preguntas frecuentes
const faqTabs = [...document.querySelectorAll(".faq-q")];
faqTabs.forEach((tab, i) => {
  tab.addEventListener("click", () => {
    faqTabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
  });
  tab.addEventListener("keydown", (e) => {
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = faqTabs[(i + step + faqTabs.length) % faqTabs.length];
    next.focus();
    next.click();
  });
});

// Botón flotante de WhatsApp: se sacude al hacer scroll
const waFloat = document.querySelector(".wa-float");
if (waFloat) {
  let scrollTimer;
  window.addEventListener(
    "scroll",
    () => {
      waFloat.classList.add("is-moving");
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => waFloat.classList.remove("is-moving"), 400);
    },
    { passive: true }
  );
}

// Juego de cepillado
const canvas = document.querySelector("#game-canvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const bar = document.querySelector("#game-bar");
  const countEl = document.querySelector("#game-count");
  const winEl = document.querySelector("#game-win");
  const TW = 100, GAP = 8, X0 = (W - (6 * TW + 5 * GAP)) / 2;
  const teeth = [];
  for (let i = 0; i < 6; i++) {
    teeth.push({ x: X0 + i * (TW + GAP), y: 92, w: TW, h: 135, up: true });
    teeth.push({ x: X0 + i * (TW + GAP), y: 273, w: TW, h: 135, up: false });
  }
  let stains = [];
  let particles = [];
  let brush = { x: W / 2, y: H / 2, angle: -0.5, active: false };
  let last = null;
  let done = false;
  let running = false;
  let t = 0;

  const reset = () => {
    const picks = [...teeth].sort(() => Math.random() - 0.5).slice(0, 7);
    stains = picks.map((tooth) => ({
      x: tooth.x + tooth.w / 2 + (Math.random() - 0.5) * 24,
      y: tooth.y + tooth.h / 2 + (Math.random() - 0.5) * 30,
      r: 26 + Math.random() * 8,
      hp: 1,
      seed: Math.random() * 6,
    }));
    particles = [];
    done = false;
    winEl.hidden = true;
    update();
  };

  const update = () => {
    const cleaned = stains.filter((s) => s.hp <= 0).length;
    bar.style.width = `${(stains.reduce((a, s) => a + (1 - Math.max(s.hp, 0)), 0) / stains.length) * 100}%`;
    countEl.textContent = `Manchas limpias: ${cleaned} / ${stains.length}`;
    if (cleaned === stains.length && !done) {
      done = true;
      for (let i = 0; i < 40; i++) spawn(W / 2 + (Math.random() - 0.5) * 500, H / 2 + (Math.random() - 0.5) * 250, "star");
      setTimeout(() => (winEl.hidden = false), 900);
    }
  };

  const spawn = (x, y, kind) => {
    particles.push({
      x, y, kind,
      vx: (Math.random() - 0.5) * 3,
      vy: -Math.random() * 2.5 - 0.5,
      life: 1,
      size: kind === "star" ? 10 + Math.random() * 12 : 5 + Math.random() * 9,
    });
  };

  const pointerPos = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
  };

  const brushTo = (p) => {
    brush.active = true;
    const dx = last ? p.x - last.x : 0;
    const dy = last ? p.y - last.y : 0;
    const dist = Math.hypot(dx, dy);
    brush.x = p.x;
    brush.y = p.y;
    if (dist > 2) brush.angle = -0.5 + Math.max(-0.4, Math.min(0.4, dx / 40));
    last = p;
    if (dist < 1) return;
    stains.forEach((s) => {
      if (s.hp > 0 && Math.hypot(p.x - s.x, p.y - s.y) < s.r + 22) {
        s.hp -= Math.min(dist, 40) / 260;
        if (Math.random() < 0.6) spawn(p.x, p.y, "bubble");
        if (s.hp <= 0) {
          for (let i = 0; i < 10; i++) spawn(s.x, s.y, "star");
          update();
        }
      }
    });
    update();
  };

  canvas.addEventListener("pointermove", (e) => brushTo(pointerPos(e)));
  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    last = pointerPos(e);
    brush.x = last.x;
    brush.y = last.y;
    brush.active = true;
  });
  canvas.addEventListener("pointerleave", () => (last = null));
  canvas.addEventListener("pointerup", () => (last = null));
  document.querySelector("#game-restart").addEventListener("click", reset);

  const toothPath = (tooth) => {
    const { x, y, w, h, up } = tooth;
    const r = 34;
    ctx.beginPath();
    if (up) {
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    } else {
      ctx.moveTo(x, y + h);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x + w, y + r);
      ctx.quadraticCurveTo(x + w, y, x + w - r, y);
      ctx.lineTo(x + r, y);
      ctx.quadraticCurveTo(x, y, x, y + r);
    }
    ctx.closePath();
  };

  const draw = () => {
    t += 0.03;
    ctx.clearRect(0, 0, W, H);
    // Boca
    ctx.fillStyle = "#f08a8a";
    ctx.beginPath();
    ctx.roundRect(30, 30, W - 60, H - 60, 120);
    ctx.fill();
    ctx.fillStyle = "#9c3550";
    ctx.beginPath();
    ctx.roundRect(60, 58, W - 120, H - 116, 100);
    ctx.fill();
    // Lengua
    ctx.fillStyle = "#e8647c";
    ctx.beginPath();
    ctx.ellipse(W / 2, H - 80, 150, 55, 0, Math.PI, 0);
    ctx.fill();
    // Dientes
    teeth.forEach((tooth) => {
      toothPath(tooth);
      ctx.fillStyle = "#fffdfb";
      ctx.fill();
      ctx.strokeStyle = "#e8d9d2";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = "rgba(180,220,255,0.35)";
      ctx.beginPath();
      ctx.roundRect(tooth.x + 14, tooth.y + (tooth.up ? 14 : 60), 12, 44, 6);
      ctx.fill();
    });
    // Manchas
    stains.forEach((s) => {
      if (s.hp <= 0) return;
      const wob = Math.sin(t * 2 + s.seed) * 2;
      ctx.globalAlpha = 0.35 + s.hp * 0.65;
      ctx.fillStyle = "#a9792f";
      ctx.beginPath();
      for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.3) {
        const rr = s.r * s.hp * 0.4 + s.r * 0.6 + Math.sin(a * 3 + s.seed) * 4 + wob;
        const px = s.x + Math.cos(a) * rr;
        const py = s.y + Math.sin(a) * rr;
        a === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(s.x - 9, s.y - 4, 6, 0, 7);
      ctx.arc(s.x + 9, s.y - 4, 6, 0, 7);
      ctx.fill();
      ctx.fillStyle = "#3b2a10";
      ctx.beginPath();
      ctx.arc(s.x - 9, s.y - 3, 3, 0, 7);
      ctx.arc(s.x + 9, s.y - 3, 3, 0, 7);
      ctx.fill();
      ctx.strokeStyle = "#3b2a10";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(s.x - 9, s.y + 10);
      ctx.quadraticCurveTo(s.x, s.y + 4, s.x + 9, s.y + 10);
      ctx.stroke();
      ctx.globalAlpha = 1;
    });
    // Partículas
    particles = particles.filter((p) => p.life > 0);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.025;
      ctx.globalAlpha = Math.max(p.life, 0);
      if (p.kind === "bubble") {
        ctx.strokeStyle = "#7fc4ff";
        ctx.fillStyle = "rgba(255,255,255,0.7)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, 7);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = "#ffd96a";
        ctx.font = `${p.size * 2}px sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText("✦", p.x, p.y);
      }
      ctx.globalAlpha = 1;
    });
    // Cepillo
    const bob = brush.active ? 0 : Math.sin(t * 2) * 10;
    ctx.save();
    ctx.translate(brush.x + bob, brush.y);
    ctx.rotate(brush.angle);
    ctx.fillStyle = "#4aa8e8";
    ctx.beginPath();
    ctx.roundRect(-10, 0, 20, 170, 10);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.roundRect(-18, -46, 36, 54, 8);
    ctx.fill();
    ctx.strokeStyle = "#f5a98f";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    for (let i = -12; i <= 12; i += 8) {
      ctx.beginPath();
      ctx.moveTo(i, -42);
      ctx.lineTo(i, -26);
      ctx.stroke();
    }
    ctx.restore();
    if (!brush.active) {
      ctx.fillStyle = "#fff";
      ctx.font = "600 26px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("¡Tocá y frotá las manchas!", W / 2, 44);
    }
    if (running) requestAnimationFrame(draw);
  };

  reset();
  draw();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      const visible = entries[0].isIntersecting;
      if (visible && !running) {
        running = true;
        draw();
      } else if (!visible) {
        running = false;
      }
    }).observe(canvas);
  }
}