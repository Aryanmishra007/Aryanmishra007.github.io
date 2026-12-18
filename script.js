const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const copyEmailBtn = document.getElementById("copyEmailBtn");
const toast = document.getElementById("toast");
const cursorGlow = document.getElementById("cursorGlow");
const typedRole = document.getElementById("typedRole");
const yearEl = document.getElementById("year");

yearEl.textContent = new Date().getFullYear();

// Theme persistence
const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
applyTheme(savedTheme);

function applyTheme(theme) {
  html.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("portfolio-theme", theme);
}

themeToggle.addEventListener("click", () => {
  applyTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// Mobile navigation
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Subtle cursor spotlight
window.addEventListener("pointermove", (e) => {
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

// Dynamic typing role rotation
const roles = ["scalable web apps", "fast user interfaces", "resilient APIs", "0-to-1 products"];
let roleIdx = 0;
let charIdx = roles[0].length;
let deleting = true;

function tickRole() {
  const current = roles[roleIdx];
  if (deleting) {
    charIdx--;
    typedRole.textContent = current.slice(0, charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      setTimeout(tickRole, 320);
      return;
    }
    setTimeout(tickRole, 45);
  } else {
    charIdx++;
    typedRole.textContent = current.slice(0, charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(tickRole, 1800);
      return;
    }
    setTimeout(tickRole, 70);
  }
}
setTimeout(tickRole, 1800);

// Scroll reveal animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Project category filtering
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Case study modal data
const caseStudies = {
  cvmonsoon: {
    tag: "Featured Live Project",
    title: "CV Monsoon — ATS-Friendly Resume Builder",
    summary: "A streamlined resume builder designed to help job seekers create clean, ATS-compatible CVs without formatting headaches.",
    challenge: "Many visually flashy resume templates break Applicant Tracking System (ATS) parsers, causing qualified candidates to get filtered out.",
    solution: "Built a structured, distraction-free editor with ATS-safe typography, predictable section hierarchy, and instant live preview.",
    impact: "Deployed live on Netlify (cv-monsoon.netlify.app) for fast, friction-free resume creation."
  },
  nexusverse: {
    tag: "Full-Stack / Static Architecture",
    title: "NexusVerse Cinema",
    summary: "An interactive MCU movie & series tracker built with React, Next.js (Static Export), and TypeScript.",
    challenge: "Storyline chronological order and theatrical release order differ, while users also needed offline-capable progress tracking without a login wall.",
    solution: "Generated 265+ static movie, character, guide, and quiz pages from a single typed data model (core.ts), paired with Zod-validated localStorage multi-tab sync, a custom daily-minute watch planner, and CSV/JSON/PNG exports.",
    impact: "Zero-backend static performance on Netlify (nexusverse-cinema.netlify.app) with instant search and persistent user progress."
  },
  facerec: {
    tag: "AI & Computer Vision",
    title: "AI-Based Real-Time Face Recognition System",
    summary: "Real-time face detection and identity matching pipeline built with Python, TensorFlow, OpenCV, NumPy, YOLO, and SSD.",
    challenge: "Live video streams suffer from frame-rate drops and false positives under varying lighting and angles.",
    solution: "Combined YOLO and SSD detection models with image normalization, augmentation, and NumPy embedding matching across 100+ stored profiles.",
    impact: "Achieved 85%+ recognition accuracy while reducing detection latency by 40% and false positives by 30%."
  },
  cpuvis: {
    tag: "Systems & Algorithms",
    title: "CPU Scheduling Visualizer",
    summary: "Interactive Operating Systems scheduling simulator and performance analyzer built with Python and Streamlit.",
    challenge: "Comparing CPU scheduling behavior (waiting time, turnaround time, context switches) on paper is slow and error-prone.",
    solution: "Built a live Gantt chart visualizer and metric comparison engine for FCFS, SJF, Priority, and Round Robin algorithms.",
    impact: "Makes algorithm trade-offs immediately visual for Operating Systems study and technical interviews."
  }
};

const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

document.querySelectorAll(".open-modal").forEach((btn) => {
  btn.addEventListener("click", () => {
    const data = caseStudies[btn.dataset.project];
    if (!data) return;
    document.getElementById("modalTag").textContent = data.tag;
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalSummary").textContent = data.summary;
    document.getElementById("modalChallenge").textContent = data.challenge;
    document.getElementById("modalSolution").textContent = data.solution;
    document.getElementById("modalImpact").textContent = data.impact;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

// Copy email with toast
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

copyEmailBtn.addEventListener("click", async () => {
  const email = copyEmailBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast(`Copied ${email} to clipboard`);
  } catch {
    showToast(`Email: ${email}`);
  }
});

// Contact form feedback
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = "Please fill in all fields before sending.";
    return;
  }

  formStatus.textContent = `Thanks, ${name}! Message validated — connect Formspree or your backend endpoint to receive submissions.`;
  contactForm.reset();
});

// Subtle 3D tilt on project cards and hero snapshot
document.querySelectorAll(".tilt-card, .hero-card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(950px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});
