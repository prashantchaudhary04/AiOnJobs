const storageKeys = {
  savedScenario: "ai-job-impact-lab-saved-scenario",
  themeMode: "ai-job-impact-lab-theme-mode"
};

const presets = {
  balanced: { aiAdoption: 0.58, reskilling: 0.52, governance: 0.47 },
  disruption: { aiAdoption: 0.86, reskilling: 0.28, governance: 0.24 },
  upskilling: { aiAdoption: 0.68, reskilling: 0.84, governance: 0.55 },
  regulated: { aiAdoption: 0.63, reskilling: 0.61, governance: 0.86 },
  india: { aiAdoption: 0.64, reskilling: 0.48, governance: 0.54 }
};

const sourceDescriptions = {
  generic: "Generic mode maps flexible Kaggle-style job columns.",
  onet: "O*NET mode uses occupation titles, job zone, wages, and skills to build the simulation."
};

const indiaDemoJobs = [
  {
    title: "AI Product Analyst",
    sector: "Technology",
    salary_in_usd: "18500",
    skills: "SQL|Python|Prompt Evaluation|Experiment Design",
    automationExposure: "0.53",
    reskillingMobility: "0.8",
    aiComplementarity: "0.84"
  },
  {
    title: "Junior Software Developer",
    sector: "Technology",
    salary_in_usd: "11800",
    skills: "JavaScript|APIs|Testing|Cloud Basics",
    automationExposure: "0.44",
    reskillingMobility: "0.82",
    aiComplementarity: "0.88"
  },
  {
    title: "Data Annotation Specialist",
    sector: "Technology",
    salary_in_usd: "5400",
    skills: "Labeling Tools|Quality Review|Documentation|Workflow Discipline",
    automationExposure: "0.76",
    reskillingMobility: "0.57",
    aiComplementarity: "0.36"
  },
  {
    title: "Cybersecurity Associate",
    sector: "Technology",
    salary_in_usd: "13200",
    skills: "Threat Monitoring|Incident Response|IAM|Security Logs",
    automationExposure: "0.34",
    reskillingMobility: "0.75",
    aiComplementarity: "0.79"
  },
  {
    title: "BPO Support Executive",
    sector: "Services",
    salary_in_usd: "6200",
    skills: "Customer Communication|CRM|Ticketing|Escalation Handling",
    automationExposure: "0.78",
    reskillingMobility: "0.55",
    aiComplementarity: "0.41"
  },
  {
    title: "Insurance Claims Processor",
    sector: "Services",
    salary_in_usd: "7100",
    skills: "Claims Review|Policy Systems|Documentation|Customer Follow-up",
    automationExposure: "0.72",
    reskillingMobility: "0.58",
    aiComplementarity: "0.43"
  },
  {
    title: "Retail Branch Relationship Officer",
    sector: "Services",
    salary_in_usd: "8400",
    skills: "Client Service|Cross-selling|CRM|Branch Operations",
    automationExposure: "0.55",
    reskillingMobility: "0.65",
    aiComplementarity: "0.58"
  },
  {
    title: "Travel Support Consultant",
    sector: "Services",
    salary_in_usd: "6700",
    skills: "Booking Tools|Customer Service|Itinerary Management|Issue Resolution",
    automationExposure: "0.69",
    reskillingMobility: "0.59",
    aiComplementarity: "0.46"
  },
  {
    title: "E-commerce Operations Coordinator",
    sector: "Business",
    salary_in_usd: "9600",
    skills: "Catalog Ops|Analytics|Automation Tools|Vendor Coordination",
    automationExposure: "0.59",
    reskillingMobility: "0.7",
    aiComplementarity: "0.67"
  },
  {
    title: "Financial Planning Analyst",
    sector: "Finance",
    salary_in_usd: "14100",
    skills: "Forecasting|Excel|BI Dashboards|Variance Analysis",
    automationExposure: "0.57",
    reskillingMobility: "0.78",
    aiComplementarity: "0.77"
  },
  {
    title: "Risk and Compliance Associate",
    sector: "Finance",
    salary_in_usd: "11300",
    skills: "Audit Support|Compliance Review|Reporting|Policy Controls",
    automationExposure: "0.49",
    reskillingMobility: "0.69",
    aiComplementarity: "0.65"
  },
  {
    title: "Accounts Payable Executive",
    sector: "Finance",
    salary_in_usd: "6900",
    skills: "Invoice Processing|ERP|Vendor Management|Reconciliation",
    automationExposure: "0.74",
    reskillingMobility: "0.56",
    aiComplementarity: "0.39"
  },
  {
    title: "Human Resources Recruiter",
    sector: "Business",
    salary_in_usd: "8600",
    skills: "Sourcing|Screening|ATS|Interview Coordination",
    automationExposure: "0.58",
    reskillingMobility: "0.66",
    aiComplementarity: "0.59"
  },
  {
    title: "Digital Marketing Strategist",
    sector: "Business",
    salary_in_usd: "12800",
    skills: "Campaign Analytics|SEO|Content Systems|Growth Experiments",
    automationExposure: "0.54",
    reskillingMobility: "0.77",
    aiComplementarity: "0.82"
  },
  {
    title: "Sales Operations Analyst",
    sector: "Business",
    salary_in_usd: "10100",
    skills: "Reporting|CRM|Pipeline Analytics|Process Design",
    automationExposure: "0.6",
    reskillingMobility: "0.74",
    aiComplementarity: "0.72"
  },
  {
    title: "Hospital Staff Nurse",
    sector: "Healthcare",
    salary_in_usd: "8100",
    skills: "Patient Care|Clinical Records|Care Coordination|Digital Systems",
    automationExposure: "0.28",
    reskillingMobility: "0.72",
    aiComplementarity: "0.66"
  },
  {
    title: "Medical Lab Technologist",
    sector: "Healthcare",
    salary_in_usd: "7600",
    skills: "Diagnostics|Lab Systems|Quality Protocols|Reporting",
    automationExposure: "0.42",
    reskillingMobility: "0.68",
    aiComplementarity: "0.61"
  },
  {
    title: "Telemedicine Care Coordinator",
    sector: "Healthcare",
    salary_in_usd: "8300",
    skills: "Patient Scheduling|Digital Records|Remote Care|Care Coordination",
    automationExposure: "0.35",
    reskillingMobility: "0.73",
    aiComplementarity: "0.71"
  },
  {
    title: "Pharmacy Operations Executive",
    sector: "Healthcare",
    salary_in_usd: "6500",
    skills: "Inventory|Prescription Systems|Compliance|Customer Support",
    automationExposure: "0.51",
    reskillingMobility: "0.61",
    aiComplementarity: "0.55"
  },
  {
    title: "Warehouse Automation Supervisor",
    sector: "Logistics",
    salary_in_usd: "9300",
    skills: "Inventory Ops|Safety|Scanning Systems|Process Improvement",
    automationExposure: "0.74",
    reskillingMobility: "0.61",
    aiComplementarity: "0.46"
  },
  {
    title: "Supply Chain Planner",
    sector: "Logistics",
    salary_in_usd: "11700",
    skills: "Demand Planning|ERP|Analytics|Vendor Coordination",
    automationExposure: "0.58",
    reskillingMobility: "0.73",
    aiComplementarity: "0.68"
  },
  {
    title: "Last-Mile Delivery Coordinator",
    sector: "Logistics",
    salary_in_usd: "7200",
    skills: "Route Planning|Dispatch Systems|Customer Updates|Ops Monitoring",
    automationExposure: "0.68",
    reskillingMobility: "0.6",
    aiComplementarity: "0.49"
  },
  {
    title: "Manufacturing Quality Inspector",
    sector: "Logistics",
    salary_in_usd: "7800",
    skills: "Inspection|Process Control|Reporting|Safety Standards",
    automationExposure: "0.64",
    reskillingMobility: "0.59",
    aiComplementarity: "0.45"
  },
  {
    title: "Secondary School Teacher",
    sector: "Education",
    salary_in_usd: "6900",
    skills: "Curriculum Design|Assessment|Classroom Delivery|AI Literacy",
    automationExposure: "0.29",
    reskillingMobility: "0.75",
    aiComplementarity: "0.69"
  },
  {
    title: "EdTech Content Designer",
    sector: "Education",
    salary_in_usd: "9800",
    skills: "Instructional Design|Content Tools|Assessment Design|Learning Analytics",
    automationExposure: "0.43",
    reskillingMobility: "0.78",
    aiComplementarity: "0.8"
  },
  {
    title: "University Placement Coordinator",
    sector: "Education",
    salary_in_usd: "8700",
    skills: "Employer Outreach|Student Coaching|ATS|Reporting",
    automationExposure: "0.46",
    reskillingMobility: "0.67",
    aiComplementarity: "0.63"
  },
  {
    title: "Government Program Associate",
    sector: "Public Sector",
    salary_in_usd: "9200",
    skills: "Policy Tracking|Documentation|Stakeholder Coordination|MIS",
    automationExposure: "0.47",
    reskillingMobility: "0.64",
    aiComplementarity: "0.57"
  },
  {
    title: "Legal Research Associate",
    sector: "Public Sector",
    salary_in_usd: "10600",
    skills: "Case Research|Documentation|Compliance|Draft Review",
    automationExposure: "0.52",
    reskillingMobility: "0.71",
    aiComplementarity: "0.7"
  },
  {
    title: "Agritech Field Coordinator",
    sector: "Agriculture",
    salary_in_usd: "6100",
    skills: "Farmer Outreach|Field Data|Mobile Tools|Advisory Support",
    automationExposure: "0.38",
    reskillingMobility: "0.63",
    aiComplementarity: "0.58"
  },
  {
    title: "Solar Project Technician",
    sector: "Energy",
    salary_in_usd: "8200",
    skills: "Installation|Monitoring Systems|Maintenance|Safety",
    automationExposure: "0.36",
    reskillingMobility: "0.68",
    aiComplementarity: "0.62"
  }
];

