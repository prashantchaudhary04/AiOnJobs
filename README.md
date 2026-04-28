# AI Job Impact Lab v2

Interactive full-stack dashboard for exploring how AI adoption changes automation risk, skill demand, salary movement, and hiring bias across jobs.

## Run locally

```bash
npm start
```

Then open `http://localhost:3000`.

## Included features

- Adjustable controls for AI adoption, reskilling, and governance
- Real-time charts and metrics
- Job comparison and narrative insights
- CSV upload for custom job datasets
- Source-aware imports for Kaggle-style CSVs and O*NET occupation exports
- World Bank indicator uploads as country-level macro context
- Downloadable sample CSVs for Kaggle, O*NET, and World Bank
- One-click India demo preset with built-in macro context
- Export results to JSON or CSV
- Server-side simulation model exposed through `/api/simulate`

## Supported data sources

### Kaggle / Generic jobs CSV

Recommended columns:

- `title` or `job_title`
- `sector` or `industry`
- `salary`, `salary_in_usd`, or `avg_salary_usd`
- `skills`, `top_skills`, or `core_skills`
- Optional direct scores: `automationExposure`, `reskillingMobility`, `governanceSensitivity`, `biasExposure`, `aiComplementarity`

### O*NET occupation export

Recommended columns:

- `Title` or `Occupation Title`
- `Job Zone`
- `Mean Annual Wage` or `Annual Salary`
- `Technology Skills`, `Skills`, or `Knowledge`
- Optional direct scores if you already computed them

### World Bank indicator CSV

Use World Bank export files in either:

- wide format with year columns like `2020`, `2021`, `2022`
- narrow format with `indicator`, `year`, and `value`

The app looks for indicators related to:

- AI adoption: internet, broadband, mobile, high-tech exports, R&D
- Reskilling: education, training, human capital, enrollment
- Governance: government effectiveness, regulatory quality, rule of law, corruption control

World Bank data is applied as macro context and does not replace the job dataset.

## Built-in demo assets

The app now includes downloadable starter files in `public/samples`:

- `kaggle-jobs-sample.csv`
- `onet-jobs-sample.csv`
- `worldbank-india-sample.csv`

There is also an `India Demo` preset that:

- loads an India-focused sample job dataset
- loads India-flavored World Bank context
- applies the context automatically to the simulation

## Base schema

If you want to prepare your own normalized file directly, use:

Recommended columns:

- `title`
- `sector`
- `salary` or `baseSalary`
- `automationExposure`
- `reskillingMobility`
- `governanceSensitivity`
- `biasExposure`
- `aiComplementarity`
- `skills`
