const pptxgen = require("pptxgenjs");
const path = require("path");

const pptx = new pptxgen();
pptx.layout = "LAYOUT_WIDE";
pptx.author = "OpenAI Codex";
pptx.company = "OpenAI";
pptx.subject = "AI Job Impact Lab v2";
pptx.title = "AI Job Impact Lab v2 Presentation";
pptx.lang = "en-US";
pptx.theme = {
  headFontFace: "Aptos Display",
  bodyFontFace: "Aptos",
  lang: "en-US"
};

const colors = {
  ink: "132221",
  muted: "5F6F6D",
  cream: "FCF7F1",
  sand: "EFE6DB",
  teal: "0D9488",
  orange: "F97316",
  dark: "0F172A",
  line: "D9D4CC",
  white: "FFFFFF",
  softTeal: "D9F4F1",
  softOrange: "FCE6D5",
  softBlue: "E7EEF8"
};

function addBackground(slide, accent = colors.teal) {
  slide.background = { color: colors.cream };
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.333,
    h: 7.5,
    fill: { color: colors.cream },
    line: { color: colors.cream }
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.16,
    fill: { color: accent },
    line: { color: accent }
  });
}

function addTitle(slide, title, subtitle) {
  slide.addText(title, {
    x: 0.6, y: 0.45, w: 9.6, h: 0.45,
    fontFace: "Aptos Display", fontSize: 24, bold: true, color: colors.ink
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.6, y: 0.92, w: 11.7, h: 0.3,
      fontSize: 10.5, color: colors.muted
    });
  }
}

function addFooter(slide, index) {
  slide.addText(`AI Job Impact Lab v2`, {
    x: 0.6, y: 7.1, w: 2.8, h: 0.18,
    fontSize: 8, color: colors.muted
  });
  slide.addText(String(index), {
    x: 12.4, y: 7.06, w: 0.3, h: 0.18,
    align: "right", fontSize: 8, color: colors.muted
  });
}

function addBullets(slide, items, opts = {}) {
  const x = opts.x ?? 0.85;
  const y = opts.y ?? 1.45;
  const w = opts.w ?? 5.8;
  const h = opts.h ?? 4.8;
  const runs = [];
  items.forEach((item) => {
    runs.push({
      text: item,
      options: {
        bullet: { indent: 16 },
        breakLine: true,
        hanging: 2
      }
    });
  });
  slide.addText(runs, {
    x, y, w, h,
    fontSize: opts.fontSize ?? 18,
    color: colors.ink,
    paraSpaceAfterPt: 10,
    valign: "top"
  });
}

function addCard(slide, x, y, w, h, title, body, fill = colors.white) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    rectRadius: 0.08,
    fill: { color: fill },
    line: { color: colors.line, pt: 1 }
  });
  slide.addText(title, {
    x: x + 0.18, y: y + 0.12, w: w - 0.3, h: 0.28,
    fontSize: 15, bold: true, color: colors.ink
  });
  slide.addText(body, {
    x: x + 0.18, y: y + 0.45, w: w - 0.3, h: h - 0.55,
    fontSize: 10.5, color: colors.muted, breakLine: false, valign: "top"
  });
}

function addFlowBox(slide, x, y, w, h, text, fill = colors.white) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    rectRadius: 0.06,
    fill: { color: fill },
    line: { color: colors.teal, pt: 1.5 }
  });
  slide.addText(text, {
    x: x + 0.06, y: y + 0.09, w: w - 0.12, h: h - 0.18,
    align: "center", valign: "mid", fontSize: 12, bold: true, color: colors.ink
  });
}

function addArrow(slide, x, y, w, h) {
  slide.addShape(pptx.ShapeType.chevron, {
    x, y, w, h,
    fill: { color: colors.orange },
    line: { color: colors.orange, pt: 1 }
  });
}

function addTable(slide, rows, x, y, w, colWs) {
  slide.addTable(rows, {
    x, y, w,
    colW: colWs,
    border: { type: "solid", pt: 1, color: colors.line },
    fill: colors.white,
    color: colors.ink,
    fontSize: 10,
    margin: 0.06,
    rowH: 0.34,
    autoFit: false
  });
}

const slides = [];

function newSlide() {
  const slide = pptx.addSlide();
  slides.push(slide);
  addBackground(slide);
  return slide;
}