const indiaWorldBankRows = [
  {
    "Country Name": "India",
    "Indicator Name": "Individuals using the Internet (% of population)",
    "Indicator Code": "IT.NET.USER.ZS",
    "2023": "52.4"
  },
  {
    "Country Name": "India",
    "Indicator Name": "School enrollment, tertiary (% gross)",
    "Indicator Code": "SE.TER.ENRR",
    "2023": "32.1"
  },
  {
    "Country Name": "India",
    "Indicator Name": "Government Effectiveness: Estimate",
    "Indicator Code": "GE.EST",
    "2023": "0.15"
  },
  {
    "Country Name": "India",
    "Indicator Name": "Research and development expenditure (% of GDP)",
    "Indicator Code": "GB.XPD.RSDV.GD.ZS",
    "2022": "0.64"
  }
];

const state = {
  jobs: [],
  uploadedJobs: indiaDemoJobs,
  worldBankRows: indiaWorldBankRows,
  results: null,
  selectedJobId: null,
  controls: {
    aiAdoption: 0.64,
    reskilling: 0.48,
    governance: 0.54
  },
  filters: {
    search: "",
    sector: "all"
  },
  source: "generic",
  applyWorldBankContext: true,
  themeMode: "system"
};

const defaults = { ...state.controls };

const elements = {
  summaryGrid: document.querySelector("#summary-grid"),
  automationChart: document.querySelector("#automation-chart"),
  scatterChart: document.querySelector("#scatter-chart"),
  jobsTableBody: document.querySelector("#jobs-table-body"),
  rankings: document.querySelector("#rankings"),
  recommendations: document.querySelector("#recommendations"),
  comparisonResults: document.querySelector("#comparison-results"),
  jobDetail: document.querySelector("#job-detail"),
  scenarioLabel: document.querySelector("#scenario-label"),
  scenarioInsight: document.querySelector("#scenario-insight"),
  compareA: document.querySelector("#compare-a"),
  compareB: document.querySelector("#compare-b"),
  uploadStatus: document.querySelector("#upload-status"),
  worldBankStatus: document.querySelector("#worldbank-status"),
  sourceStatus: document.querySelector("#source-status"),
  saveStatus: document.querySelector("#save-status"),
  searchJobs: document.querySelector("#search-jobs"),
  sectorFilter: document.querySelector("#sector-filter"),
  scenarioName: document.querySelector("#scenario-name"),
  datasetContext: document.querySelector("#dataset-context"),
  jobSource: document.querySelector("#job-source"),
  applyWorldBank: document.querySelector("#apply-worldbank"),
  loadIndiaContext: document.querySelector("#load-india-context"),
  themeMode: document.querySelector("#theme-mode"),
  authorsTrigger: document.querySelector("#authors-trigger"),
  authorsModal: document.querySelector("#authors-modal"),
  authorsBackdrop: document.querySelector("#authors-backdrop"),
  authorsClose: document.querySelector("#authors-close")
};

const systemThemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

function formatPercent(value) {
  return `${Math.round(value * 100)}%`;
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function formatSignedPercent(value) {
  return `${value > 0 ? "+" : ""}${value.toFixed(1)}%`;
}

function resolveTheme(themeMode) {
  if (themeMode === "ocean" || themeMode === "sunset" || themeMode === "forest") return "light";
  if (themeMode === "dark") return "dark";
  if (themeMode === "light") return "light";
  return systemThemeQuery.matches ? "dark" : "light";
}

function applyTheme(themeMode) {
  state.themeMode = themeMode;
  document.body.dataset.theme = resolveTheme(themeMode);
  document.body.dataset.accent = themeMode === "ocean" || themeMode === "sunset" || themeMode === "forest" ? themeMode : "default";
  elements.themeMode.value = themeMode;
  localStorage.setItem(storageKeys.themeMode, themeMode);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function fetchJobs() {
  const response = await fetch("/api/jobs");
  const payload = await response.json();
  state.jobs = payload.jobs;
}

async function simulate() {
  const response = await fetch("/api/simulate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controls: state.controls,
      jobs: state.uploadedJobs || state.jobs,
      source: state.source,
      worldBankRows: state.worldBankRows,
      applyWorldBankContext: state.applyWorldBankContext
    })
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Simulation failed.");
  }

  state.results = await response.json();

  if (!getVisibleJobs().some((job) => job.id === state.selectedJobId)) {
    state.selectedJobId = getVisibleJobs()[0]?.id || state.results.jobs[0]?.id || null;
  }

  render();
}

