if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

if (window.location.hash) {
  history.replaceState(
    null,
    "",
    `${window.location.pathname}${window.location.search}`
  );
}

window.scrollTo({ top: 0, left: 0, behavior: "auto" });

window.addEventListener("load", () => {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  if (window.location.hash) {
    history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}`
    );
  }
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}, { once: true });

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const projectDialog = document.querySelector(".project-dialog");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

const projects = {
  ganga: {
    title: "Ganga AI Mascot",
    status: "Live demo available",
    overview: "An AI-powered interactive digital mascot designed to promote Namami Gange awareness through a multilingual conversational interface.",
    notes: "The project connects people with Ganga-related knowledge through a conversational mascot experience. The resume describes a layered design with a curated knowledge base, RAG retrieval, response policies, avatar interface and an integration layer, with evaluation focused on factual grounding and response quality.",
    features: [
      "Multilingual conversational interface",
      "Ganga-focused knowledge exploration with RAG",
      "Interactive 3D Chacha Chaudhary mascot"
    ],
    technologies: ["Python", "FastAPI", "Retrieval-Augmented Generation", "Semantic Embeddings", "Vector Search", "SQLite", "NumPy", "JavaScript", "Three.js"],
    github: "https://github.com/CATOU101/Ganga-AI-Mascot",
    demo: "https://ganga-ai-mascot-nk9a.onrender.com"
  },
  pet: {
    title: "Family Pet Expense Tracker",
    status: "Source available",
    overview: "A web application for managing and tracking pet-related expenses and maintaining organised financial records.",
    notes: "A family expense tracker for keeping household and pet spending organised. The resume describes Firebase Authentication, Firestore real-time sync and Recharts-based reporting; no public demo URL was supplied in the project brief.",
    features: ["Expense and budget management", "Real-time alerts", "Interactive expense reports", "Multi-user Firebase Authentication and Firestore sync"],
    technologies: ["React", "TypeScript", "Vite", "Firebase", "Firestore", "Recharts"],
    github: "https://github.com/CATOU101/family-pet-expense-tracker"
  },
  civic: {
    title: "CivicSync",
    status: "Demo URL currently unavailable",
    overview: "A community portal for NGOs and local committees to publish initiatives and share activity updates with residents and the public.",
    notes: "The resume describes a MongoDB-backed data model and a Node.js REST API for community records. GitHub Copilot was used to assist with backend scaffolding and boilerplate.",
    features: ["Publish community initiatives", "Track activities for residents and the public", "Node.js REST API backed by MongoDB"],
    technologies: ["Node.js", "Express.js", "MongoDB", "JavaScript", "HTML", "CSS"],
    github: "https://github.com/CATOU101/smart-community-dashboard"
  },
  flight: {
    title: "Flight Booking System",
    status: "Source available",
    overview: "A Java web reservation system with an admin panel for flight management and user workflows for searching, booking and cancelling flights.",
    notes: "The resume describes JSP and AJAX for responsive UI updates, with JDBC and MySQL for database-backed application logic.",
    features: ["Admin flight management", "Search, book and cancel flight reservations", "JSP and AJAX user interface"],
    technologies: ["Java", "JSP", "Servlets", "JDBC", "MySQL", "Maven", "Apache Tomcat"],
    github: "https://github.com/CATOU101/Flight-Booking-App"
  },
  hedge: {
    title: "AutoHedge AI",
    status: "Deployed · in progress",
    overview: "An AI-assisted trading-agent project combining a Python backend, React frontend and Web3-related integrations.",
    notes: "The resume describes a FastAPI backend using a local Ollama model for agent reasoning, a React dashboard for monitoring, Kraken REST market data and Web3.py on-chain verification. Trading logic was validated against sandbox data. The project still needs debugging and improvement and is not production-ready.",
    features: ["Local Ollama model for agent reasoning", "React monitoring dashboard", "Kraken market-data integration", "Web3.py on-chain verification", "Sandbox strategy validation"],
    technologies: ["Python", "FastAPI", "Pydantic", "Ollama", "Kraken REST", "React", "Tailwind CSS", "Web3.py"],
    github: "https://github.com/CATOU101/Trustless-AI-trading-Agent",
    demo: "https://trustless-ai-trading-agent.onrender.com"
  }
};

function updateProjectFilter(filter) {
  let visibleProjects = 0;

  projectCards.forEach((card) => {
    const shouldShow = filter === "all" || card.dataset.category === filter;
    card.hidden = !shouldShow;
    if (shouldShow) visibleProjects += 1;
  });

  const activeFilter = document.querySelector(".filter-button.is-active");
  if (!activeFilter) throw new Error("Project filter state is missing its active button.");
  activeFilter.setAttribute("aria-label", `${filter.toUpperCase()} projects, ${visibleProjects} shown`);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    updateProjectFilter(button.dataset.filter);
  });
});

function addDialogLink(container, label, href) {
  const link = document.createElement("a");
  link.href = href;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.textContent = `${label} ↗`;
  container.append(link);
}

function openProjectDetails(projectId) {
  const project = projects[projectId];
  if (!project) throw new Error(`Unknown project: ${projectId}`);

  projectDialog.querySelector("#dialog-status").textContent = project.status;
  projectDialog.querySelector("#dialog-title").textContent = project.title;
  projectDialog.querySelector("#dialog-overview").textContent = project.overview;
  projectDialog.querySelector("#dialog-notes").textContent = project.notes;

  const featureList = projectDialog.querySelector("#dialog-features");
  featureList.replaceChildren();
  project.features.forEach((feature) => {
    const item = document.createElement("li");
    item.textContent = feature;
    featureList.append(item);
  });

  const technologyList = projectDialog.querySelector("#dialog-tech");
  technologyList.replaceChildren();
  project.technologies.forEach((technology) => {
    const item = document.createElement("span");
    item.textContent = technology;
    technologyList.append(item);
  });

  const actions = projectDialog.querySelector("#dialog-actions");
  actions.replaceChildren();
  addDialogLink(actions, "GITHUB REPOSITORY", project.github);
  if (project.demo) addDialogLink(actions, "LIVE DEMO", project.demo);

  projectDialog.showModal();
}

document.querySelectorAll(".details-button").forEach((button) => {
  button.addEventListener("click", () => openProjectDetails(button.dataset.project));
});

projectDialog.querySelector(".dialog-close").addEventListener("click", () => {
  projectDialog.close();
});

projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});

document.querySelectorAll(".skill-node").forEach((node) => {
  node.setAttribute("aria-pressed", "false");
  node.addEventListener("click", () => {
    document.querySelectorAll(".skill-node").forEach((skill) => {
      const isSelected = skill === node;
      skill.classList.toggle("is-selected", isSelected);
      skill.setAttribute("aria-pressed", String(isSelected));
    });
  });
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  siteNav.classList.toggle("is-open", !isExpanded);
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  });
});

const revealTargets = document.querySelectorAll(
  ".profile-section, .experience-section, .skills-inner, .projects-section, .achievement-inner, .education-section, .contact-section"
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });

  revealTargets.forEach((target) => {
    target.classList.add("reveal-on-scroll");
    revealObserver.observe(target);
  });
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

document.querySelector("#year").textContent = String(new Date().getFullYear());
