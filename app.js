const data = [
  ["Gen AI: Beyond the Chatbot", "AI & ML", "DataCamp · Nov 2026"],
  [
    "Gen AI Agents: Transform Your Organization",
    "AI & ML",
    "DataCamp · Nov 2026",
  ],
  ["Figma Essential Training", "Development", "Aug 2025"],
  ["Advanced Prompt Engineering Techniques", "Prompt Engineering", "Aug 2025"],
  [
    "Building Data-Driven Applications with LlamaIndex",
    "AI & ML",
    "LinkedIn Learning · Nov 2026",
  ],
  [
    "Prompt Engineering: How to Talk to the AIs",
    "Prompt Engineering",
    "Aug 2025",
  ],
  [
    "Agentic AI: Build Your First Agentic AI System",
    "AI & ML",
    "LinkedIn Learning · Nov 2026",
  ],
  [
    "Prompting ChatGPT with Multimodal Techniques",
    "Prompt Engineering",
    "Aug 2025",
  ],
  ["Learning Data Analytics: 1 Foundations", "Analytics", "Aug 2025"],
  ["HTML, CSS, and JavaScript: Building the Web", "Development", "Jul 2025"],
  ["Data Analytics Job Simulation", "Analytics", "Deloitte · Oct 2025"],
  ["Learning GitHub", "Development", "Aug 2025"],
  [
    "Artificial Intelligence Foundations: Machine Learning",
    "AI & ML",
    "Jul 2025",
  ],
].map((x, i) => ({ title: x[0], category: x[1], date: x[2], id: i + 1 }));
const $ = (s) => document.querySelector(s),
  dialog = $("#detail");
let lastFocus;
function show(content) {
  lastFocus = document.activeElement;
  $("#detailbody").replaceChildren(content);
  dialog.showModal();
  $(".close").focus();
}
$(".close").onclick = () => dialog.close();
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => lastFocus?.focus());
function createCertificateDetails(c) {
  const fragment = document.createDocumentFragment(),
    title = document.createElement("h2"),
    image = document.createElement("img"),
    date = document.createElement("p"),
    link = document.createElement("a");
  title.textContent = c.title;
  image.src = `assets/credential-${c.id}.png`;
  image.alt = `${c.title} certificate preview`;
  image.width = 650;
  image.height = 503;
  image.decoding = "async";
  date.textContent = c.date;
  link.className = "button primary";
  link.href = `assets/credential-${c.id}.pdf`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Open original PDF ↗";
  fragment.append(title, image, date, link);
  return fragment;
}
function render(category) {
  $("#certs").replaceChildren();
  data
    .filter((c) => category === "All" || c.category === category)
    .forEach((c) => {
      const b = document.createElement("button"),
        image = document.createElement("img"),
        small = document.createElement("small"),
        title = document.createElement("strong");
      b.className = "cert";
      image.loading = "lazy";
      image.decoding = "async";
      image.width = 650;
      image.height = 503;
      image.src = `assets/credential-${c.id}.png`;
      image.alt = `${c.title} certificate`;
      small.textContent = `${c.category} / ${c.date}`;
      title.textContent = `${c.title} ↗`;
      b.append(image, small, title);
      b.onclick = () => show(createCertificateDetails(c));
      $("#certs").append(b);
    });
}
["All", "AI & ML", "Prompt Engineering", "Analytics", "Development"].forEach(
  (c, i) => {
    const b = document.createElement("button");
    b.textContent = c;
    b.setAttribute("aria-pressed", String(i === 0));
    b.onclick = () => {
      document
        .querySelectorAll(".filters button")
        .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      render(c);
    };
    $("#filters").append(b);
  },
);
render("All");
const projects = {
  spentree: [
    "Spentree",
    "Personal finance concept / Codeterna hackathon",
    [
      "Budget allocation across food, rent, transport and leisure",
      "XP progression, achievement-driven quests and streaks",
      "Spending dashboards, category breakdowns and transaction history",
      "Savings benchmarking and savings-rate insights",
    ],
  ],
  health: [
    "HealthGuard AI",
    "Public health awareness group project concept / Dart and Supabase",
    [
      "AI-assisted health information and symptom checker with severity and duration assessment",
      "Searchable disease encyclopedia, health news and medication reminders",
      "Multilingual access, nearby hospital locator and emergency information",
      "Offline disease encyclopedia, first aid guide and Medical ID",
    ],
  ],
  scanner: [
    "URL Vulnerability Scanner",
    "TypeScript / cybersecurity project concept",
    [
      "Accepts a website URL for potential vulnerability checks",
      "Designed to identify affected website locations and present findings in a structured report for security review",
    ],
  ],
  insider: [
    "Insider Threat Detection Web App",
    "Cybersecurity project concept",
    [
      "Monitors unusual user activity including suspicious logins, data downloads and file sharing",
      "Intended to flag potentially risky behaviour for investigation and support early identification of insider threats",
    ],
  ],
};
document.querySelectorAll("[data-project]").forEach(
  (b) =>
    (b.onclick = () => {
      const p = projects[b.dataset.project];
      if (!p) return;
      const fragment = document.createDocumentFragment(),
        tag = document.createElement("p"),
        title = document.createElement("h2"),
        description = document.createElement("p"),
        list = document.createElement("ul"),
        note = document.createElement("p");
      tag.className = "tag";
      tag.textContent = "PROJECT CONCEPT / NOT A VERIFIED LIVE PRODUCT";
      title.textContent = p[0];
      description.textContent = p[1];
      p[2].forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        list.append(li);
      });
      note.textContent =
        "Implementation details and real screenshots can be added when available.";
      fragment.append(tag, title, description, list, note);
      show(fragment);
    }),
);
try {
  const light = localStorage.getItem("theme") === "light";
  document.body.classList.toggle("light", light);
  $("#theme").setAttribute("aria-pressed", String(light));
} catch {}
$("#theme").onclick = () => {
  document.body.classList.toggle("light");
  const light = document.body.classList.contains("light");
  $("#theme").setAttribute("aria-pressed", String(light));
  try {
    localStorage.setItem("theme", light ? "light" : "dark");
  } catch {}
};
$("#menu").onclick = () => {
  const open = $(".navlinks").classList.toggle("open");
  $("#menu").setAttribute("aria-expanded", String(open));
};
document.querySelectorAll(".navlinks a").forEach(
  (a) =>
    (a.onclick = () => {
      $(".navlinks").classList.remove("open");
      $("#menu").setAttribute("aria-expanded", "false");
    }),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $(".navlinks").classList.contains("open")) {
    $(".navlinks").classList.remove("open");
    $("#menu").setAttribute("aria-expanded", "false");
    $("#menu").focus();
  }
});
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText("sarthaksurshetwar@gmail.com");
    $("#copy").textContent = "Copied ✓";
  } catch {
    $("#copy").textContent = "sarthaksurshetwar@gmail.com";
  }
};
window.addEventListener(
  "scroll",
  () => {
    $("#progress").style.width =
      (100 * scrollY) /
        Math.max(1, document.documentElement.scrollHeight - innerHeight) +
      "%";
  },
  { passive: true },
);
$(".hero-title").classList.add("reveal");

