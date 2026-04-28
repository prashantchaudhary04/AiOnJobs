const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const DEFAULT_PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");

const defaultJobs = [
  {
    id: "data-analyst",
    title: "Data Analyst",
    sector: "Technology",
    baseSalary: 72000,
    automationExposure: 0.66,
    reskillingMobility: 0.81,
    governanceSensitivity: 0.44,
    biasExposure: 0.4,
    aiComplementarity: 0.76,
    coreSkills: ["SQL", "Data Visualization", "Python", "Prompt Evaluation"]
  },
  {
    id: "customer-support",
    title: "Customer Support Specialist",
    sector: "Services",
    baseSalary: 44000,
    automationExposure: 0.74,
    reskillingMobility: 0.63,
    governanceSensitivity: 0.49,
    biasExposure: 0.58,
    aiComplementarity: 0.45,
    coreSkills: ["Communication", "CRM Tools", "Workflow Design", "Escalation Handling"]
  },
  {
    id: "registered-nurse",
    title: "Registered Nurse",
    sector: "Healthcare",
    baseSalary: 79000,
    automationExposure: 0.29,
    reskillingMobility: 0.71,
    governanceSensitivity: 0.38,
    biasExposure: 0.46,
    aiComplementarity: 0.67,
    coreSkills: ["Patient Care", "Clinical Judgment", "Digital Records", "Care Coordination"]
  },
  {
    id: "financial-analyst",
    title: "Financial Analyst",
    sector: "Finance",
    baseSalary: 88000,
    automationExposure: 0.61,
    reskillingMobility: 0.77,
    governanceSensitivity: 0.46,
    biasExposure: 0.43,
    aiComplementarity: 0.73,
    coreSkills: ["Forecasting", "Modeling", "Excel", "AI-Assisted Research"]
  },
  {
    id: "ux-designer",
    title: "UX Designer",
    sector: "Creative Tech",
    baseSalary: 93000,
    automationExposure: 0.48,
    reskillingMobility: 0.79,
    governanceSensitivity: 0.41,
    biasExposure: 0.36,
    aiComplementarity: 0.8,
    coreSkills: ["User Research", "Design Systems", "Prototyping", "Human-Centered AI"]
  },
  {
    id: "warehouse-associate",
    title: "Warehouse Associate",
    sector: "Logistics",
    baseSalary: 39000,
    automationExposure: 0.79,
    reskillingMobility: 0.52,
    governanceSensitivity: 0.51,
    biasExposure: 0.5,
    aiComplementarity: 0.33,
    coreSkills: ["Inventory Ops", "Safety", "Scanning Systems", "Process Adaptability"]
  },
  {
    id: "teacher",
    title: "Secondary Teacher",
    sector: "Education",
    baseSalary: 58000,
    automationExposure: 0.31,
    reskillingMobility: 0.74,
    governanceSensitivity: 0.35,
    biasExposure: 0.39,
    aiComplementarity: 0.71,
    coreSkills: ["Curriculum Design", "Coaching", "Assessment", "AI Literacy"]
  },
  {
    id: "marketing-manager",
    title: "Marketing Manager",
    sector: "Business",
    baseSalary: 97000,
    automationExposure: 0.57,
    reskillingMobility: 0.76,
    governanceSensitivity: 0.42,
    biasExposure: 0.37,
    aiComplementarity: 0.82,
    coreSkills: ["Campaign Strategy", "Analytics", "Content Systems", "Growth Experimentation"]
  }
];

const sourceDefinitions = [
  {
    id: "generic",
    label: "Kaggle / Generic Jobs CSV",
    description: "Use job-level CSVs from Kaggle or your own data with flexible column matching."
  },
  {
    id: "onet",
    label: "O*NET Occupation Export",
    description: "Use occupation-level exports with fields like O*NET-SOC code, title, job zone, and skills."
  },
  {
    id: "worldbank",
    label: "World Bank Indicators",
    description: "Use indicator CSVs as macro context that adjusts adoption, reskilling, and governance."
  }
];

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store"
  });
  res.end(body);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function normalizeNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function slugify(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "custom-job";
}