function getVisibleJobs() {
  if (!state.results) return [];

  return state.results.jobs.filter((job) => {
    const sectorMatch = state.filters.sector === "all" || job.sector === state.filters.sector;
    const searchBlob = [job.title, job.sector, ...(job.keySkills || [])].join(" ").toLowerCase();
    const searchMatch = !state.filters.search || searchBlob.includes(state.filters.search.toLowerCase());
    return sectorMatch && searchMatch;
  });
}

function renderSummary() {
  const { summary, dataset } = state.results;
  const visibleJobs = getVisibleJobs();
  const cards = [
    { label: "Avg Automation Risk", value: `${summary.avgAutomationRisk}%`, note: "Higher means more routine work may be automated." },
    { label: "Avg Skill Demand", value: `${summary.avgSkillDemand}%`, note: "Captures future demand for adaptive hybrid skills." },
    { label: "Avg Salary Change", value: formatSignedPercent(summary.avgSalaryChange), note: "Projected salary movement under this scenario." },
    { label: "Normalized Jobs", value: String(dataset?.normalizedJobCount || visibleJobs.length), note: "Total job rows successfully mapped into the simulator." }
  ];

  elements.summaryGrid.innerHTML = cards
    .map(
      (card) => `
        <article class="summary-card">
          <p>${card.label}</p>
          <strong>${card.value}</strong>
          <p>${card.note}</p>
        </article>
      `
    )
    .join("");
}

function renderDatasetContext() {
  const dataset = state.results.dataset || {};
  const worldBank = dataset.worldBankContext || {};
  const notes = dataset.notes || [];
  const effectiveControls = dataset.effectiveControls || state.controls;
  const contextCards = [
    {
      title: "Job Source",
      body: dataset.jobSource === "onet" ? "O*NET occupation normalization is active." : "Kaggle or generic job normalization is active."
    },
    {
      title: "World Bank Context",
      body: worldBank.matched
        ? `${worldBank.country || "Uploaded context"} matched indicator year ${worldBank.latestYear || "latest available"}.`
        : "No World Bank macro indicators are currently influencing the scenario."
    },
    {
      title: "Effective Controls",
      body: `AI ${formatPercent(effectiveControls.aiAdoption)}, Reskilling ${formatPercent(effectiveControls.reskilling)}, Governance ${formatPercent(effectiveControls.governance)}`
    }
  ];

  elements.datasetContext.innerHTML = `
    <div class="context-grid">
      ${contextCards
        .map(
          (card) => `
            <article class="context-card">
              <p>${escapeHtml(card.title)}</p>
              <strong>${escapeHtml(card.body)}</strong>
            </article>
          `
        )
        .join("")}
    </div>
    <div class="context-notes">
      ${notes.map((note) => `<p>${escapeHtml(note)}</p>`).join("")}
    </div>
  `;
}

function renderAutomationChart() {
  const visibleJobs = getVisibleJobs();
  elements.automationChart.innerHTML = visibleJobs.length
    ? visibleJobs
        .map(
          (job) => `
            <div class="bar-row">
              <div class="bar-label">${escapeHtml(job.title)}</div>
              <div class="bar-track">
                <div class="bar-fill" style="width:${job.automationRisk}%"></div>
              </div>
              <strong>${job.automationRisk}%</strong>
            </div>
          `
        )
        .join("")
    : `<p class="empty-state">No jobs match the current filters.</p>`;
}

function renderScatterChart() {
  const visibleJobs = getVisibleJobs();
  const html = visibleJobs
    .map((job) => {
      const left = Math.max(3, Math.min(92, job.skillDemand * 0.92));
      const top = Math.max(6, Math.min(90, 88 - (job.salaryChangePct + 25) * 1.8));
      return `<div class="scatter-point" data-label="${escapeHtml(job.title)}" title="${escapeHtml(job.title)}" style="left:${left}%; top:${top}%"></div>`;
    })
    .join("");

  elements.scatterChart.innerHTML = html || `<p class="empty-chart">No points to display for this filter.</p>`;
}

