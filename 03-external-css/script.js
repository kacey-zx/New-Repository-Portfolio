document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  const year = document.querySelector("#year");
  const form = document.querySelector("#contactForm");
  const status = document.querySelector("#formStatus");

  if (year) year.textContent = new Date().getFullYear();

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const opened = nav.classList.toggle("show");
      menuButton.setAttribute("aria-expanded", String(opened));
      menuButton.textContent = opened ? "✕" : "☰";
    });
  }

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      nav?.classList.remove("show");
      menuButton?.setAttribute("aria-expanded", "false");
      if (menuButton) menuButton.textContent = "☰";
    });
  });

  // Reveal cards and sections as they enter the screen.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // The inline-CSS version animates its background using inline style updates.
  const inlineMode = document.body.dataset.cssMode === "inline";
  const energy = document.querySelector(".energy-layer");
  if (inlineMode && energy) {
    // Responsive adjustments are applied as inline style properties in this version.
    const applyInlineLayout = () => {
      const narrow = window.innerWidth <= 650;
      const medium = window.innerWidth <= 850;
      const hero = document.querySelector(".hero");
      const profile = document.querySelector(".profile-grid");
      const skills = document.querySelector(".skill-grid");
      const projects = document.querySelector(".project-grid");
      const contact = document.querySelector(".contact-panel");
      if (hero) hero.style.gridTemplateColumns = medium ? "1fr" : "1.1fr .9fr";
      if (profile)
        profile.style.gridTemplateColumns = narrow ? "1fr" : ".75fr 1.25fr";
      if (contact)
        contact.style.gridTemplateColumns = narrow ? "1fr" : "1fr .8fr";
      if (skills)
        skills.style.gridTemplateColumns = narrow
          ? "repeat(2,1fr)"
          : medium
            ? "repeat(2,1fr)"
            : "repeat(4,1fr)";
      if (projects)
        projects.style.gridTemplateColumns = narrow ? "1fr" : "repeat(3,1fr)";
    };
    applyInlineLayout();
    window.addEventListener("resize", applyInlineLayout);

    let frame = 0;
    const animateEnergy = () => {
      frame += 0.003;
      const x = 48 + Math.sin(frame) * 24;
      const y = 50 + Math.cos(frame * 0.7) * 22;
      energy.style.background =
        `radial-gradient(ellipse at ${x}% ${y}%, rgba(151,75,255,.30), transparent 38%),` +
        `radial-gradient(ellipse at ${100 - x}% ${100 - y}%, rgba(76,34,145,.32), transparent 42%),` +
        `linear-gradient(135deg,#090711,#151020 55%,#08070d)`;
      requestAnimationFrame(animateEnergy);
    };
    requestAnimationFrame(animateEnergy);
  }

  // Contact form opens the visitor's email app; no data is stored.
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.querySelector("#visitorName").value.trim();
      const email = document.querySelector("#visitorEmail").value.trim();
      const message = document.querySelector("#visitorMessage").value.trim();
      if (!name || !email || !message) {
        if (status) status.textContent = "Please complete all fields.";
        return;
      }
      const subject = encodeURIComponent("Portfolio message from " + name);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`,
      );
      if (status) status.textContent = "Opening your email app…";
      window.location.href = `mailto:cajayonkjj@students.nu-fairview.edu.ph?subject=${subject}&body=${body}`;
    });
  }

  // Small interactive glow on project cards.
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    });
  });
});
