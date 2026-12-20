const projects = {
  noshow: {
    label: "01 / HEALTHCARE ANALYTICS",
    title: "Patient Flow Intelligence",
    summary: "A decision-focused analysis of appointment attendance, designed to help care teams understand no-show patterns and target operational interventions.",
    domain: "Care delivery",
    tools: "SQL · Power BI · Excel",
    output: "Operational dashboard",
    challenge: "Appointment non-attendance reduces clinic capacity and disrupts continuity of care. The analytical task was to move beyond a single no-show rate and uncover where attendance risk was concentrated.",
    approach: ["Cleaned and structured appointment records for analysis.", "Segmented attendance patterns by temporal and demographic dimensions.", "Developed KPI views for no-show rates, utilisation, and operational hotspots.", "Translated the findings into intervention options for scheduling teams."],
    insight: "The case study demonstrates how a focused dashboard can connect patient behaviour with clinic operations. Its value lies not only in describing no-shows, but in helping teams prioritise reminder, scheduling, and follow-up strategies.",
    note: "Portfolio analytics case study. Dashboard concepts are illustrative; no patient-identifiable information is displayed."
  },
  immunisation: {
    label: "02 / POPULATION HEALTH",
    title: "Immunisation Equity Atlas",
    summary: "A comparative view of immunisation coverage across 20 Asian countries, built to support policy dialogue around coverage gaps and equity.",
    domain: "Public health",
    tools: "SQL · Power BI · Excel",
    output: "Policy dashboard",
    challenge: "Cross-country immunisation data can be difficult to compare and communicate. The project asked how SQL and visual analytics could make variation in programme performance easier to explore.",
    approach: ["Prepared multi-country immunisation datasets for comparison.", "Used SQL queries to investigate coverage and performance questions.", "Created comparative views for geographic and programme-level patterns.", "Framed findings around vaccination coverage and policy priorities."],
    insight: "The project brings together technical querying and public health reasoning. It shows how visual evidence can help programme teams move from aggregate coverage figures toward more targeted questions about equity and performance.",
    note: "Educational public health analytics project. Interpretations are exploratory and should be validated against source metadata before policy use."
  },
  cvd: {
    label: "03 / EPIDEMIOLOGICAL RESEARCH",
    title: "CVD in Sub-Saharan Africa",
    summary: "MPH dissertation research examining cardiovascular disease trends, burden, and health-system challenges across selected Sub-Saharan African countries.",
    domain: "Epidemiology",
    tools: "Research design · Health policy",
    output: "MPH dissertation · Distinction",
    challenge: "Cardiovascular disease is a growing public health priority, yet its burden must be understood alongside prevention capacity, health-system resources, and broader epidemiological transition.",
    approach: ["Reviewed epidemiological evidence and population health trends.", "Compared disease burden across selected country contexts.", "Examined health-system challenges affecting prevention and care.", "Synthesised findings into policy-relevant research conclusions."],
    insight: "The research connects descriptive epidemiology with health-system analysis. Its central contribution is a structured view of why CVD prevention and management require both clinical services and stronger public health policy responses.",
    note: "Academic research completed for the Master of Public Health at Arden University, Berlin, 2025."
  },
  vitacore: {
    label: "04 / BUSINESS INTELLIGENCE",
    title: "Commercial Performance, Visualised",
    summary: "An executive BI case study using more than 3,000 supplement sales transactions to connect revenue, profitability, customer experience, and regional performance.",
    domain: "Business intelligence",
    tools: "SQL · Power BI · Excel",
    output: "Executive KPI dashboard",
    challenge: "Commercial data becomes useful when leaders can see not just how much was sold, but where margin, pricing, and operational performance diverge.",
    approach: ["Structured and analysed more than 3,000 sales transactions.", "Designed executive KPIs for revenue, profitability, and regional performance.", "Used comparative views to investigate pricing and inventory questions.", "Presented concise, decision-oriented commercial recommendations."],
    insight: "This project demonstrates transferable BI craft: building a clear measurement layer, designing for executive attention, and connecting visual patterns to practical commercial decisions in a health-adjacent consumer market.",
    note: "Portfolio business intelligence project. Metrics and visuals are presented for demonstration purposes."
  }  ,
  adhcri: {
    label: "05 / BUSINESS ANALYSIS CAPSTONE",
    title: "ASEAN Digital Health & Climate Resilience Initiative",
    summary: "A complete business case, analysis portfolio and delivery plan for a regional public-health reporting capability across ASEAN.",
    domain: "Digital health / public health",
    tools: "Business analysis · Financial appraisal · Jira",
    output: "Capstone report · Nov 2026",
    challenge: "Only 62% of priority surveillance reports arrived on time in the case baseline, with duplicate reconciliation, manual re-keying, intermittent connectivity and power loss darkening the surveillance picture during climate events.",
    approach: ["Stakeholder, power-interest and RACI analysis.", "SWOT, PESTLE, McKinsey 7S, fishbone and Five Whys diagnosis.", "Country readiness, AS-IS/TO-BE process and gap register.", "Four-options appraisal favouring a federated model, requirements and traceability.", "Five-year financial case (£6.2m Year 0), risk/privacy/cybersecurity, roadmap, KPIs and a 9-epic, 34-story Jira backlog."],
    insight: "Recommendation: fund a three-month discovery phase and a strictly gated two-country pilot; do not approve ASEAN-wide deployment yet, and do not treat the model as proof the programme pays for itself. It shows disciplined, evidence-led decision-making under uncertainty.",
    note: "Academic capstone, fictional training case. All programme figures are simulated case data, not verified ASEAN statistics. No patient-identifiable data."
  },
  apex: {
    label: "06 / HEALTHCARE BUSINESS CASE",
    title: "Closed-Loop Medication & Pharmacy Optimisation",
    summary: "A proposal to connect prescribing, pharmacy, dispensing, bedside administration and billing into one safe digital medication loop across 12 hospitals and 45 clinics.",
    domain: "Medication safety / pharmacy",
    tools: "Business case · ROI modelling · Change management",
    output: "Executive presentation · 15 slides",
    challenge: "Manual checks without barcode confirmation, invisible floor inventory, paper controlled-substance tracking, revenue leakage, expired-drug waste and data silos were costing an estimated $12m a year.",
    approach: ["Mapped five clinical and five business pain points to root causes.", "Designed an enterprise closed-loop platform on the EHR with automated dispensing cabinets.", "Modelled $11.5m investment, 18-month payback, 287% five-year ROI, $26.2m NPV and 3.9:1 benefit-cost ratio.", "Planned hybrid Agile-Waterfall delivery, stakeholder engagement and a 36-month, six-phase rollout with pilot first."],
    insight: "The case connects patient safety to financial return and to the people side of change: clinical co-design, nurse super-users, smart alerts and funded training. Recommendation: approve the investment with CMO/CNO as joint sponsors and pilot, learn, then scale.",
    note: "Business-case project presentation. Figures are project estimates for the case organisation, not a live client deployment. No patient-identifiable data."
  }

};

