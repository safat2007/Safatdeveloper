document.addEventListener("DOMContentLoaded", () => {
  // Staggered entrance: each element appears one after another
  document.querySelectorAll(".hero .reveal").forEach((el, i) => {
    setTimeout(() => el.classList.add("is-visible"), 150 + i * 180);
  });

  // Gentle image tilt that follows the mouse (desktop only)
  const hero = document.querySelector(".hero");
  const photo = document.getElementById("heroPhoto");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (hero && photo && !reduceMotion && window.innerWidth > 860) {
    hero.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      photo.style.transform = `translate(${x}px, ${y}px)`;
    });
    hero.addEventListener("mouseleave", () => {
      photo.style.transform = "translate(0, 0)";
    });
  }
});

// navber.js
document.addEventListener("DOMContentLoaded", () => {
  // Staggered entrance: each element appears one after another
  document.querySelectorAll(".hero .reveal").forEach((el, i) => {
    setTimeout(() => el.classList.add("is-visible"), 150 + i * 180);
  });

  // Gentle image tilt that follows the mouse (desktop only)
  const hero = document.querySelector(".hero");
  const photo = document.getElementById("heroPhoto");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (hero && photo && !reduceMotion && window.innerWidth > 860) {
    hero.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      photo.style.transform = `translate(${x}px, ${y}px)`;
    });
    hero.addEventListener("mouseleave", () => {
      photo.style.transform = "translate(0, 0)";
    });
  }
});

// ---------- Navigation bar ----------
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  const links = document.querySelectorAll(".nav__link");
  if (!nav) return;

  // Glass background once the page is scrolled
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu open / close
  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Highlight the link of the section currently on screen
  const sections = [...links]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) =>
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id)
      );
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach((section) => observer.observe(section));
});

// about.js
document.addEventListener("DOMContentLoaded", () => {
  // Staggered entrance: each element appears one after another
  document.querySelectorAll(".hero .reveal").forEach((el, i) => {
    setTimeout(() => el.classList.add("is-visible"), 150 + i * 180);
  });

  // Gentle image tilt that follows the mouse (desktop only)
  const hero = document.querySelector(".hero");
  const photo = document.getElementById("heroPhoto");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (hero && photo && !reduceMotion && window.innerWidth > 860) {
    hero.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      photo.style.transform = `translate(${x}px, ${y}px)`;
    });
    hero.addEventListener("mouseleave", () => {
      photo.style.transform = "translate(0, 0)";
    });
  }
});

// ---------- Navigation bar ----------
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  const links = document.querySelectorAll(".nav__link");
  if (!nav) return;

  // Glass background once the page is scrolled
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu open / close
  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Highlight the link of the section currently on screen
  const sections = [...links]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) =>
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id)
      );
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach((section) => observer.observe(section));
});

// ---------- Reveal on scroll (About and later sections) ----------
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".scroll-reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      // small stagger for items inside the same section
      const siblings = [...entry.target.parentElement.querySelectorAll(".scroll-reveal")];
      const delay = Math.max(siblings.indexOf(entry.target), 0) * 120;
      setTimeout(() => entry.target.classList.add("is-visible"), delay);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  items.forEach((el) => revealObserver.observe(el));
});

// services.js
document.addEventListener("DOMContentLoaded", () => {
  // Staggered entrance: each element appears one after another
  document.querySelectorAll(".hero .reveal").forEach((el, i) => {
    setTimeout(() => el.classList.add("is-visible"), 150 + i * 180);
  });

  // Gentle image tilt that follows the mouse (desktop only)
  const hero = document.querySelector(".hero");
  const photo = document.getElementById("heroPhoto");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (hero && photo && !reduceMotion && window.innerWidth > 860) {
    hero.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      photo.style.transform = `translate(${x}px, ${y}px)`;
    });
    hero.addEventListener("mouseleave", () => {
      photo.style.transform = "translate(0, 0)";
    });
  }
});

// ---------- Navigation bar ----------
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  const links = document.querySelectorAll(".nav__link");
  if (!nav) return;

  // Glass background once the page is scrolled
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu open / close
  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Highlight the link of the section currently on screen
  const sections = [...links]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) =>
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id)
      );
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach((section) => observer.observe(section));
});