// 1 Title
{
  const s = newSlide();
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.7, y: 1.1, w: 6.4, h: 4.9,
    fill: { color: colors.white }, line: { color: colors.line, pt: 1.2 }
  });
  s.addText("AI Job Impact Lab v2", {
    x: 1.0, y: 1.7, w: 5.6, h: 0.6,
    fontFace: "Aptos Display", fontSize: 27, bold: true, color: colors.ink
  });
  s.addText("Interactive full-stack dashboard to simulate how AI affects jobs, skills, salaries, and hiring fairness.", {
    x: 1.0, y: 2.5, w: 5.6, h: 1.0,
    fontSize: 16, color: colors.muted
  });
  s.addText("Prepared for project presentation", {
    x: 1.0, y: 4.0, w: 3.0, h: 0.3,
    fontSize: 12, color: colors.teal, bold: true
  });
  addCard(s, 7.7, 1.25, 4.75, 1.2, "Core Focus", "Automation risk, future skills, salary movement, and hiring bias under different AI scenarios.", colors.softTeal);
  addCard(s, 7.7, 2.7, 4.75, 1.2, "Tech Stack", "Frontend: HTML, CSS, JavaScript\nBackend: Node.js\nSimulation API: /api/simulate", colors.softOrange);
  addCard(s, 7.7, 4.15, 4.75, 1.2, "Data Support", "Built-in India demo, Kaggle/generic CSVs, O*NET occupation exports, and World Bank context.", colors.softBlue);
  addFooter(s, 1);
}

// 2 Agenda
{
  const s = newSlide();
  addTitle(s, "Agenda", "Presentation roadmap");
  addBullets(s, [
    "Problem statement and project objective",
    "System architecture and workflow",
    "Main features and supported datasets",
    "Simulation model and preprocessing logic",
    "Diagrams: workflow, class, and E-R",
    "Results, advantages, and future scope"
  ], { x: 0.95, y: 1.55, w: 6.2, h: 4.8, fontSize: 20 });
  addCard(s, 7.5, 1.6, 4.8, 3.8, "Why this project matters", "Organizations are adopting AI rapidly, but its effects on workers are uneven. This project helps visualize disruption, reskilling opportunities, and fairness implications in one place.", colors.white);
  addFooter(s, 2);
}

// 3 Problem
{
  const s = newSlide();
  addTitle(s, "Problem Statement", "Why the project was built");
  addCard(s, 0.8, 1.45, 3.9, 2.2, "Challenge", "AI adoption is changing work patterns, but most people cannot easily analyze how specific jobs, skills, and salaries will be affected.", colors.softOrange);
  addCard(s, 4.9, 1.45, 3.7, 2.2, "Gap", "Existing information is scattered across job datasets, occupational databases, and macroeconomic indicators, making interpretation difficult.", colors.softTeal);
  addCard(s, 8.8, 1.45, 3.7, 2.2, "Need", "A single dashboard is needed to combine data, simulate scenarios, and present practical insights interactively.", colors.softBlue);
  addBullets(s, [
    "Automation can increase displacement risk for routine jobs.",
    "Reskilling can reduce risk and improve workforce mobility.",
    "Governance can reduce bias in AI-assisted hiring systems."
  ], { x: 1.0, y: 4.3, w: 11.2, h: 1.8, fontSize: 18 });
  addFooter(s, 3);
}

// 4 Objective
{
  const s = newSlide();
  addTitle(s, "Project Objective", "What the system aims to achieve");
  addBullets(s, [
    "Build an interactive full-stack dashboard to simulate AI impact on the job market.",
    "Allow users to adjust AI adoption, reskilling, and governance in real time.",
    "Show job-level outcomes for automation risk, skill demand, salary change, and hiring bias.",
    "Support flexible datasets from built-in demo data, Kaggle-style CSVs, O*NET exports, and World Bank context."
  ], { x: 0.9, y: 1.5, w: 7.0, h: 4.8, fontSize: 18 });
  addCard(s, 8.3, 1.65, 3.7, 4.2, "Expected Outcome", "A decision-support tool that helps students, researchers, and policymakers explore possible labor-market outcomes under different AI scenarios.", colors.white);
  addFooter(s, 4);
}

