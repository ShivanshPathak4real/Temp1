/* ==========================================================================
   Shivansh Pathak — Portfolio Data, Custom Cursor & GSAP Interactions
   ========================================================================== */

/**
 * Editable Project Catalog
 * Update titles, descriptions, tags, or repository URLs here anytime.
 */
const PROJECTS = [
  {
    index: "PROJECT 01",
    title: "CampusBazaar AI",
    description:
      "A smart campus marketplace concept designed to help university peers buy, sell, and discover everyday essentials with intelligent search and relevance assistance.",
    tech: ["Python", "AI / ML", "Web UI", "Search & Ranking"],
    githubUrl: "https://github.com/ShivanshPathak4real"
  },
  {
    index: "PROJECT 02",
    title: "CrowdSolve",
    description:
      "A collaborative problem-solving platform enabling communities and student teams to surface real challenges, propose structured solutions, and iterate collectively.",
    tech: ["JavaScript", "HTML5", "CSS3", "Collaborative UX"],
    githubUrl: "https://github.com/ShivanshPathak4real"
  },
  {
    index: "PROJECT 03",
    title: "Grid Storm",
    description:
      "An interactive, high-energy grid-based web project focused on responsive state dynamics, crisp visual feedback, and smooth front-end execution.",
    tech: ["HTML5", "CSS3", "JavaScript", "Interactive Logic"],
    githubUrl: "https://github.com/ShivanshPathak4real"
  },
  {
    index: "PROJECT 04",
    title: "Iris AI Classifier",
    description:
      "A clean machine learning classification workflow that processes botanical measurements to predict Iris species with clear evaluation and structured outputs.",
    tech: ["Python", "Scikit-learn", "Pandas", "Classification"],
    githubUrl: "https://github.com/ShivanshPathak4real"
  }
];

/**
 * Editable Technical Skills Matrix
 * Organize languages, web stack, databases, tools, and AI/ML capabilities.
 */
const SKILL_CATEGORIES = [
  {
    title: "Programming Languages",
    items: ["Python", "JavaScript (ES6+)", "C / C++", "SQL", "HTML5", "CSS3"]
  },
  {
    title: "Frontend & Backend",
    items: ["Responsive Web Design", "DOM & State Architecture", "REST APIs", "Node.js Basics", "UI / UX Prototyping"]
  },
  {
    title: "AI, Machine Learning & Data",
    items: ["Classification Models", "NumPy & Pandas", "Scikit-learn", "Data Preprocessing", "Applied AI Workflows"]
  },
  {
    title: "Databases & Tools",
    items: ["Relational Databases", "Git & GitHub", "VS Code", "Linux / CLI", "GitHub Pages"]
  }
];

/**
 * Render Selected Projects into #projects-grid
 */
function renderProjects() {
  const container = document.getElementById("projects-grid");
  if (!container) return;

  container.innerHTML = PROJECTS.map(
    (project) => `
      <article class="project-card" role="listitem" data-cursor="Inspect">
        <div>
          <div class="project-top">
            <span class="project-tag-label mono">${escapeHTML(project.index)}</span>
            <a
              href="${escapeAttribute(project.githubUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="project-repo-link"
              data-cursor="GitHub"
            >
              <span>GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <h3 class="project-title">${escapeHTML(project.title)}</h3>
          <p class="project-desc">${escapeHTML(project.description)}</p>
        </div>

        <ul class="tech-list" aria-label="${escapeAttribute(project.title)} technologies">
          ${project.tech.map((item) => `<li class="tech-pill">${escapeHTML(item)}</li>`).join("")}
        </ul>
      </article>
    `
  ).join("");
}

/**
 * Render Technical Skills into #skills-grid
 */
function renderSkills() {
  const container = document.getElementById("skills-grid");
  if (!container) return;

  container.innerHTML = SKILL_CATEGORIES.map(
    (group) => `
      <div class="skill-group" data-cursor="Skillset">
        <h3 class="skill-group-title">${escapeHTML(group.title)}</h3>
        <div class="skill-tags">
          ${group.items.map((skill) => `<span class="skill-tag">${escapeHTML(skill)}</span>`).join("")}
        </div>
      </div>
    `
  ).join("");
}

/**
 * Set current year in footer
 */
function setFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * Custom Circular Cursor with Smooth Trailing Ring
 * Disabled automatically on touch / coarse-pointer devices and reduced motion.
 */
function initCustomCursor() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice =
    window.matchMedia("(pointer: coarse)").matches ||
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0;

  if (prefersReducedMotion || isTouchDevice) return;

  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  const labelEl = document.querySelector(".cursor-label");

  if (!dot || !ring) return;

  document.body.classList.add("custom-cursor-active");

  let mouseX = window.innerWidth * 0.5;
  let mouseY = window.innerHeight * 0.5;
  let ringX = mouseX;
  let ringY = mouseY;
  let rafId = null;

  const onMouseMove = (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;

    const interactiveTarget = e.target.closest("[data-cursor], a, button");
    if (interactiveTarget) {
      const labelText = interactiveTarget.getAttribute("data-cursor") || "View";
      document.body.classList.add("cursor-hover");
      if (labelEl) labelEl.textContent = labelText;
    } else {
      document.body.classList.remove("cursor-hover");
      if (labelEl) labelEl.textContent = "";
    }
  };

  const onMouseLeave = () => {
    document.body.classList.remove("custom-cursor-active");
    document.body.classList.remove("cursor-hover");
  };

  const onMouseEnter = () => {
    document.body.classList.add("custom-cursor-active");
  };

  const animateRing = () => {
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;

    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;

    rafId = window.requestAnimationFrame(animateRing);
  };

  window.addEventListener("mousemove", onMouseMove, { passive: true });
  document.addEventListener("mouseleave", onMouseLeave);
  document.addEventListener("mouseenter", onMouseEnter);
  rafId = window.requestAnimationFrame(animateRing);

  window.addEventListener("beforeunload", () => {
    if (rafId) window.cancelAnimationFrame(rafId);
  });
}

/**
 * GSAP Page Reveals & Scroll-Based Micro-Interactions
 */
function initAnimations() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || typeof window.gsap === "undefined") return;

  const gsap = window.gsap;
  if (typeof window.ScrollTrigger !== "undefined") {
    gsap.registerPlugin(window.ScrollTrigger);
  }

  // Hero entrance
  gsap.from("[data-hero-anim]", {
    y: 22,
    opacity: 0,
    duration: 0.85,
    stagger: 0.09,
    ease: "power3.out",
    clearProps: "transform"
  });

  // Section headings & bodies
  gsap.utils.toArray(".section").forEach((section) => {
    if (section.classList.contains("hero")) return;

    const targets = section.querySelectorAll(
      ".section-aside, .editorial-prose > p, .about-intro, .pillar-card, .academic-strip, .project-card, .timeline-item, .skill-group, .contact-inner > *"
    );

    if (!targets.length) return;

    gsap.from(targets, {
      y: 20,
      opacity: 0,
      duration: 0.7,
      stagger: 0.06,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: section,
        start: "top 84%",
        once: true
      }
    });
  });
}

/* Safe text helpers */
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttribute(str) {
  return escapeHTML(str).replace(/`/g, "&#96;");
}

/* Initialize */
document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  renderSkills();
  setFooterYear();
  initCustomCursor();
  initAnimations();
});