// ---------- Reveal on scroll (About and later sections) ----------
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".scroll-reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      // small stagger for items inside the same section
      const siblings = [...entry.target.parentElement.querySelectorAll(".scroll-reveal")];
      const delay = Math.max(siblings.indexOf(entry.target), 0) * 120;
      setTimeout(() => entry.target.classList.add("is-visible"), delay);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  items.forEach((el) => revealObserver.observe(el));
});

// ---------- Services: glow follows the mouse ----------
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".service").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--y", `${e.clientY - rect.top}px`);
    });
  });
});

// project.js
document.addEventListener("DOMContentLoaded", () => {
  // Staggered entrance: each element appears one after another
  document.querySelectorAll(".hero .reveal").forEach((el, i) => {
    setTimeout(() => el.classList.add("is-visible"), 150 + i * 180);
  });

  // Gentle image tilt that follows the mouse (desktop only)
  const hero = document.querySelector(".hero");
  const photo = document.getElementById("heroPhoto");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (hero && photo && !reduceMotion && window.innerWidth > 860) {
    hero.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      photo.style.transform = `translate(${x}px, ${y}px)`;
    });
    hero.addEventListener("mouseleave", () => {
      photo.style.transform = "translate(0, 0)";
    });
  }
});

// ---------- Navigation bar ----------
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  const links = document.querySelectorAll(".nav__link");
  if (!nav) return;

  // Glass background once the page is scrolled
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu open / close
  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Highlight the link of the section currently on screen
  const sections = [...links]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) =>
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id)
      );
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach((section) => observer.observe(section));
});

// ---------- Reveal on scroll (About and later sections) ----------
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".scroll-reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      // small stagger for items inside the same section
      const siblings = [...entry.target.parentElement.querySelectorAll(".scroll-reveal")];
      const delay = Math.max(siblings.indexOf(entry.target), 0) * 120;
      setTimeout(() => entry.target.classList.add("is-visible"), delay);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  items.forEach((el) => revealObserver.observe(el));
});

// ---------- Services: glow follows the mouse ----------
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".service").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--y", `${e.clientY - rect.top}px`);
    });
  });
});

// ---------- Projects: filter buttons ----------
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".filter");
  const projects = document.querySelectorAll(".project");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      buttons.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", b === btn);
      });

      projects.forEach((project) => {
        const show = filter === "all" || project.dataset.category === filter;
        // filtered view uses a normal grid, so the wide featured card shrinks
        project.classList.toggle("project--featured", filter === "all" && project === projects[0]);

        clearTimeout(project._hideTimer);
        if (show) {
          project.classList.remove("is-hidden");
          project.classList.add("is-visible");
          requestAnimationFrame(() => project.classList.remove("is-hiding"));
        } else {
          project.classList.add("is-hiding");
          project._hideTimer = setTimeout(() => project.classList.add("is-hidden"), 300);
        }
      });
    });
  });
});

// contact.js
document.addEventListener("DOMContentLoaded", () => {
  // Staggered entrance: each element appears one after another
  document.querySelectorAll(".hero .reveal").forEach((el, i) => {
    setTimeout(() => el.classList.add("is-visible"), 150 + i * 180);
  });

  // Gentle image tilt that follows the mouse (desktop only)
  const hero = document.querySelector(".hero");
  const photo = document.getElementById("heroPhoto");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (hero && photo && !reduceMotion && window.innerWidth > 860) {
    hero.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      photo.style.transform = `translate(${x}px, ${y}px)`;
    });
    hero.addEventListener("mouseleave", () => {
      photo.style.transform = "translate(0, 0)";
    });
  }
});

// ---------- Navigation bar ----------
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  const links = document.querySelectorAll(".nav__link");
  if (!nav) return;

  // Glass background once the page is scrolled
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu open / close
  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Highlight the link of the section currently on screen
  const sections = [...links]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) =>
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id)
      );
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach((section) => observer.observe(section));
});