// 5 Architecture
{
  const s = newSlide();
  addTitle(s, "System Architecture", "High-level full-stack structure");
  addFlowBox(s, 1.0, 2.1, 2.2, 0.9, "Frontend Dashboard\nHTML + CSS + JS", colors.white);
  addArrow(s, 3.45, 2.33, 0.45, 0.38);
  addFlowBox(s, 4.1, 2.1, 2.2, 0.9, "Node.js Server\nAPI + Static Files", colors.white);
  addArrow(s, 6.55, 2.33, 0.45, 0.38);
  addFlowBox(s, 7.2, 2.1, 2.4, 0.9, "Simulation Engine\nRisk + Skills + Salary + Bias", colors.white);
  addArrow(s, 9.9, 2.33, 0.45, 0.38);
  addFlowBox(s, 10.55, 2.1, 1.9, 0.9, "Results\nCharts + Table", colors.white);
  addCard(s, 1.0, 4.1, 2.8, 1.45, "Frontend responsibilities", "Handles UI, theme mode, search/filtering, comparisons, uploads, exports, and live rendering.", colors.softTeal);
  addCard(s, 4.2, 4.1, 2.8, 1.45, "Backend responsibilities", "Serves the dashboard, normalizes datasets, applies World Bank context, and computes scenario outputs.", colors.softOrange);
  addCard(s, 7.4, 4.1, 4.0, 1.45, "Data flow", "User input -> preprocessing -> simulation API -> computed results -> dashboard insights.", colors.softBlue);
  addFooter(s, 5);
}

// 6 Workflow
{
  const s = newSlide();
  addTitle(s, "Workflow Diagram", "Main operational flow of the project");
  addFlowBox(s, 0.8, 2.0, 1.7, 0.78, "Open\nDashboard", colors.white);
  addArrow(s, 2.7, 2.2, 0.35, 0.28);
  addFlowBox(s, 3.15, 2.0, 1.9, 0.78, "Choose\nData Source", colors.white);
  addArrow(s, 5.25, 2.2, 0.35, 0.28);
  addFlowBox(s, 5.7, 2.0, 2.2, 0.78, "Preprocess &\nNormalize Data", colors.white);
  addArrow(s, 8.15, 2.2, 0.35, 0.28);
  addFlowBox(s, 8.6, 2.0, 1.8, 0.78, "Adjust\nControls", colors.white);
  addArrow(s, 10.65, 2.2, 0.35, 0.28);
  addFlowBox(s, 11.1, 2.0, 1.45, 0.78, "Run\nSimulation", colors.white);
  addFlowBox(s, 2.0, 4.1, 2.2, 0.78, "Generate Risk,\nSkills, Salary,\nBias Results", colors.softTeal);
  addFlowBox(s, 5.4, 4.1, 2.3, 0.78, "Display Charts,\nTable & Comparison", colors.softOrange);
  addFlowBox(s, 8.8, 4.1, 2.0, 0.78, "Export or\nSave Results", colors.softBlue);
  addArrow(s, 11.75, 2.95, 0.32, 0.9);
  addArrow(s, 4.35, 4.32, 0.45, 0.28);
  addArrow(s, 7.8, 4.32, 0.45, 0.28);
  addTextNote(s, "The system accepts different data sources, converts them into a common format, applies user controls, and then generates interactive outcomes for analysis.");
  addFooter(s, 6);
}

function addTextNote(slide, text) {
  slide.addText(text, {
    x: 1.0, y: 5.75, w: 11.1, h: 0.85,
    fontSize: 12, color: colors.muted, italic: true, align: "center"
  });
}

// 7 Features
{
  const s = newSlide();
  addTitle(s, "Key Features", "Main capabilities of the dashboard");
  const features = [
    ["Interactive controls", "Adjust AI adoption, reskilling, and governance in real time."],
    ["Source-aware uploads", "Supports built-in demo, Kaggle/generic CSVs, O*NET data, and World Bank context."],
    ["Comparison tools", "Compare jobs side by side with risk, salary, skill, and fairness outputs."],
    ["Insights panel", "Shows rankings, recommendations, and scenario summaries."],
    ["Exports", "Download results in JSON or CSV format."],
    ["UX enhancements", "Responsive layout, light/dark/system mode, saved scenarios, and filters."]
  ];
  features.forEach((f, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    addCard(s, 0.8 + col * 6.1, 1.5 + row * 1.65, 5.6, 1.3, f[0], f[1], i % 3 === 0 ? colors.softTeal : i % 3 === 1 ? colors.softOrange : colors.softBlue);
  });
  addFooter(s, 7);
}

