const projects = [
  {
    year: "4",
    title: "Field extraction from maintenance documents",
    text: "Final-year project. A prompted Granite pipeline reads a filled inspection page and returns a fixed JSON schema. It is compared with a rules baseline, including pages that have been degraded to look like poor scans."
  },
  {
    year: "4",
    title: "Irish housing indicators dashboard",
    text: "Data visualisation project. Public housing figures are filtered and charted so a reader can move between price, completions, buyers and county without losing the question they started with."
  },
  {
    year: "4",
    title: "Image classification with a CNN",
    text: "Deep learning coursework. A convolutional network, built in the same style as the module lectures, classifies photographs that were collected for the assignment rather than taken from a lecture dataset."
  },
  {
    year: "3",
    title: "Seoul bike-sharing demand",
    text: "Data science project. Historical hire counts are modelled from weather and time features, with the result written up as a comparison of machine-learning approaches rather than a single accuracy number."
  },
  {
    year: "3",
    title: "Server-side web application",
    text: "Year-3 web development, WEBD H3001. Coursework on HTTP, server-side JavaScript, security and REST."
  },
  {
    year: "3",
    title: "Digital transformation and sustainability",
    text: "Year-3 case project on CRDD H1200. It looks at how an organisation changes its systems and its environmental impact together, including a strategy study of Toyota."
  },
  {
    year: "2",
    title: "Year 2 project",
    text: "PROJ H2030, graded B−. It sat with Software Development 3 (B) and Software Development 4 (B), and with client-side web development (C)."
  },
  {
    year: "2",
    title: "Databases and networks",
    text: "Database Admin and Analysis (A) and Advanced Database Technologies (B), with Network Fundamentals (B) and Routing and Switching Essentials (B)."
  }
];

const projectList = document.querySelector("#project-list");
const countLine = document.querySelector("#project-count");
const overlay = document.querySelector("#work-overlay");
const overlayYear = document.querySelector("#work-overlay-year");
const overlayTitle = document.querySelector("#work-overlay-title");
const overlayText = document.querySelector("#work-overlay-text");
let activeYear = "all";
let lastCard = null;

function renderProjects() {
  const visible = projects.filter((item) => activeYear === "all" || item.year === activeYear);
  projectList.innerHTML = "";
  visible.forEach((item) => {
    const column = document.createElement("div");
    column.className = "col-md-6 col-xl-4";
    const card = document.createElement("article");
    card.className = "project-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-haspopup", "dialog");
    card.innerHTML = `<div class="year">Year ${item.year}</div><h3 class="h5 mt-2 mb-0">${item.title}</h3>`;
    const open = () => openProject(item, card);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
    column.appendChild(card);
    projectList.appendChild(column);
  });
  countLine.textContent = `${visible.length} project${visible.length === 1 ? "" : "s"} shown`;
}

function openProject(item, card) {
  lastCard = card;
  overlayYear.textContent = `Year ${item.year}`;
  overlayTitle.textContent = item.title;
  overlayText.textContent = item.text;
  overlay.hidden = false;
  document.body.classList.add("overlay-open");
  overlay.querySelector(".work-overlay-close").focus();
}

function closeProject() {
  if (overlay.hidden) {
    return;
  }
  overlay.hidden = true;
  document.body.classList.remove("overlay-open");
  if (lastCard) {
    lastCard.focus();
  }
}

overlay.addEventListener("click", (event) => {
  if (event.target.closest("[data-close]")) {
    closeProject();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProject();
  }
});

document.querySelectorAll("[data-year]").forEach((button) => {
  button.addEventListener("click", () => {
    activeYear = button.dataset.year;
    document.querySelectorAll("[data-year]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProjects();
  });
});

renderProjects();

const counters = document.querySelectorAll("[data-count]");
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting || entry.target.dataset.done === "yes") {
      return;
    }
    entry.target.dataset.done = "yes";
    const target = Number(entry.target.dataset.count);
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / 900, 1);
      entry.target.textContent = Math.round(target * progress).toLocaleString("en-IE");
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.6 });
counters.forEach((node) => counterObserver.observe(node));

const bars = document.querySelectorAll(".progress-bar");
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.width;
    }
  });
}, { threshold: 0.4 });
bars.forEach((bar) => barObserver.observe(bar));

const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = form.elements.namedItem("name").value.trim();
  const email = form.elements.namedItem("email").value.trim();
  const message = form.elements.namedItem("message").value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!name) {
    status.textContent = "Add your name.";
    status.className = "text-danger";
    return;
  }
  if (!emailOk) {
    status.textContent = "Add a real email address.";
    status.className = "text-danger";
    return;
  }
  if (!message) {
    status.textContent = "Write a message.";
    status.className = "text-danger";
    return;
  }

  const button = form.querySelector("button[type='submit']");
  button.disabled = true;
  status.textContent = "Sending…";
  status.className = "";

  try {
    const response = await fetch("https://formsubmit.co/ajax/rostovtseva.viktoriia@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: `Portfolio message from ${name}`,
        _replyto: email,
        _template: "table",
        _captcha: "false",
        _honey: form.elements.namedItem("_honey").value
      })
    });
    const data = await response.json();
    const sent = data.success === true || data.success === "true";
    if (!response.ok || !sent) {
      const detail = String(data.message || "");
      if (detail.toLowerCase().includes("activation")) {
        status.textContent = "The message was received, but the form still needs email confirmation before it can be delivered.";
        status.className = "text-danger";
        return;
      }
      throw new Error(detail || "Send failed");
    }
    status.textContent = "Thanks. Your message was sent. I will reply by email.";
    status.className = "text-success";
    form.reset();
  } catch (error) {
    status.textContent = "The message could not be sent. Please email rostovtseva.viktoriia@gmail.com.";
    status.className = "text-danger";
  } finally {
    button.disabled = false;
  }
});

const sections = [...document.querySelectorAll("main section")];
const navLinks = [...document.querySelectorAll(".site-nav .nav-link")];
const navbar = document.querySelector(".site-nav");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("is-stuck", window.scrollY > 8);
  const marker = window.scrollY + 120;
  let current = sections[0].id;
  sections.forEach((section) => {
    if (section.offsetTop <= marker) {
      current = section.id;
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
});