function renderTable() {
  const visibleJobs = getVisibleJobs();

  elements.jobsTableBody.innerHTML = visibleJobs
    .map(
      (job) => `
        <tr data-job-id="${job.id}">
          <td>${escapeHtml(job.title)}</td>
          <td>${escapeHtml(job.sector)}</td>
          <td>${job.automationRisk}%</td>
          <td>${job.skillDemand}%</td>
          <td class="${job.salaryChangePct >= 0 ? "metric-positive" : "metric-negative"}">${formatSignedPercent(job.salaryChangePct)}</td>
          <td>${job.biasScore}%</td>
          <td>${formatCurrency(job.projectedSalary)}</td>
        </tr>
      `
    )
    .join("");

  if (!visibleJobs.length) {
    elements.jobsTableBody.innerHTML = `<tr><td colspan="7" class="empty-state">No jobs match the current filters.</td></tr>`;
  }

  Array.from(elements.jobsTableBody.querySelectorAll("tr[data-job-id]")).forEach((row) => {
    row.addEventListener("click", () => {
      state.selectedJobId = row.dataset.jobId;
      renderJobDetail();
    });
  });
}

function renderJobDetail() {
  const visibleJobs = getVisibleJobs();
  const job = visibleJobs.find((entry) => entry.id === state.selectedJobId) || visibleJobs[0];

  if (!job) {
    elements.jobDetail.innerHTML = "No job is currently available for the selected filters.";
    return;
  }

  state.selectedJobId = job.id;

  const riskBand = job.automationRisk > 65 ? "High" : job.automationRisk > 40 ? "Moderate" : "Low";
  const biasBand = job.biasScore > 45 ? "Needs stronger oversight" : "Within acceptable range";

  elements.jobDetail.innerHTML = `
    <h3>${escapeHtml(job.title)}</h3>
    <p>${escapeHtml(job.summary)}</p>
    <p><strong>Resilience Score:</strong> ${job.resilienceScore}%</p>
    <p><strong>Interpretation:</strong> ${riskBand} automation risk, ${biasBand}, projected salary ${formatSignedPercent(job.salaryChangePct)}.</p>
    <div class="skills">
      ${job.keySkills.map((skill) => `<span>${escapeHtml(skill)}</span>`).join("")}
    </div>
  `;
}

function renderRecommendations() {
  const summary = state.results.summary;
  const visibleJobs = getVisibleJobs();
  const worldBank = state.results.dataset?.worldBankContext;
  const highestRisk = [...visibleJobs].sort((a, b) => b.automationRisk - a.automationRisk)[0];
  const strongestGrowth = [...visibleJobs].sort((a, b) => b.salaryChangePct - a.salaryChangePct)[0];
  const highestBias = [...visibleJobs].sort((a, b) => b.biasScore - a.biasScore)[0];

  const recommendations = [
    highestRisk
      ? `Prioritize transition support for ${highestRisk.title}, which currently faces the highest automation pressure.`
      : "Use search or sector filters to surface targeted recommendations.",
    strongestGrowth
      ? `Expand training around ${strongestGrowth.title}, where the model sees the strongest near-term pay upside.`
      : "Upload or reveal more jobs to unlock salary-growth recommendations.",
    summary.avgBiasScore > 38 && highestBias
      ? `Strengthen governance checks in hiring flows, especially for ${highestBias.title}, where fairness risk is elevated.`
      : "Current governance settings keep fairness risk relatively contained across visible roles."
  ];

  if (worldBank?.matched && state.applyWorldBankContext) {
    recommendations.push(
      `${worldBank.country || "The uploaded country"} context is influencing the sliders through World Bank indicators, making the scenario more country-aware.`
    );
  }

  elements.recommendations.innerHTML = recommendations
    .map((text) => `<article class="recommendation-card"><p>${escapeHtml(text)}</p></article>`)
    .join("");
}

function renderRankings() {
  const visibleJobs = getVisibleJobs();
  const rankingConfig = [
    { title: "Most At Risk", items: [...visibleJobs].sort((a, b) => b.automationRisk - a.automationRisk).slice(0, 3), metric: (job) => `${job.automationRisk}% risk` },
    { title: "Most Resilient", items: [...visibleJobs].sort((a, b) => b.resilienceScore - a.resilienceScore).slice(0, 3), metric: (job) => `${job.resilienceScore}% resilience` },
    { title: "Best Salary Upside", items: [...visibleJobs].sort((a, b) => b.salaryChangePct - a.salaryChangePct).slice(0, 3), metric: (job) => formatSignedPercent(job.salaryChangePct) }
  ];

  elements.rankings.innerHTML = rankingConfig
    .map(
      (group) => `
        <article class="rank-card">
          <p>${group.title}</p>
          <strong>${group.items[0] ? escapeHtml(group.items[0].title) : "N/A"}</strong>
          <ol>
            ${group.items.map((job) => `<li>${escapeHtml(job.title)} <span>${group.metric(job)}</span></li>`).join("") || "<li>No matching jobs</li>"}
          </ol>
        </article>
      `
    )
    .join("");
}

