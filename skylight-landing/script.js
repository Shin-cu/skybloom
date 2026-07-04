(function () {
  "use strict";

  const cloudsLayer = document.getElementById("cloudsLayer");
  const sparklesEl = document.getElementById("sparkles");
  const cursorGlow = document.getElementById("cursorGlow");
  const nav = document.querySelector(".nav");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.querySelector(".nav-links");
  const ctaForm = document.getElementById("ctaForm");
  const toast = document.getElementById("toast");

  function createClouds() {
    const configs = [
      { top: "12%", width: 140, height: 48, duration: 45, delay: 0, opacity: 0.9 },
      { top: "28%", width: 200, height: 64, duration: 60, delay: -15, opacity: 0.75 },
      { top: "55%", width: 120, height: 40, duration: 50, delay: -30, opacity: 0.85 },
      { top: "70%", width: 180, height: 56, duration: 55, delay: -8, opacity: 0.7 },
      { top: "38%", width: 100, height: 36, duration: 40, delay: -22, opacity: 0.6 },
    ];

    configs.forEach((cfg) => {
      const cloud = document.createElement("div");
      cloud.className = "cloud";
      cloud.style.top = cfg.top;
      cloud.style.width = cfg.width + "px";
      cloud.style.height = cfg.height + "px";
      cloud.style.opacity = cfg.opacity;
      cloud.style.animationDuration = cfg.duration + "s";
      cloud.style.animationDelay = cfg.delay + "s";

      cloudsLayer.appendChild(cloud);

      const style = document.createElement("style");
      style.textContent = `
        .cloud:nth-child(${cloudsLayer.children.length})::before {
          width: ${cfg.height * 1.1}px;
          height: ${cfg.height * 1.1}px;
          top: -${cfg.height * 0.55}px;
          left: ${cfg.width * 0.15}px;
        }
        .cloud:nth-child(${cloudsLayer.children.length})::after {
          width: ${cfg.height * 0.85}px;
          height: ${cfg.height * 0.85}px;
          top: -${cfg.height * 0.4}px;
          right: ${cfg.width * 0.18}px;
        }
      `;
      document.head.appendChild(style);
    });
  }

  function createSparkles() {
    for (let i = 0; i < 24; i++) {
      const sparkle = document.createElement("div");
      sparkle.className = "sparkle";
      sparkle.style.left = Math.random() * 100 + "%";
      sparkle.style.top = Math.random() * 70 + "%";
      sparkle.style.animationDelay = Math.random() * 3 + "s";
      sparkle.style.animationDuration = 2 + Math.random() * 3 + "s";
      sparklesEl.appendChild(sparkle);
    }
  }

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let glowX = mouseX;
  let glowY = mouseY;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    const parallaxX = (e.clientX / window.innerWidth - 0.5) * 20;
    const parallaxY = (e.clientY / window.innerHeight - 0.5) * 12;

    cloudsLayer.style.transform = `translate(${parallaxX}px, ${parallaxY}px)`;

    const sun = document.querySelector(".sun");
    const sunGlow = document.querySelector(".sun-glow");
    if (sun && sunGlow) {
      sun.style.transform = `translate(${parallaxX * 0.3}px, ${parallaxY * 0.3}px)`;
      sunGlow.style.transform = `translate(${parallaxX * 0.3}px, ${parallaxY * 0.3}px)`;
    }
  });

  function animateGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    cursorGlow.style.left = glowX + "px";
    cursorGlow.style.top = glowY + "px";
    requestAnimationFrame(animateGlow);
  }

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  });

  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("active");
      navLinks.classList.remove("open");
    });
  });

  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  document.querySelectorAll(".stat strong[data-count]").forEach((el) => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = target >= 1000 ? "+" : target === 98 ? "%" : "";
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          animateCount(el, target, suffix);
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
  });

  function animateCount(el, target, suffix) {
    const duration = 1800;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = (target >= 1000 ? value.toLocaleString() : value) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  const tabs = document.querySelectorAll(".feature-tab");
  const panels = document.querySelectorAll(".panel-content");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const index = tab.dataset.tab;
      tabs.forEach((t) => t.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.querySelector(`[data-panel="${index}"]`).classList.add("active");
    });
  });

  ctaForm.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("You're on the list! Check your inbox soon ☀️");
    ctaForm.reset();
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3500);
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (id === "#") return;
      e.preventDefault();
      document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    });
  });

  createClouds();
  createSparkles();
  animateGlow();

  setTimeout(() => {
    document.querySelector(".hero .reveal")?.classList.add("visible");
    document.querySelector(".hero .reveal.delay-1")?.classList.add("visible");
  }, 200);
})();