// ---------- Reveal on scroll (About and later sections) ----------
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".scroll-reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      // small stagger for items inside the same section
      const siblings = [...entry.target.parentElement.querySelectorAll(".scroll-reveal")];
      const delay = Math.max(siblings.indexOf(entry.target), 0) * 120;
      setTimeout(() => entry.target.classList.add("is-visible"), delay);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  items.forEach((el) => revealObserver.observe(el));
});

// ---------- Services: glow follows the mouse ----------
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".service").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--y", `${e.clientY - rect.top}px`);
    });
  });
});

// ---------- Projects: filter buttons ----------
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".filter");
  const projects = document.querySelectorAll(".project");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      buttons.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", b === btn);
      });

      projects.forEach((project) => {
        const show = filter === "all" || project.dataset.category === filter;
        // filtered view uses a normal grid, so the wide featured card shrinks
        project.classList.toggle("project--featured", filter === "all" && project === projects[0]);

        clearTimeout(project._hideTimer);
        if (show) {
          project.classList.remove("is-hidden");
          project.classList.add("is-visible");
          requestAnimationFrame(() => project.classList.remove("is-hiding"));
        } else {
          project.classList.add("is-hiding");
          project._hideTimer = setTimeout(() => project.classList.add("is-hidden"), 300);
        }
      });
    });
  });
});

// ---------- Contact form: validation and sending ----------
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const status = document.getElementById("formStatus");
  const button = form.querySelector(".contact__btn");

  const messages = {
    name: "Enter your name.",
    email: "Enter a valid email address, like name@example.com.",
    service: "Choose the service you need.",
    message: "Tell me a little about your project (at least 20 characters).",
  };

  const validate = (input) => {
    let valid = input.value.trim() !== "";
    if (input.type === "email") valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
    if (input.name === "message") valid = input.value.trim().length >= 20;

    const field = input.closest(".field");
    field.classList.toggle("has-error", !valid);
    field.querySelector(".field__error").textContent = valid ? "" : messages[input.name];
    input.setAttribute("aria-invalid", !valid);
    return valid;
  };

  const inputs = form.querySelectorAll("input, select, textarea");
  inputs.forEach((input) => {
    input.addEventListener("blur", () => validate(input));
    input.addEventListener("input", () => {
      if (input.closest(".field").classList.contains("has-error")) validate(input);
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "contact__status";
    status.textContent = "";

    const results = [...inputs].map(validate);
    if (results.includes(false)) {
      form.querySelector("[aria-invalid='true']").focus();
      return;
    }

    button.disabled = true;
    button.textContent = "Sending…";

    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      form.reset();
      status.classList.add("is-success");
      status.textContent = "Message sent. I'll get back to you within 24 hours.";
    } catch {
      status.classList.add("is-error");
      status.textContent = "Message not sent. Check your connection and try again, or email hello@sajib.dev.";
    } finally {
      button.disabled = false;
      button.textContent = "Send message";
    }
  });
});

// gallery.js
document.addEventListener("DOMContentLoaded", () => {
  // Staggered entrance: each element appears one after another
  document.querySelectorAll(".hero .reveal").forEach((el, i) => {
    setTimeout(() => el.classList.add("is-visible"), 150 + i * 180);
  });

  // Gentle image tilt that follows the mouse (desktop only)
  const hero = document.querySelector(".hero");
  const photo = document.getElementById("heroPhoto");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (hero && photo && !reduceMotion && window.innerWidth > 860) {
    hero.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      photo.style.transform = `translate(${x}px, ${y}px)`;
    });
    hero.addEventListener("mouseleave", () => {
      photo.style.transform = "translate(0, 0)";
    });
  }
});

// ---------- Navigation bar ----------
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  const links = document.querySelectorAll(".nav__link");
  if (!nav) return;

  // Glass background once the page is scrolled
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu open / close
  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Highlight the link of the section currently on screen
  const sections = [...links]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) =>
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id)
      );
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach((section) => observer.observe(section));
});

