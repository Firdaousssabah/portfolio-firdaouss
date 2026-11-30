/* =================================
   FIRDAOUSS SABAH - PORTFOLIO JS
================================= */

const EMAIL = "Sabahfirdaouss@gmail.com";

// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {
  if (!menuToggle || !navLinks) return;

  navLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute(
    "aria-label",
    open ? "Close navigation menu" : "Open navigation menu"
  );

  const icon = menuToggle.querySelector("i");
  if (icon) {
    icon.classList.toggle("fa-bars", !open);
    icon.classList.toggle("fa-xmark", open);
  }
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    setMenu(!navLinks.classList.contains("open"));
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMenu(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) setMenu(false);
  });
}

// SCROLL REVEAL

const revealElements = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach(el => revealObserver.observe(el));
} else {
  revealElements.forEach(el => el.classList.add("show"));
}

// ACTIVE NAV LINK

const pageSections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window && pageSections.length && navItems.length) {
  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        navItems.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      });
    },
    { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
  );

  pageSections.forEach(section => sectionObserver.observe(section));
}

// CONTACT FORM (opens the visitor's email app)

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("msg").value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = "Please complete all fields before sending.";
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    formStatus.textContent =
      "Your email app will open with your message ready. Please press Send there.";

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  });
}

// CARD EFFECTS: spotlight + 3D tilt

const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (canHover && !reduceMotion) {
  const MAX_TILT = 7; // degrees

  document.querySelectorAll(".skill-card, .project-card").forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.style.transition =
        "transform .15s ease-out, border-color .3s, background .3s";
    });

    card.addEventListener("mousemove", event => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);

      const rotateY = (x / rect.width - 0.5) * 2 * MAX_TILT;
      const rotateX = (0.5 - y / rect.height) * 2 * MAX_TILT;

      card.style.transform =
        `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transition =
        "transform .5s ease, border-color .3s, background .3s";
      card.style.transform = "";
    });
  });
}

// AUTOMATIC YEAR

const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();