function ensureComparisonOptions() {
  const visibleJobs = getVisibleJobs();
  const options = visibleJobs.map((job) => `<option value="${job.id}">${escapeHtml(job.title)}</option>`).join("");

  elements.compareA.innerHTML = options;
  elements.compareB.innerHTML = options;

  const [first, second] = visibleJobs;
  elements.compareA.value = visibleJobs.some((job) => job.id === elements.compareA.value) ? elements.compareA.value : first?.id || "";
  elements.compareB.value = visibleJobs.some((job) => job.id === elements.compareB.value) ? elements.compareB.value : second?.id || first?.id || "";

  if (elements.compareA.value === elements.compareB.value && visibleJobs.length > 1) {
    elements.compareB.value = second.id;
  }
}

function renderComparison() {
  const visibleJobs = getVisibleJobs();
  const jobA = visibleJobs.find((job) => job.id === elements.compareA.value);
  const jobB = visibleJobs.find((job) => job.id === elements.compareB.value);

  if (!jobA || !jobB) {
    elements.comparisonResults.innerHTML = `<article class="compare-stat"><p>Select at least two visible jobs to compare.</p></article>`;
    return;
  }

  const rows = [
    { label: "Automation Risk", a: `${jobA.automationRisk}%`, b: `${jobB.automationRisk}%` },
    { label: "Skill Demand", a: `${jobA.skillDemand}%`, b: `${jobB.skillDemand}%` },
    { label: "Salary Change", a: formatSignedPercent(jobA.salaryChangePct), b: formatSignedPercent(jobB.salaryChangePct) },
    { label: "Bias Score", a: `${jobA.biasScore}%`, b: `${jobB.biasScore}%` }
  ];

  elements.comparisonResults.innerHTML = rows
    .map(
      (row) => `
        <article class="compare-stat">
          <p>${row.label}</p>
          <strong>${escapeHtml(jobA.title)}: ${row.a}</strong>
          <strong>${escapeHtml(jobB.title)}: ${row.b}</strong>
        </article>
      `
    )
    .join("");
}

function renderScenarioMessage() {
  const activeControls = state.results.dataset?.effectiveControls || state.controls;
  const { aiAdoption, reskilling, governance } = activeControls;
  let label = "Balanced Transition";

  if (aiAdoption > 0.75 && reskilling < 0.4) label = "Disruption Spike";
  else if (reskilling > 0.7 && governance > 0.6) label = "Inclusive Upgrade";
  else if (governance > 0.72) label = "Guardrailed Adoption";
  else if (aiAdoption > 0.72 && reskilling > 0.58) label = "Accelerated Reinvention";

  elements.scenarioLabel.textContent = label;
  elements.scenarioInsight.textContent = state.results.summary.insight;
}

function renderSectorFilter() {
  const sectors = [...new Set(state.results.jobs.map((job) => job.sector))].sort();
  const current = state.filters.sector;
  elements.sectorFilter.innerHTML = `<option value="all">All sectors</option>${sectors
    .map((sector) => `<option value="${escapeHtml(sector)}">${escapeHtml(sector)}</option>`)
    .join("")}`;
  elements.sectorFilter.value = sectors.includes(current) ? current : "all";
  state.filters.sector = elements.sectorFilter.value;
}

function render() {
  renderSectorFilter();
  renderSummary();
  renderDatasetContext();
  renderAutomationChart();
  renderScatterChart();
  renderTable();
  renderJobDetail();
  renderRecommendations();
  renderRankings();
  ensureComparisonOptions();
  renderComparison();
  renderScenarioMessage();
}

function setSliderLabel(id, value) {
  const label = document.querySelector(`#${id}Value`);
  label.textContent = formatPercent(value);
}

function syncInputsToState() {
  ["aiAdoption", "reskilling", "governance"].forEach((key) => {
    const input = document.querySelector(`#${key}`);
    input.value = Math.round(state.controls[key] * 100);
    setSliderLabel(key, state.controls[key]);
  });
  elements.jobSource.value = state.source;
  elements.applyWorldBank.checked = state.applyWorldBankContext;
  elements.themeMode.value = state.themeMode;
  elements.sourceStatus.textContent = sourceDescriptions[state.source];
  if (!document.querySelector("#csv-upload").value) {
    elements.uploadStatus.textContent = "Using built-in India demo job dataset.";
  }
  if (!document.querySelector("#worldbank-upload").value) {
    elements.worldBankStatus.textContent = "Using built-in India World Bank context.";
  }
}