// 8 Datasets
{
  const s = newSlide();
  addTitle(s, "Supported Datasets", "How each data source is used");
  addTable(s, [
    [{ text: "Source", options: { bold: true, fill: colors.softTeal } }, { text: "Purpose", options: { bold: true, fill: colors.softTeal } }, { text: "Example fields", options: { bold: true, fill: colors.softTeal } }],
    ["Built-in India Demo", "Ready-to-use medium demo dataset", "title, sector, salary_in_usd, skills"],
    ["Kaggle / Generic CSV", "Flexible job-level input", "job_title, industry, salary, skills"],
    ["O*NET Export", "Occupation-level structured input", "Title, Job Zone, Mean Annual Wage, Technology Skills"],
    ["World Bank Context", "Country-level macro adjustment", "Indicator Name, Indicator Code, Year, Value"]
  ], 0.8, 1.6, 11.7, [2.0, 3.8, 5.2]);
  addBullets(s, [
    "Kaggle and O*NET are used as job datasets.",
    "World Bank is used as macro context, not as occupation-level records.",
    "The current default startup mode uses the built-in India demo plus India World Bank context."
  ], { x: 1.0, y: 4.55, w: 11.0, h: 1.6, fontSize: 16 });
  addFooter(s, 8);
}

// 9 Preprocessing
{
  const s = newSlide();
  addTitle(s, "Data Preprocessing", "How raw datasets are prepared for simulation");
  addBullets(s, [
    "CSV parsing for uploaded files.",
    "Column normalization across different schemas.",
    "Numeric conversion for salary and indicator fields.",
    "Skill parsing from multi-value text fields.",
    "Sector inference and score inference when values are missing.",
    "World Bank indicator mapping into AI adoption, reskilling, and governance."
  ], { x: 0.95, y: 1.55, w: 6.2, h: 4.8, fontSize: 18 });
  addCard(s, 7.4, 1.7, 4.6, 3.9, "Preprocessing output", "All supported job datasets are converted into a common internal schema with fields such as title, sector, salary, automation exposure, reskilling mobility, governance sensitivity, bias exposure, AI complementarity, and core skills.", colors.white);
  addFooter(s, 9);
}

// 10 Core model
{
  const s = newSlide();
  addTitle(s, "Simulation Model", "Core logic behind the calculations");
  addCard(s, 0.85, 1.55, 3.8, 1.35, "Automation Risk", "Higher AI adoption and higher routine exposure increase risk. Reskilling and governance reduce the risk.", colors.softOrange);
  addCard(s, 4.8, 1.55, 3.8, 1.35, "Skill Demand", "Jobs with higher AI complementarity and stronger reskilling support show higher future skill demand.", colors.softTeal);
  addCard(s, 8.75, 1.55, 3.8, 1.35, "Hiring Bias", "Bias pressure rises with automated decision making and falls with stronger governance.", colors.softBlue);
  addCard(s, 2.2, 3.35, 4.2, 1.45, "Salary Change", "Projected salary improves when demand and AI complementarity outweigh automation pressure.", colors.white);
  addCard(s, 6.9, 3.35, 4.2, 1.45, "Resilience Score", "An overall stability measure derived from risk, demand, and bias-related effects.", colors.white);
  addBullets(s, [
    "More AI -> higher automation pressure",
    "More reskilling -> lower risk + better salary movement",
    "Better governance -> lower fairness risk"
  ], { x: 1.4, y: 5.25, w: 10.6, h: 1.2, fontSize: 18 });
  addFooter(s, 10);
}

// 11 UI highlights
{
  const s = newSlide();
  addTitle(s, "Dashboard Highlights", "What the user sees and interacts with");
  addCard(s, 0.8, 1.55, 2.9, 1.3, "Controls", "Preset buttons, sliders, theme mode, and scenario saving.", colors.softTeal);
  addCard(s, 3.95, 1.55, 2.9, 1.3, "Uploads", "Dataset source selection, CSV upload, and World Bank context upload.", colors.softOrange);
  addCard(s, 7.1, 1.55, 2.9, 1.3, "Analysis", "Charts, rankings, recommendations, and comparison cards.", colors.softBlue);
  addCard(s, 10.25, 1.55, 2.25, 1.3, "Output", "JSON / CSV exports and saved scenario state.", colors.white);
  addTable(s, [
    [{ text: "UI section", options: { bold: true, fill: colors.softTeal } }, { text: "Purpose", options: { bold: true, fill: colors.softTeal } }],
    ["Summary cards", "Show average automation risk, skill demand, salary change, and job count."],
    ["Charts", "Visualize automation risk and the relationship between skill demand and salary."],
    ["Detailed table", "Displays job-wise computed metrics with filtering and search."],
    ["Job detail panel", "Shows interpretation and recommended key skills."]
  ], 1.1, 3.3, 11.0, [3.0, 8.0]);
  addFooter(s, 11);
}