function getRowValue(row, aliases) {
  const lookup = Object.entries(row || {}).reduce((acc, [key, value]) => {
    acc[key.trim().toLowerCase()] = value;
    return acc;
  }, {});

  for (const alias of aliases) {
    const value = lookup[alias.toLowerCase()];
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      return value;
    }
  }

  return undefined;
}

function parseSkills(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }

  return String(value || "")
    .split(/[|,;]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function inferSector(title, fallback = "Custom") {
  const value = String(title || "").toLowerCase();
  if (!value) return fallback;
  if (/(nurse|doctor|medical|clinical|health)/.test(value)) return "Healthcare";
  if (/(teacher|professor|education|curriculum)/.test(value)) return "Education";
  if (/(analyst|developer|engineer|data|software|ux|product)/.test(value)) return "Technology";
  if (/(finance|account|audit|bank|investment)/.test(value)) return "Finance";
  if (/(support|service|sales|call center|operations)/.test(value)) return "Services";
  if (/(warehouse|supply|logistics|transport|manufacturing)/.test(value)) return "Logistics";
  if (/(marketing|brand|content|creative|design)/.test(value)) return "Business";
  return fallback;
}

function inferMetricsFromTitle(title, sector) {
  const value = String(title || "").toLowerCase();
  const sectorValue = String(sector || "").toLowerCase();
  let automationExposure = 0.52;
  let reskillingMobility = 0.62;
  let governanceSensitivity = 0.45;
  let biasExposure = 0.42;
  let aiComplementarity = 0.6;

  if (/(support|clerk|assistant|entry|admin|cashier)/.test(value)) automationExposure += 0.18;
  if (/(warehouse|operator|assembly|processing)/.test(value)) automationExposure += 0.22;
  if (/(teacher|nurse|therap|social|care)/.test(value)) automationExposure -= 0.16;
  if (/(data|analyst|developer|engineer|scientist|designer|product)/.test(value)) aiComplementarity += 0.17;
  if (/(manager|lead|director|consultant)/.test(value)) reskillingMobility += 0.12;
  if (/(recruit|hr|talent|hiring)/.test(value)) biasExposure += 0.14;
  if (/(public|gov|legal|compliance|policy)/.test(value)) governanceSensitivity += 0.12;

  if (sectorValue === "healthcare" || sectorValue === "education") aiComplementarity += 0.08;
  if (sectorValue === "logistics") automationExposure += 0.1;
  if (sectorValue === "technology") reskillingMobility += 0.1;

  return {
    automationExposure: clamp(automationExposure, 0.15, 0.92),
    reskillingMobility: clamp(reskillingMobility, 0.35, 0.92),
    governanceSensitivity: clamp(governanceSensitivity, 0.25, 0.85),
    biasExposure: clamp(biasExposure, 0.2, 0.82),
    aiComplementarity: clamp(aiComplementarity, 0.25, 0.92)
  };
}

function buildJobRecord(row, index, overrides = {}) {
  const title =
    overrides.title ||
    getRowValue(row, ["title", "job", "job_title", "role", "occupation", "occupation title", "title_english"]) ||
    `Custom Job ${index + 1}`;
  const sector =
    overrides.sector ||
    getRowValue(row, ["sector", "industry", "category", "job_family", "career_cluster"]) ||
    inferSector(title, "Custom");
  const salary =
    overrides.baseSalary ??
    normalizeNumber(
      getRowValue(row, [
        "basesalary",
        "base salary",
        "salary",
        "salary_usd",
        "salary_in_usd",
        "avg_salary_usd",
        "mean annual wage",
        "annual wage",
        "annual_salary"
      ]),
      60000
    );
  const skillsField =
    overrides.skills ||
    getRowValue(row, ["coreskills", "core skills", "skills", "technology skills", "knowledge", "top_skills"]);
  const inferred = inferMetricsFromTitle(title, sector);

  return {
    id: `${slugify(title)}-${index + 1}`,
    title,
    sector,
    baseSalary: salary,
    automationExposure: clamp(normalizeNumber(overrides.automationExposure, inferred.automationExposure), 0, 1),
    reskillingMobility: clamp(normalizeNumber(overrides.reskillingMobility, inferred.reskillingMobility), 0, 1),
    governanceSensitivity: clamp(normalizeNumber(overrides.governanceSensitivity, inferred.governanceSensitivity), 0, 1),
    biasExposure: clamp(normalizeNumber(overrides.biasExposure, inferred.biasExposure), 0, 1),
    aiComplementarity: clamp(normalizeNumber(overrides.aiComplementarity, inferred.aiComplementarity), 0, 1),
    coreSkills: parseSkills(skillsField).length ? parseSkills(skillsField) : ["Adaptability", "AI Literacy", "Domain Expertise"]
  };
}

function parseGenericJobs(rows) {
  if (!Array.isArray(rows) || rows.length === 0) {
    return { jobs: defaultJobs, notes: ["Using built-in sample jobs."], normalizedFrom: "sample" };
  }

  const jobs = rows.map((row, index) => {
    const title = getRowValue(row, ["title", "job", "job_title", "role", "occupation", "position"]);
    const sector = getRowValue(row, ["sector", "industry", "category"]) || inferSector(title, "Custom");
    return buildJobRecord(row, index, {
      title,
      sector,
      baseSalary: normalizeNumber(
        getRowValue(row, ["salary_in_usd", "salary_usd", "avg_salary_usd", "salary", "annual_salary", "base salary"]),
        60000
      ),
      automationExposure: getRowValue(row, ["automationexposure", "automation exposure", "automation_risk", "risk_score"]),
      reskillingMobility: getRowValue(row, ["reskillingmobility", "reskilling mobility", "mobility_score", "learning_score"]),
      governanceSensitivity: getRowValue(row, ["governancesensitivity", "governance sensitivity", "compliance_score"]),
      biasExposure: getRowValue(row, ["biasexposure", "bias exposure", "fairness_risk"]),
      aiComplementarity: getRowValue(row, ["aicomplementarity", "ai complementarity", "augmentation_score", "ai_fit"]),
      skills: getRowValue(row, ["skills", "top_skills", "core_skills"])
    });
  });

  return {
    jobs: jobs.filter((job) => job.title),
    notes: ["Normalized flexible Kaggle-style job columns into the dashboard schema."],
    normalizedFrom: "generic"
  };
}

function parseOnetJobs(rows) {
  if (!Array.isArray(rows) || rows.length === 0) {
    return { jobs: defaultJobs, notes: ["No O*NET rows found. Using built-in jobs instead."], normalizedFrom: "sample" };
  }

  const jobs = rows.map((row, index) => {
    const title = getRowValue(row, ["title", "occupation title", "onet title", "alternate title"]);
    const jobZone = normalizeNumber(getRowValue(row, ["job zone", "job_zone", "jobzone"]), 2);
    const zoneFactor = clamp(jobZone / 5, 0.2, 1);
    const techSkills = parseSkills(getRowValue(row, ["technology skills", "skills", "knowledge"]));
    const wage = normalizeNumber(getRowValue(row, ["annual salary", "mean annual wage", "wages annual", "salary"]), 68000);

    return buildJobRecord(row, index, {
      title,
      sector: getRowValue(row, ["sector", "career cluster"]) || inferSector(title, "O*NET"),
      baseSalary: wage,
      automationExposure:
        getRowValue(row, ["automationexposure", "automation exposure"]) ??
        clamp(0.72 - zoneFactor * 0.26, 0.2, 0.82),
      reskillingMobility:
        getRowValue(row, ["reskillingmobility", "reskilling mobility"]) ??
        clamp(0.34 + zoneFactor * 0.5, 0.35, 0.9),
      governanceSensitivity:
        getRowValue(row, ["governancesensitivity", "governance sensitivity"]) ??
        clamp(0.32 + (techSkills.length ? 0.08 : 0) + (jobZone >= 4 ? 0.07 : 0), 0.28, 0.82),
      biasExposure:
        getRowValue(row, ["biasexposure", "bias exposure"]) ??
        clamp(0.28 + (/(recruit|sales|service|support)/i.test(title || "") ? 0.18 : 0.08), 0.2, 0.78),
      aiComplementarity:
        getRowValue(row, ["aicomplementarity", "ai complementarity"]) ??
        clamp(0.36 + zoneFactor * 0.35 + Math.min(techSkills.length, 6) * 0.03, 0.25, 0.92),
      skills: techSkills.length ? techSkills : getRowValue(row, ["skills", "knowledge"])
    });
  });

  return {
    jobs: jobs.filter((job) => job.title),
    notes: [
      "Mapped O*NET occupation titles and job zones into simulation inputs.",
      "O*NET is the U.S. Department of Labor's primary occupational information system."
    ],
    normalizedFrom: "onet"
  };
}

function normalizeIndicatorValue(name, code, value) {
  const label = `${name || ""} ${code || ""}`.toLowerCase();

  if (/(internet|mobile|broadband|subscriptions|individuals using the internet|high-technology exports|research and development|secure internet)/.test(label)) {
    const normalized = value > 100 ? clamp(value / 200, 0, 1) : clamp(value / 100, 0, 1);
    return { category: "aiAdoption", normalized };
  }

  if (/(school enrollment|education|human capital|learning|tertiary|secondary|training)/.test(label)) {
    const normalized = value > 10 ? clamp(value / 100, 0, 1) : clamp(value / 10, 0, 1);
    return { category: "reskilling", normalized };
  }

  if (/(government effectiveness|regulatory quality|rule of law|control of corruption|voice and accountability|governance)/.test(label)) {
    const normalized = value >= -2.5 && value <= 2.5 ? clamp((value + 2.5) / 5, 0, 1) : clamp(value / 100, 0, 1);
    return { category: "governance", normalized };
  }

  return null;
}

function extractWorldBankObservations(rows) {
  const observations = [];

  rows.forEach((row) => {
    const indicatorName = getRowValue(row, ["indicator name", "indicator_name", "series name", "indicator"]);
    const indicatorCode = getRowValue(row, ["indicator code", "indicator_code", "series code"]);
    const country = getRowValue(row, ["country name", "country_name", "economy", "country"]);
    const explicitYear = getRowValue(row, ["year", "time"]);
    const explicitValue = getRowValue(row, ["value", "obs_value"]);

    if (explicitValue !== undefined && explicitYear !== undefined) {
      const numeric = Number(explicitValue);
      if (Number.isFinite(numeric)) {
        observations.push({
          country,
          indicatorName,
          indicatorCode,
          year: String(explicitYear),
          value: numeric
        });
      }
      return;
    }

    Object.entries(row).forEach(([key, rawValue]) => {
      if (/^(19|20)\d{2}$/.test(String(key).trim())) {
        const numeric = Number(rawValue);
        if (Number.isFinite(numeric)) {
          observations.push({
            country,
            indicatorName,
            indicatorCode,
            year: String(key).trim(),
            value: numeric
          });
        }
      }
    });
  });

  return observations;
}

function parseWorldBankContext(rows) {
  if (!Array.isArray(rows) || rows.length === 0) {
    return {
      matched: false,
      suggestedControls: null,
      notes: ["No World Bank context uploaded."],
      country: null,
      indicatorCount: 0
    };
  }

  const observations = extractWorldBankObservations(rows);
  const latestByIndicator = new Map();

  observations.forEach((observation) => {
    const key = `${observation.indicatorName || ""}|${observation.indicatorCode || ""}|${observation.country || ""}`;
    const existing = latestByIndicator.get(key);
    if (!existing || Number(observation.year) > Number(existing.year)) {
      latestByIndicator.set(key, observation);
    }
  });

  const buckets = {
    aiAdoption: [],
    reskilling: [],
    governance: []
  };

  let country = null;
  let latestYear = null;

  latestByIndicator.forEach((entry) => {
    const match = normalizeIndicatorValue(entry.indicatorName, entry.indicatorCode, entry.value);
    if (!match) return;
    buckets[match.category].push({
      ...entry,
      normalized: match.normalized
    });
    country = country || entry.country || null;
    latestYear = !latestYear || Number(entry.year) > Number(latestYear) ? entry.year : latestYear;
  });

  const average = (items, fallback) =>
    items.length ? items.reduce((sum, item) => sum + item.normalized, 0) / items.length : fallback;

  const suggestedControls = {
    aiAdoption: Number(average(buckets.aiAdoption, 0.58).toFixed(2)),
    reskilling: Number(average(buckets.reskilling, 0.52).toFixed(2)),
    governance: Number(average(buckets.governance, 0.47).toFixed(2))
  };

  const matched = buckets.aiAdoption.length + buckets.reskilling.length + buckets.governance.length > 0;
  const notes = matched
    ? [
        `World Bank context matched ${buckets.aiAdoption.length + buckets.reskilling.length + buckets.governance.length} indicators${country ? ` for ${country}` : ""}.`,
        "World Bank data is used as macro context, not as job-level occupations."
      ]
    : ["No recognizable World Bank indicators were matched to AI adoption, reskilling, or governance."];

  return {
    matched,
    suggestedControls,
    notes,
    country,
    latestYear,
    indicatorCount: observations.length,
    matchedIndicators: {
      aiAdoption: buckets.aiAdoption.slice(0, 4),
      reskilling: buckets.reskilling.slice(0, 4),
      governance: buckets.governance.slice(0, 4)
    }
  };
}

function parseJobDataset(source, rows) {
  if (source === "onet") return parseOnetJobs(rows);
  return parseGenericJobs(rows);
}

function blendControls(base, suggested) {
  if (!suggested) return base;
  return {
    aiAdoption: Number((base.aiAdoption * 0.45 + suggested.aiAdoption * 0.55).toFixed(2)),
    reskilling: Number((base.reskilling * 0.45 + suggested.reskilling * 0.55).toFixed(2)),
    governance: Number((base.governance * 0.45 + suggested.governance * 0.55).toFixed(2))
  };
}

function scoreSkillDemand(job, controls) {
  const aiBoost = controls.aiAdoption * (0.45 + job.aiComplementarity * 0.55);
  const reskillingBoost = controls.reskilling * (0.35 + job.reskillingMobility * 0.4);
  const automationDrag = controls.aiAdoption * job.automationExposure * 0.22;
  return clamp(45 + (aiBoost + reskillingBoost - automationDrag) * 55, 0, 100);
}

function scoreAutomationRisk(job, controls) {
  const rawRisk =
    job.automationExposure * (0.52 + controls.aiAdoption * 0.9) -
    controls.reskilling * (0.25 + job.reskillingMobility * 0.28) -
    controls.governance * 0.08;

  return clamp(rawRisk * 100, 4, 98);
}

function scoreBias(job, controls) {
  const biasPressure = controls.aiAdoption * (0.42 + job.biasExposure * 0.42);
  const governanceRelief = controls.governance * (0.45 + job.governanceSensitivity * 0.35);
  const reskillingRelief = controls.reskilling * 0.12;
  return clamp((0.16 + biasPressure - governanceRelief - reskillingRelief) * 100, 1, 95);
}

function scoreSalary(job, controls, automationRisk, skillDemand) {
  const complementBonus = controls.aiAdoption * job.aiComplementarity * 0.11;
  const reskillingBonus = controls.reskilling * job.reskillingMobility * 0.14;
  const automationPenalty = (automationRisk / 100) * 0.16;
  const demandBonus = (skillDemand / 100) * 0.1;
  const netChangeRate = complementBonus + reskillingBonus + demandBonus - automationPenalty - 0.04;
  const changePct = clamp(netChangeRate * 100, -24, 28);
  const projectedSalary = Math.round(job.baseSalary * (1 + changePct / 100));
  return { changePct, projectedSalary };
}

function summarize(job, automationRisk, skillDemand, salaryChange, biasScore) {
  if (automationRisk > 65 && salaryChange.changePct < 0) {
    return `${job.title} is highly exposed to workflow automation unless reskilling efforts increase.`;
  }
  if (skillDemand > 72 && salaryChange.changePct > 8) {
    return `${job.title} benefits from AI augmentation, with strong upside for hybrid digital skills.`;
  }
  if (biasScore > 45) {
    return `${job.title} shows elevated hiring fairness risk, making governance safeguards especially important.`;
  }
  return `${job.title} remains relatively resilient if workers keep pace with tool adoption and skill shifts.`;
}

function topSkills(job, controls) {
  const additions = [];
  if (controls.aiAdoption > 0.55) additions.push("AI Workflow Design");
  if (controls.reskilling > 0.45) additions.push("Continuous Learning");
  if (controls.governance > 0.5) additions.push("Responsible AI");
  return [...job.coreSkills, ...additions].slice(0, 5);
}

function simulateJobs(controls, jobs, datasetMeta = {}) {
  const results = jobs.map((job) => {
    const automationRisk = scoreAutomationRisk(job, controls);
    const skillDemand = scoreSkillDemand(job, controls);
    const biasScore = scoreBias(job, controls);
    const salaryChange = scoreSalary(job, controls, automationRisk, skillDemand);

    return {
      ...job,
      automationRisk: Math.round(automationRisk),
      skillDemand: Math.round(skillDemand),
      biasScore: Math.round(biasScore),
      salaryChangePct: Number(salaryChange.changePct.toFixed(1)),
      projectedSalary: salaryChange.projectedSalary,
      resilienceScore: Math.round(clamp(100 - automationRisk * 0.55 + skillDemand * 0.35 - biasScore * 0.15, 0, 100)),
      keySkills: topSkills(job, controls),
      summary: summarize(job, automationRisk, skillDemand, salaryChange, biasScore)
    };
  });

  const totals = results.reduce(
    (acc, job) => {
      acc.avgAutomationRisk += job.automationRisk;
      acc.avgSkillDemand += job.skillDemand;
      acc.avgBiasScore += job.biasScore;
      acc.avgSalaryChange += job.salaryChangePct;
      return acc;
    },
    { avgAutomationRisk: 0, avgSkillDemand: 0, avgBiasScore: 0, avgSalaryChange: 0 }
  );

  const count = results.length || 1;
  const rankings = {
    mostAtRisk: [...results].sort((a, b) => b.automationRisk - a.automationRisk).slice(0, 3),
    mostResilient: [...results].sort((a, b) => b.resilienceScore - a.resilienceScore).slice(0, 3),
    strongestSalaryGrowth: [...results].sort((a, b) => b.salaryChangePct - a.salaryChangePct).slice(0, 3)
  };

  return {
    controls,
    jobs: results,
    summary: {
      avgAutomationRisk: Math.round(totals.avgAutomationRisk / count),
      avgSkillDemand: Math.round(totals.avgSkillDemand / count),
      avgBiasScore: Math.round(totals.avgBiasScore / count),
      avgSalaryChange: Number((totals.avgSalaryChange / count).toFixed(1)),
      insight:
        controls.aiAdoption > 0.7 && controls.reskilling < 0.4
          ? "Rapid AI adoption without matching reskilling creates the sharpest job disruption."
          : controls.governance > 0.65
            ? "Strong governance meaningfully reduces hiring bias and stabilizes workforce transition."
            : "Balanced investment in AI and worker adaptation creates the healthiest labor-market outcomes."
    },
    rankings,
    dataset: datasetMeta
  };
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 2_500_000) {
        reject(new Error("Request body too large."));
        req.destroy();
      }
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

function getContentType(filePath) {
  const extension = path.extname(filePath).toLowerCase();
  const types = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml"
  };

  return types[extension] || "application/octet-stream";
}