// Reveal content once as it enters the viewport; never hide content before scrolling.
if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("scroll-enter");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 },
  );
  document
    .querySelectorAll(
      "main section:not(.hero):not(.contact) > .section-label, main section:not(.hero) > h2, .project, .split, .skills, .timeline article, .filters, .certs, .contact > h2, .contactlinks, footer",
    )
    .forEach((el) => observer.observe(el));
}

// Pointer-driven project previews and keyboard support.
const cursor = document.querySelector("#cursor-label");
for (const visual of document.querySelectorAll(".visual")) {
  visual.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      visual.click();
    }
  });
  visual.addEventListener("pointermove", (e) => {
    if (
      e.pointerType !== "mouse" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    cursor.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 14}px)`;
    cursor.classList.add("active");
    const r = visual.getBoundingClientRect();
    visual.style.setProperty(
      "--mx",
      `${(e.clientX - r.left - r.width / 2) * 0.035}px`,
    );
    visual.style.setProperty(
      "--my",
      `${(e.clientY - r.top - r.height / 2) * 0.035}px`,
    );
  });
  visual.addEventListener("pointerleave", () => {
    cursor.classList.remove("active");
    visual.style.setProperty("--mx", "0px");
    visual.style.setProperty("--my", "0px");
  });
}
const links = [...document.querySelectorAll(".navlinks a")];
if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting)
          links.forEach((a) =>
            a.classList.toggle("current", a.hash === "#" + e.target.id),
          );
    },
    { rootMargin: "-15% 0px -55% 0px" },
  );
  document
    .querySelectorAll("main section[id]")
    .forEach((el) => navObserver.observe(el));
}