// 12 Class diagram
{
  const s = newSlide();
  addTitle(s, "Class Diagram", "Conceptual middle-level UML view");
  addCard(s, 0.8, 1.55, 2.0, 1.05, "UserInterface", "selectDataSource()\nadjustControls()\nviewDashboard()\nexportResults()", colors.softTeal);
  addCard(s, 3.2, 1.55, 2.0, 1.05, "DataUploader", "uploadCSV()\nloadDemoData()", colors.softOrange);
  addCard(s, 5.6, 1.55, 2.0, 1.05, "DataPreprocessor", "parseData()\nnormalizeData()", colors.softBlue);
  addCard(s, 8.0, 1.55, 2.2, 1.05, "SimulationEngine", "calculateRisk()\npredictSkills()\nestimateSalary()\nanalyzeBias()", colors.white);
  addCard(s, 10.6, 1.55, 1.9, 1.05, "Results", "risk\nskills\nsalary\nbias", colors.softTeal);
  addCard(s, 2.0, 4.0, 2.1, 1.0, "JobData", "title\nsector\nsalary\nskills", colors.white);
  addCard(s, 5.0, 4.0, 2.2, 1.0, "ScenarioControls", "aiAdoption\nreskilling\ngovernance", colors.white);
  addCard(s, 8.2, 4.0, 2.5, 1.0, "ResultsDashboard", "showCharts()\nshowTable()\ncompareJobs()", colors.white);
  // connectors
  [["2.8","2.08","3.2","2.08"],["5.2","2.08","5.6","2.08"],["7.6","2.08","8.0","2.08"],["10.2","2.08","10.6","2.08"],["4.2","4.0","4.2","2.6"],["6.1","4.0","8.2","2.6"],["9.45","2.6","9.45","4.0"]].forEach((l) => {
    s.addShape(pptx.ShapeType.line, { x: Number(l[0]), y: Number(l[1]), w: Number(l[2]) - Number(l[0]), h: Number(l[3]) - Number(l[1]), line: { color: colors.dark, pt: 1.2, beginArrowType: "none", endArrowType: "triangle" } });
  });
  addFooter(s, 12);
}

// 13 ER diagram
{
  const s = newSlide();
  addTitle(s, "E-R Diagram", "Conceptual data entities and relationships");
  addCard(s, 0.8, 2.0, 2.1, 1.35, "USER", "user_id\nname\nemail", colors.softTeal);
  addCard(s, 3.45, 2.0, 2.4, 1.35, "SCENARIO", "scenario_id\nai_adoption\nreskilling\ngovernance\ndata_source", colors.softOrange);
  addCard(s, 6.45, 2.0, 2.35, 1.35, "JOB_DATA", "job_id\ntitle\nsector\nsalary\nskills", colors.softBlue);
  addCard(s, 9.35, 2.0, 2.65, 1.35, "WORLD_BANK_CONTEXT", "context_id\ncountry\ninternet_usage\neducation_level\ngovernance_score", colors.white);
  addCard(s, 5.1, 4.45, 2.4, 1.35, "RESULT", "result_id\nautomation_risk\nskill_demand\nsalary_change\nbias_score", colors.softTeal);
  [["2.9","2.68","3.45","2.68"],["5.85","2.68","6.45","2.68"],["8.8","2.68","9.35","2.68"],["7.55","3.35","6.3","4.45"],["4.65","3.35","5.7","4.45"]].forEach((l) => {
    s.addShape(pptx.ShapeType.line, { x: Number(l[0]), y: Number(l[1]), w: Number(l[2]) - Number(l[0]), h: Number(l[3]) - Number(l[1]), line: { color: colors.dark, pt: 1.2 } });
  });
  s.addText("creates", { x: 3.05, y: 2.4, w: 0.4, h: 0.2, fontSize: 9, color: colors.muted });
  s.addText("uses", { x: 6.05, y: 2.4, w: 0.4, h: 0.2, fontSize: 9, color: colors.muted });
  s.addText("applies", { x: 8.9, y: 2.4, w: 0.55, h: 0.2, fontSize: 9, color: colors.muted });
  s.addText("generates", { x: 6.35, y: 3.75, w: 0.7, h: 0.2, fontSize: 9, color: colors.muted });
  addFooter(s, 13);
}