function updateControlsFromInputs() {
  ["aiAdoption", "reskilling", "governance"].forEach((key) => {
    const input = document.querySelector(`#${key}`);
    state.controls[key] = Number(input.value) / 100;
    setSliderLabel(key, state.controls[key]);
  });
}

function parseCsvLine(line) {
  const cells = [];
  let current = "";
  let inQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    const next = line[index + 1];

    if (char === '"' && inQuotes && next === '"') {
      current += '"';
      index += 1;
      continue;
    }

    if (char === '"') {
      inQuotes = !inQuotes;
      continue;
    }

    if (char === "," && !inQuotes) {
      cells.push(current.trim());
      current = "";
      continue;
    }

    current += char;
  }

  cells.push(current.trim());
  return cells;
}

function csvToObjects(text) {
  const lines = text
    .trim()
    .split(/\r?\n/)
    .filter((line) => line.trim());

  if (lines.length < 2) return [];

  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    return headers.reduce((acc, header, index) => {
      acc[header] = values[index] || "";
      return acc;
    }, {});
  });
}

function csvEscape(value) {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function downloadFile(name, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}

function openAuthorsModal() {
  elements.authorsModal.hidden = false;
}

function closeAuthorsModal() {
  elements.authorsModal.hidden = true;
}

function saveScenario() {
  const record = {
    name: elements.scenarioName.value.trim() || elements.scenarioLabel.textContent,
    savedAt: new Date().toISOString(),
    controls: state.controls,
    filters: state.filters,
    source: state.source,
    applyWorldBankContext: state.applyWorldBankContext
  };
  localStorage.setItem(storageKeys.savedScenario, JSON.stringify(record));
  elements.saveStatus.textContent = `Saved "${record.name}" locally.`;
}

async function loadSavedScenario() {
  const raw = localStorage.getItem(storageKeys.savedScenario);
  if (!raw) {
    elements.saveStatus.textContent = "No saved scenario found in this browser.";
    return;
  }

  const saved = JSON.parse(raw);
  state.controls = {
    aiAdoption: Number(saved.controls?.aiAdoption) || defaults.aiAdoption,
    reskilling: Number(saved.controls?.reskilling) || defaults.reskilling,
    governance: Number(saved.controls?.governance) || defaults.governance
  };
  state.filters = {
    search: saved.filters?.search || "",
    sector: saved.filters?.sector || "all"
  };
  state.source = saved.source === "onet" ? "onet" : "generic";
  state.applyWorldBankContext = saved.applyWorldBankContext !== false;

  elements.scenarioName.value = saved.name || "";
  elements.searchJobs.value = state.filters.search;
  syncInputsToState();
  await simulate();
  elements.saveStatus.textContent = `Loaded "${saved.name || "saved scenario"}".`;
}

function applyPreset(name) {
  const preset = presets[name];
  if (!preset) return;
  state.controls = { ...preset };
  if (name === "india") {
    state.source = "generic";
    state.uploadedJobs = indiaDemoJobs;
    state.worldBankRows = indiaWorldBankRows;
    state.applyWorldBankContext = true;
    elements.uploadStatus.textContent = "Loaded built-in India job sample dataset.";
    elements.worldBankStatus.textContent = "Loaded built-in India World Bank context.";
  }
  syncInputsToState();
  simulate();
}

function attachEvents() {
  ["aiAdoption", "reskilling", "governance"].forEach((key) => {
    document.querySelector(`#${key}`).addEventListener("input", async () => {
      updateControlsFromInputs();
      await simulate();
    });
  });

  document.querySelectorAll(".preset-button").forEach((button) => {
    button.addEventListener("click", () => applyPreset(button.dataset.preset));
  });

  elements.jobSource.addEventListener("change", async () => {
    state.source = elements.jobSource.value;
    elements.sourceStatus.textContent = sourceDescriptions[state.source];
    await simulate();
  });

  elements.themeMode.addEventListener("change", () => {
    applyTheme(elements.themeMode.value);
  });

  elements.authorsTrigger.addEventListener("click", openAuthorsModal);
  elements.authorsClose.addEventListener("click", closeAuthorsModal);
  elements.authorsBackdrop.addEventListener("click", closeAuthorsModal);

  elements.applyWorldBank.addEventListener("change", async () => {
    state.applyWorldBankContext = elements.applyWorldBank.checked;
    await simulate();
  });

  document.querySelector("#reset-button").addEventListener("click", async () => {
    state.controls = { ...defaults };
    state.source = "generic";
    state.applyWorldBankContext = true;
    syncInputsToState();
    state.uploadedJobs = null;
    state.worldBankRows = null;
    state.filters = { search: "", sector: "all" };
    elements.searchJobs.value = "";
    elements.scenarioName.value = "";
    document.querySelector("#csv-upload").value = "";
    document.querySelector("#worldbank-upload").value = "";
    elements.uploadStatus.textContent = "Using built-in sample jobs.";
    elements.worldBankStatus.textContent = "No World Bank context loaded.";
    elements.saveStatus.textContent = "No saved scenario yet.";
    await simulate();
  });

  document.querySelector("#csv-upload").addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    state.uploadedJobs = csvToObjects(text);
    elements.uploadStatus.textContent =
      state.uploadedJobs.length > 0
        ? `Loaded ${state.uploadedJobs.length} rows from ${file.name} using ${state.source === "onet" ? "O*NET" : "Kaggle/generic"} mode.`
        : `No valid rows found in ${file.name}; continuing with built-in jobs.`;
    await simulate();
  });

  document.querySelector("#worldbank-upload").addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    state.worldBankRows = csvToObjects(text);
    elements.worldBankStatus.textContent =
      state.worldBankRows.length > 0
        ? `Loaded ${state.worldBankRows.length} World Bank rows from ${file.name}.`
        : `No valid World Bank rows found in ${file.name}.`;
    await simulate();
  });

  document.querySelector("#export-json").addEventListener("click", () => {
    downloadFile(
      "ai-job-impact-results.json",
      JSON.stringify(
        {
          exportedAt: new Date().toISOString(),
          filters: state.filters,
          source: state.source,
          worldBankApplied: state.applyWorldBankContext,
          scenario: elements.scenarioLabel.textContent,
          results: state.results
        },
        null,
        2
      ),
      "application/json"
    );
  });

  document.querySelector("#export-csv").addEventListener("click", () => {
    const rows = [
      ["title", "sector", "automationRisk", "skillDemand", "salaryChangePct", "biasScore", "projectedSalary", "resilienceScore"],
      ...getVisibleJobs().map((job) => [
        job.title,
        job.sector,
        job.automationRisk,
        job.skillDemand,
        job.salaryChangePct,
        job.biasScore,
        job.projectedSalary,
        job.resilienceScore
      ])
    ];
    const csv = rows.map((row) => row.map(csvEscape).join(",")).join("\n");
    downloadFile("ai-job-impact-results.csv", csv, "text/csv");
  });

  [elements.compareA, elements.compareB].forEach((select) => {
    select.addEventListener("change", renderComparison);
  });

  elements.searchJobs.addEventListener("input", () => {
    state.filters.search = elements.searchJobs.value.trim();
    render();
  });

  elements.sectorFilter.addEventListener("change", () => {
    state.filters.sector = elements.sectorFilter.value;
    render();
  });

  document.querySelector("#save-scenario").addEventListener("click", saveScenario);
  document.querySelector("#load-scenario").addEventListener("click", () => {
    loadSavedScenario().catch((error) => {
      elements.saveStatus.textContent = error.message;
    });
  });

  elements.loadIndiaContext.addEventListener("click", async () => {
    state.worldBankRows = indiaWorldBankRows;
    state.applyWorldBankContext = true;
    elements.applyWorldBank.checked = true;
    elements.worldBankStatus.textContent = "Loaded built-in India World Bank context.";
    await simulate();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !elements.authorsModal.hidden) {
      closeAuthorsModal();
    }
  });
}

function hydrateSavedScenarioStatus() {
  const raw = localStorage.getItem(storageKeys.savedScenario);
  if (!raw) return;
  try {
    const saved = JSON.parse(raw);
    elements.saveStatus.textContent = `Latest saved scenario: ${saved.name || "Untitled"}.`;
  } catch {
    elements.saveStatus.textContent = "Saved scenario data could not be read.";
  }
}

function hydrateTheme() {
  const savedTheme = localStorage.getItem(storageKeys.themeMode);
  const themeMode = ["system", "light", "dark", "ocean", "sunset", "forest"].includes(savedTheme) ? savedTheme : "system";
  applyTheme(themeMode);
}

async function init() {
  hydrateTheme();
  syncInputsToState();
  attachEvents();
  hydrateSavedScenarioStatus();
  systemThemeQuery.addEventListener("change", () => {
    if (state.themeMode === "system") {
      applyTheme("system");
    }
  });
  await fetchJobs();
  await simulate();
}

init().catch((error) => {
  document.body.innerHTML = `<pre style="padding:24px;color:#7f1d1d;">${escapeHtml(error.message)}</pre>`;
});