// ---------- Reveal on scroll (About and later sections) ----------
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".scroll-reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      // small stagger for items inside the same section
      const siblings = [...entry.target.parentElement.querySelectorAll(".scroll-reveal")];
      const delay = Math.max(siblings.indexOf(entry.target), 0) * 120;
      setTimeout(() => entry.target.classList.add("is-visible"), delay);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  items.forEach((el) => revealObserver.observe(el));
});

// ---------- Services: glow follows the mouse ----------
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".service").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--y", `${e.clientY - rect.top}px`);
    });
  });
});

// ---------- Projects: filter buttons ----------
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".filter");
  const projects = document.querySelectorAll(".project");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      buttons.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", b === btn);
      });

      projects.forEach((project) => {
        const show = filter === "all" || project.dataset.category === filter;
        // filtered view uses a normal grid, so the wide featured card shrinks
        project.classList.toggle("project--featured", filter === "all" && project === projects[0]);

        clearTimeout(project._hideTimer);
        if (show) {
          project.classList.remove("is-hidden");
          project.classList.add("is-visible");
          requestAnimationFrame(() => project.classList.remove("is-hiding"));
        } else {
          project.classList.add("is-hiding");
          project._hideTimer = setTimeout(() => project.classList.add("is-hidden"), 300);
        }
      });
    });
  });
});

// ---------- Contact form: validation and sending ----------
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const status = document.getElementById("formStatus");
  const button = form.querySelector(".contact__btn");

  const messages = {
    name: "Enter your name.",
    email: "Enter a valid email address, like name@example.com.",
    service: "Choose the service you need.",
    message: "Tell me a little about your project (at least 20 characters).",
  };

  const validate = (input) => {
    let valid = input.value.trim() !== "";
    if (input.type === "email") valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
    if (input.name === "message") valid = input.value.trim().length >= 20;

    const field = input.closest(".field");
    field.classList.toggle("has-error", !valid);
    field.querySelector(".field__error").textContent = valid ? "" : messages[input.name];
    input.setAttribute("aria-invalid", !valid);
    return valid;
  };

  const inputs = form.querySelectorAll("input, select, textarea");
  inputs.forEach((input) => {
    input.addEventListener("blur", () => validate(input));
    input.addEventListener("input", () => {
      if (input.closest(".field").classList.contains("has-error")) validate(input);
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "contact__status";
    status.textContent = "";

    const results = [...inputs].map(validate);
    if (results.includes(false)) {
      form.querySelector("[aria-invalid='true']").focus();
      return;
    }

    button.disabled = true;
    button.textContent = "Sending…";

    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      form.reset();
      status.classList.add("is-success");
      status.textContent = "Message sent. I'll get back to you within 24 hours.";
    } catch {
      status.classList.add("is-error");
      status.textContent = "Message not sent. Check your connection and try again, or email hello@sajib.dev.";
    } finally {
      button.disabled = false;
      button.textContent = "Send message";
    }
  });
});

// ---------- Gallery lightbox ----------
document.addEventListener("DOMContentLoaded", () => {
  const items = [...document.querySelectorAll(".gallery__item")];
  const box = document.getElementById("lightbox");
  if (!items.length || !box) return;

  const img = document.getElementById("lbImage");
  const caption = document.getElementById("lbCaption");
  let current = 0;
  let opener = null;

  const show = (index) => {
    current = (index + items.length) % items.length;
    const source = items[current].querySelector("img");
    img.src = source.src;
    img.alt = source.alt;
    caption.textContent = `${items[current].dataset.caption}  (${current + 1} / ${items.length})`;
  };

  items.forEach((item, i) =>
    item.addEventListener("click", () => {
      opener = item;
      show(i);
      box.showModal();
      document.body.style.overflow = "hidden";
    })
  );

  document.getElementById("lbPrev").addEventListener("click", () => show(current - 1));
  document.getElementById("lbNext").addEventListener("click", () => show(current + 1));
  document.getElementById("lbClose").addEventListener("click", () => box.close());

  // click on the dark background closes it
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });

  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  // swipe on phones
  let startX = 0;
  box.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 50) show(current + (diff < 0 ? 1 : -1));
  });

  box.addEventListener("close", () => {
    document.body.style.overflow = "";
    if (opener) opener.focus();
  });
});