const dialog = document.getElementById("caseDialog");
const dialogContent = document.getElementById("dialogContent");
const dialogClose = document.getElementById("dialogClose");
let lastTrigger = null;

function openProject(key, trigger) {
  const project = projects[key];
  if (!project) return;
  lastTrigger = trigger;
  dialogContent.innerHTML = `
    <p class="mono dialog-kicker">${project.label}</p>
    <h2 id="dialogTitle">${project.title}</h2>
    <p class="dialog-summary">${project.summary}</p>
    <div class="case-meta">
      <div><span>DOMAIN</span><p>${project.domain}</p></div>
      <div><span>TOOLKIT</span><p>${project.tools}</p></div>
      <div><span>OUTPUT</span><p>${project.output}</p></div>
    </div>
    <div class="case-body">
      <div><h3>The question</h3><p>${project.challenge}</p></div>
      <div><h3>The approach</h3><ul>${project.approach.map(item => `<li>${item}</li>`).join("")}</ul></div>
    </div>
    <div class="case-body" style="grid-template-columns:1fr">
      <div><h3>The analytical value</h3><p>${project.insight}</p></div>
    </div>
    <p class="dialog-note">${project.note}</p>`;
  dialog.showModal();
  document.body.classList.add("dialog-open");
  dialogClose.focus();
}

function closeProject() {
  dialog.close();
  document.body.classList.remove("dialog-open");
  if (lastTrigger) lastTrigger.focus();
}

document.querySelectorAll(".project-open").forEach(button => {
  button.addEventListener("click", () => openProject(button.dataset.project, button));
});
dialogClose.addEventListener("click", closeProject);
dialog.addEventListener("click", event => {
  const bounds = dialog.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) closeProject();
});
dialog.addEventListener("cancel", event => {
  event.preventDefault();
  closeProject();
});

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project");
const filterEmpty = document.getElementById("filterEmpty");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    let visible = 0;
    projectCards.forEach(card => {
      const show = filter === "all" || card.dataset.category === filter;
      card.hidden = !show;
      if (show) visible += 1;
    });
    filterEmpty.hidden = visible !== 0;
  });
});

const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");
function closeMenu() {
  siteNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}
menuToggle.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
siteNav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && siteNav.classList.contains("open")) {
    closeMenu();
    menuToggle.focus();
  }
});

const copyButton = document.getElementById("copyEmail");
const copyStatus = document.getElementById("copyStatus");
copyButton.addEventListener("click", async () => {
  const email = copyButton.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = "Email address copied.";
    copyButton.textContent = "Copied";
  } catch {
    const field = document.createElement("textarea");
    field.value = email;
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    copyStatus.textContent = copied ? "Email address copied." : `Copy this address: ${email}`;
    copyButton.textContent = copied ? "Copied" : "Copy email";
  }
  window.setTimeout(() => {
    copyStatus.textContent = "";
    copyButton.textContent = "Copy email";
  }, 3000);
});

const observedSections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".site-nav a");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-25% 0px -65% 0px" });
  observedSections.forEach(section => observer.observe(section));
}

document.getElementById("year").textContent = new Date().getFullYear();