function serveStatic(req, res, pathname) {
  const safePath = pathname === "/" ? "/index.html" : pathname;
  const resolvedPath = path.normalize(path.join(PUBLIC_DIR, safePath));

  if (!resolvedPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(resolvedPath, (error, data) => {
    if (error) {
      res.writeHead(error.code === "ENOENT" ? 404 : 500);
      res.end(error.code === "ENOENT" ? "Not found" : "Server error");
      return;
    }

    res.writeHead(200, {
      "Content-Type": getContentType(resolvedPath),
      "Cache-Control": "no-store"
    });
    res.end(data);
  });
}

async function handleApi(req, res, pathname) {
  if (req.method === "GET" && pathname === "/api/jobs") {
    sendJson(res, 200, { jobs: defaultJobs });
    return;
  }

  if (req.method === "GET" && pathname === "/api/sources") {
    sendJson(res, 200, {
      sources: sourceDefinitions,
      notes: [
        "Kaggle support is flexible because Kaggle schemas vary by dataset.",
        "O*NET support targets occupation-level exports such as title, job zone, wage, and skills.",
        "World Bank support uses indicators as macro context instead of job rows."
      ]
    });
    return;
  }

  if (req.method === "POST" && pathname === "/api/simulate") {
    try {
      const rawBody = await readBody(req);
      const payload = rawBody ? JSON.parse(rawBody) : {};
      const manualControls = {
        aiAdoption: clamp(normalizeNumber(payload.controls?.aiAdoption, 0.58), 0, 1),
        reskilling: clamp(normalizeNumber(payload.controls?.reskilling, 0.52), 0, 1),
        governance: clamp(normalizeNumber(payload.controls?.governance, 0.47), 0, 1)
      };
      const source = payload.source === "onet" ? "onet" : "generic";
      const jobDataset = parseJobDataset(source, payload.jobs);
      const worldBankContext = parseWorldBankContext(payload.worldBankRows);
      const effectiveControls =
        payload.applyWorldBankContext && worldBankContext.matched
          ? blendControls(manualControls, worldBankContext.suggestedControls)
          : manualControls;

      sendJson(
        res,
        200,
        simulateJobs(effectiveControls, jobDataset.jobs, {
          jobSource: source,
          notes: [...jobDataset.notes, ...worldBankContext.notes],
          normalizedJobCount: jobDataset.jobs.length,
          worldBankContext,
          manualControls,
          effectiveControls
        })
      );
    } catch (error) {
      sendJson(res, 400, { error: error.message || "Invalid request payload." });
    }
    return;
  }

  sendJson(res, 404, { error: "API route not found." });
}

const server = http.createServer((req, res) => {
  const requestUrl = new URL(req.url, `http://${req.headers.host}`);

  if (requestUrl.pathname.startsWith("/api/")) {
    handleApi(req, res, requestUrl.pathname);
    return;
  }

  serveStatic(req, res, requestUrl.pathname);
});

function startServer(preferredPort, attemptsLeft = 10) {
  const onError = (error) => {
    server.off("listening", onListening);

    if (error.code === "EADDRINUSE" && attemptsLeft > 0) {
      console.warn(`Port ${preferredPort} is busy. Trying port ${preferredPort + 1}...`);
      startServer(preferredPort + 1, attemptsLeft - 1);
      return;
    }

    throw error;
  };

  const onListening = () => {
    server.off("error", onError);
    const address = server.address();
    const activePort = typeof address === "object" && address ? address.port : preferredPort;
    console.log(`AI Job Impact Lab v2 is running at http://localhost:${activePort}`);
  };

  server.once("error", onError);
  server.once("listening", onListening);
  server.listen(preferredPort);
}

startServer(DEFAULT_PORT);
