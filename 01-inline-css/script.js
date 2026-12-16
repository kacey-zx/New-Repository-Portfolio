document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.getElementById("menuButton");
  const nav = document.getElementById("navigation");
  const year = document.getElementById("year");
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  function updateNavigation() {
    if (window.innerWidth <= 650) {
      menuButton.style.display = "block";
      nav.style.display = "none";
      nav.style.position = "absolute";
      nav.style.top = "62px";
      nav.style.left = "0";
      nav.style.right = "0";
      nav.style.background = "#100c18";
      nav.style.padding = "20px";
      nav.style.flexDirection = "column";
      nav.style.gap = "20px";
      nav.style.borderBottom = "1px solid rgba(186,139,255,.22)";
    } else {
      menuButton.style.display = "none";
      nav.style.display = "flex";
      nav.style.position = "static";
      nav.style.padding = "0";
      nav.style.flexDirection = "row";
      nav.style.borderBottom = "none";
    }
  }

  updateNavigation();
  window.addEventListener("resize", updateNavigation);

  menuButton.addEventListener("click", () => {
    const opened = nav.style.display !== "flex";

    nav.style.display = opened ? "flex" : "none";
    menuButton.textContent = opened ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", String(opened));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 650) {
        nav.style.display = "none";
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  });

  function updateLayout() {
    const width = window.innerWidth;
    const hero = document.getElementById("home");
    const profile = document.getElementById("profileGrid");
    const skills = document.getElementById("skillGrid");
    const projects = document.getElementById("projectGrid");
    const contact = document.getElementById("contactPanel");

    if (width <= 850) {
      hero.style.gridTemplateColumns = "1fr";
      profile.style.gridTemplateColumns = "1fr";
      contact.style.gridTemplateColumns = "1fr";
    } else {
      hero.style.gridTemplateColumns = "1.1fr .9fr";
      profile.style.gridTemplateColumns = ".75fr 1.25fr";
      contact.style.gridTemplateColumns = "1fr .8fr";
    }

    if (width <= 650) {
      skills.style.gridTemplateColumns = "repeat(2,1fr)";
      projects.style.gridTemplateColumns = "1fr";
    } else if (width <= 850) {
      skills.style.gridTemplateColumns = "repeat(2,1fr)";
      projects.style.gridTemplateColumns = "repeat(2,1fr)";
    } else {
      skills.style.gridTemplateColumns = "repeat(4,1fr)";
      projects.style.gridTemplateColumns = "repeat(3,1fr)";
    }

    if (width <= 650) {
      hero.style.padding = "55px 20px 75px";

      document.querySelectorAll("section").forEach((section) => {
        section.style.paddingLeft = "20px";
        section.style.paddingRight = "20px";
      });

      document.querySelectorAll("footer").forEach((footer) => {
        footer.style.flexWrap = "wrap";
      });
    } else {
      hero.style.padding = "80px 28px 90px";

      document.querySelectorAll("section").forEach((section) => {
        section.style.paddingLeft = "28px";
        section.style.paddingRight = "28px";
      });
    }

    const heroArt = document.querySelector("#home > div:nth-child(2)");

    if (heroArt) {
      heroArt.style.height =
        width <= 650 ? "300px" : width <= 850 ? "350px" : "440px";
    }
  }

  updateLayout();
  window.addEventListener("resize", updateLayout);

  const revealItems = document.querySelectorAll("[data-reveal]");

  revealItems.forEach((item) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(22px)";
    item.style.transition = "opacity .7s ease, transform .7s ease";
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      },
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => {
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
    });
  }

  const energy = document.getElementById("energy");

  let frame = 0;

  function animateEnergy() {
    frame += 0.003;

    const x = 48 + Math.sin(frame) * 24;
    const y = 50 + Math.cos(frame * 0.7) * 22;

    energy.style.background =
      `radial-gradient(ellipse at ${x}% ${y}%, rgba(151,75,255,.30), transparent 38%),` +
      `radial-gradient(ellipse at ${100 - x}% ${100 - y}%, rgba(76,34,145,.32), transparent 42%),` +
      `linear-gradient(135deg,#090711,#151020 55%,#08070d)`;

    requestAnimationFrame(animateEnergy);
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (!reducedMotion) {
    animateEnergy();
  }

  const ring = document.getElementById("orbitRing");

  let rotation = 0;

  function rotateRing() {
    rotation += 0.15;
    ring.style.transform = `rotate(${rotation}deg)`;
    requestAnimationFrame(rotateRing);
  }

  if (!reducedMotion) {
    rotateRing();
  }

  document.querySelectorAll("[data-project]").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-7px)";
      card.style.borderColor = "#a66aff";
      card.style.boxShadow = "0 18px 40px #0006";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0)";
      card.style.borderColor = "rgba(186,139,255,.22)";
      card.style.boxShadow = "none";
    });
  });

  document.querySelectorAll("#skillGrid article").forEach((card) => {
    card.style.transition =
      "transform .25s, border-color .25s, box-shadow .25s";

    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-6px)";
      card.style.borderColor = "#a66aff";
      card.style.boxShadow = "0 12px 35px #7e3fc522";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0)";
      card.style.borderColor = "rgba(186,139,255,.22)";
      card.style.boxShadow = "none";
    });
  });

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("visitorName").value.trim();
      const email = document.getElementById("visitorEmail").value.trim();
      const message = document.getElementById("visitorMessage").value.trim();

      if (!name || !email || !message) {
        status.textContent = "Please complete all fields.";
        return;
      }

      const subject = encodeURIComponent("Portfolio message from " + name);

      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`,
      );

      status.textContent = "Opening your email app...";

      window.location.href = `mailto:cajayonkjj@students.nu-fairview.edu.ph?subject=${subject}&body=${body}`;
    });
  }
});