// 14 India demo
{
  const s = newSlide();
  addTitle(s, "India Demo Dataset", "Medium-sized built-in dataset for presentation and testing");
  addTable(s, [
    [{ text: "Sector", options: { bold: true, fill: colors.softTeal } }, { text: "Sample roles", options: { bold: true, fill: colors.softTeal } }],
    ["Technology", "AI Product Analyst, Junior Software Developer, Data Annotation Specialist, Cybersecurity Associate"],
    ["Services", "BPO Support Executive, Insurance Claims Processor, Travel Support Consultant"],
    ["Finance / Business", "Financial Planning Analyst, HR Recruiter, Digital Marketing Strategist, Sales Operations Analyst"],
    ["Healthcare / Education", "Hospital Staff Nurse, Medical Lab Technologist, Secondary School Teacher, EdTech Content Designer"],
    ["Logistics / Others", "Supply Chain Planner, Warehouse Automation Supervisor, Government Program Associate, Solar Project Technician"]
  ], 0.8, 1.65, 11.8, [2.25, 9.2]);
  addBullets(s, [
    "The demo dataset is broader than the initial prototype and covers multiple Indian sectors.",
    "It is intentionally medium-sized for faster loading, easier presentation, and clearer comparisons.",
    "India World Bank sample context is also loaded by default."
  ], { x: 1.0, y: 4.85, w: 11.0, h: 1.3, fontSize: 16 });
  addFooter(s, 14);
}

// 15 Benefits/results
{
  const s = newSlide();
  addTitle(s, "Expected Outcomes and Benefits", "What the project delivers");
  addCard(s, 0.85, 1.55, 3.85, 1.6, "For students and researchers", "Understand AI impact through an interactive, data-driven simulation instead of static theory.", colors.softTeal);
  addCard(s, 4.8, 1.55, 3.85, 1.6, "For organizations", "Explore which roles face higher risk and where reskilling investments can have the strongest effect.", colors.softOrange);
  addCard(s, 8.75, 1.55, 3.85, 1.6, "For policy discussion", "Connect job-level outcomes with broader governance and development indicators.", colors.softBlue);
  addBullets(s, [
    "Improves understanding of automation risk across roles.",
    "Highlights future skill demand and salary movement.",
    "Makes bias and governance part of the conversation.",
    "Supports evidence-based scenario exploration."
  ], { x: 1.0, y: 4.0, w: 11.0, h: 2.0, fontSize: 18 });
  addFooter(s, 15);
}

// 16 Future scope
{
  const s = newSlide();
  addTitle(s, "Future Scope", "Possible next improvements");
  addBullets(s, [
    "Add persistent database storage for users and saved scenarios.",
    "Integrate more real-world datasets and larger regional job samples.",
    "Use advanced chart libraries and richer analytics dashboards.",
    "Add report generation in PDF or PowerPoint directly from the app.",
    "Improve preprocessing with quality checks, deduplication, and cleaning reports.",
    "Extend to country comparisons and historical trend analysis."
  ], { x: 0.95, y: 1.55, w: 6.6, h: 4.9, fontSize: 18 });
  addCard(s, 8.0, 1.75, 4.1, 3.8, "Long-term vision", "Turn the project into a more research-grade labor-market intelligence tool with stronger data pipelines, persistence, and advanced analytics.", colors.white);
  addFooter(s, 16);
}

// 17 Conclusion
{
  const s = newSlide();
  addTitle(s, "Conclusion", "Final summary");
  s.addText("AI Job Impact Lab v2 combines datasets, simulation logic, and interactive visualization in one full-stack platform.", {
    x: 1.0, y: 1.7, w: 11.0, h: 0.7,
    fontSize: 22, bold: true, align: "center", color: colors.ink
  });
  addBullets(s, [
    "It shows how AI adoption, reskilling, and governance influence the future of work.",
    "It supports job-level analysis for risk, skills, salary, and hiring fairness.",
    "It is practical for demonstration, learning, and project presentation."
  ], { x: 2.0, y: 3.0, w: 9.0, h: 2.0, fontSize: 19 });
  s.addShape(pptx.ShapeType.roundRect, {
    x: 3.1, y: 5.4, w: 7.0, h: 0.85,
    fill: { color: colors.teal }, line: { color: colors.teal, pt: 1 }
  });
  s.addText("Thank You", {
    x: 3.1, y: 5.64, w: 7.0, h: 0.25,
    align: "center", fontSize: 22, bold: true, color: colors.white
  });
  addFooter(s, 17);
}

const output = path.join(process.cwd(), "AI_Job_Impact_Lab_v2_Presentation.pptx");
pptx.writeFile({ fileName: output });
