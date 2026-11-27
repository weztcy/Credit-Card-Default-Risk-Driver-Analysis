# Portfolio Project Data — Credit Card Default Risk Driver Analysis

- **Category:** `data-analysis` (`Data Analytics`)
- **Accent Color:** `emerald`
- **Target Assets Folder:** `public/images/projects/credit_card_default_risk/`
- **Required Local Images:** `banner.webp`, `slide01.webp` .. `slide15.webp`

## TypeScript Data (`ProjectCaseStudy`)

```typescript
{
  "id": "credit-card-default-risk-driver-analysis",
  "code": "PRO-101 // DA-27",
  "title": "Credit Card Default Risk Driver Analysis",
  "category": "data-analysis",
  "categoryLabel": "Data Analytics",
  "year": "2026",
  "status": "Completed",
  "accentColor": "emerald",
  "repoUrl": "https://github.com/weztcy/Credit-Card-Default-Risk-Driver-Analysis",
  "license": "MIT License",
  "banner": "/images/projects/credit_card_default_risk/banner.webp",
  "summary": "Analyzes 30,000 credit card accounts to rank default drivers via Python statistics, cohort matrices, and a FastAPI-Next.js dashboard.",
  "projectDescription": "End-to-end credit card default risk analysis over 30,000 accounts and 6-month payment histories. Combines non-destructive Python cleaning, non-parametric tests, multivariable driver ranking, a FastAPI-Next.js interactive dashboard, and a 15-slide executive deck to guide early collections.",
  "architectureSummary": "Raw CSV -> Python Profiling, Cleaning & Feature Engineering -> JSON Summary & Validated CSV -> FastAPI Data Service -> Next.js Interactive Dashboard",
  "techStack": [
    "Python",
    "Pandas",
    "NumPy",
    "SciPy",
    "Scikit-learn",
    "FastAPI",
    "Uvicorn",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Recharts",
    "Canva"
  ],
  "telemetryMatrix": {
    "projectType": "Code-Based Risk Analytics & BI",
    "targetPlatform": "Python Pipeline & Web Dashboard",
    "primaryDomain": "Retail Credit Risk Analytics",
    "architecturePipeline": "Python ETL -> FastAPI -> Next.js",
    "testingAndAudit": "Verified",
    "projectStatus": "Completed",
    "projectYear": "2026"
  },
  "dataAnalyticsProjectInfo": {
    "projectType": "Credit Risk Driver Study & Interactive Dashboard",
    "developmentStatus": "Completed",
    "analysisYear": "2026",
    "dataDomain": "Retail Banking & Credit Cards",
    "projectCategory": "Data Analytics"
  },
  "dataAnalyticsBusinessContext": "Across 30,000 retail credit card accounts, 6,636 cardholders (22.12%) defaulted next month, exposing 863.4M in credit limits. Risk and collections teams need clear behavioral early-warning drivers to prioritize outreach before accounts roll into severe delinquency.",
  "dataAnalyticsAnalyticalObjectives": [
    {
      "title": "Establish Portfolio Default Baseline",
      "description": "Measure overall default rate, delinquent prevalence, and credit limit exposure across the 30,000-account retail credit card portfolio.",
      "targetMetric": "22.12% Default Rate & 17.18% Limit Share"
    },
    {
      "title": "Track Six-Month Behavioral Divergence",
      "description": "Compare monthly delinquency rates, statement balances, and repayment amounts from M6 to M1 between defaulting and non-defaulting clients.",
      "targetMetric": "M6-to-M1 Delinquency Escalation Gap"
    },
    {
      "title": "Rank Associative Default Drivers",
      "description": "Quantify the predictive importance of recent repayment status, cumulative delinquent months, utilization, credit limit, and demographics.",
      "targetMetric": "Cramer V, Spearman Rho & ROC-AUC"
    },
    {
      "title": "Evaluate Cohort Limit Resilience",
      "description": "Test whether higher credit limit tiers protect cardholders once severe two-month-plus delinquency occurs via cohort cross-tabulation.",
      "targetMetric": "Limit Tier x Payment Status Default Rate"
    }
  ],
  "dataAnalyticsDatasetOverview": {
    "dataSource": "UCI Credit Card Clients Portfolio (UCI_Credit_Card.csv)",
    "dataPeriod": "6-Month Repayment History (M6 to M1) & Next-Month Target (2026 Analysis)",
    "recordsCount": "30,000 Records",
    "variablesCount": "25 Raw / 50 Transformed Variables",
    "description": "Client-level flat dataset covering demographic attributes, granted credit limits, six monthly repayment statuses, six statement bill amounts, six payment amounts, and binary next-month default outcome with 100% raw cell completeness."
  },
  "dataAnalyticsDataPreparation": [
    {
      "step": "01",
      "title": "Non-Destructive Schema Harmonization",
      "description": "Renamed PAY_0 to PAY_1 and default.payment.next.month to default_next_month while preserving the original raw CSV untouched.",
      "badge": "Schema Alignment"
    },
    {
      "step": "02",
      "title": "Undocumented Code Consolidation & Audit Backup",
      "description": "Backed up raw EDUCATION and MARRIAGE codes to EDUCATION_RAW and MARRIAGE_RAW before mapping undocumented values ({0,5,6} and {0}) into Other.",
      "badge": "Data Integrity"
    },
    {
      "step": "03",
      "title": "Anomaly Flagging Without Outlier Trimming",
      "description": "Retained all 30,000 records and flagged 35 profile duplicate pairs, 1,930 negative-bill clients, and 3,931 over-limit clients for transparent auditing.",
      "badge": "Zero Bias"
    },
    {
      "step": "04",
      "title": "Behavioral & Financial Feature Engineering",
      "description": "Engineered 20 derived variables including quartile limit tiers, avg_utilization, clipped payment_to_bill_ratio, delinquent_months_count, max_delinquency, and rule-based risk segments.",
      "badge": "Feature Engineering"
    }
  ],
  "analyticalMethodology": {
    "summary": "Combines non-parametric hypothesis testing—Chi-square with Cramer V, Mann-Whitney U with rank-biserial correlation, and Spearman correlation—with stratified 80/20 Logistic Regression and Random Forest models to rank associative risk drivers without claiming causality.",
    "methods": [
      {
        "name": "Data Profiling & IQR Outlier Audit",
        "description": "Evaluated completeness, ID uniqueness, financial edge cases, and 1.5x IQR outlier distributions across right-skewed billing and payment series.",
        "badge": "Quality Audit"
      },
      {
        "name": "Categorical Association & Effect Size",
        "description": "Applied Chi-square independence tests and Cramer V across eight behavioral, financial, and demographic dimensions to isolate true effect strength.",
        "badge": "Chi-Square"
      },
      {
        "name": "Non-Parametric Group & Rank Testing",
        "description": "Ran two-sided Mann-Whitney U tests with rank-biserial correlation and Spearman rho on skewed continuous balances, utilization, and delinquency counts.",
        "badge": "Mann-Whitney U"
      },
      {
        "name": "Cohort Cross-Tabulation & Driver Ranking",
        "description": "Built a 20-cell Limit Tier x Payment Status matrix and trained Logistic Regression and Random Forest models on 24,000/6,000 splits to rank drivers.",
        "badge": "Multivariable"
      }
    ]
  },
  "analysisWorkflow": {
    "summary": "End-to-end 10-stage analytical workflow linking reproducible Python data processing, statistical validation, interactive dashboard delivery, and executive presentation.",
    "steps": [
      {
        "stepNumber": "01",
        "phase": "Business Understanding",
        "title": "Define Risk Objectives & KPIs",
        "description": "Formalized five analytical questions and portfolio KPIs around default rate, limit exposure, utilization, and repayment coverage."
      },
      {
        "stepNumber": "02",
        "phase": "Data Understanding",
        "title": "Inspect Schema & Granularity",
        "description": "Audited 25 columns across 30,000 client rows, identifying PAY_0 naming mismatch and undocumented demographic codes."
      },
      {
        "stepNumber": "03",
        "phase": "Data Profiling",
        "title": "Assess Quality & Skewness",
        "description": "Confirmed 100% completeness, 1,930 negative-bill accounts, 3,931 over-limit accounts, and high right-skewness across payment series."
      },
      {
        "stepNumber": "04",
        "phase": "Data Cleaning",
        "title": "Harmonize Codes & Audit Flags",
        "description": "Generated UCI_Credit_Card_cleaned.csv with raw code backups, standardized categories, and three non-destructive audit flags."
      },
      {
        "stepNumber": "05",
        "phase": "Data Transformation",
        "title": "Engineer 20 Risk & Behavioral Features",
        "description": "Produced UCI_Credit_Card_transformed.csv with utilization ratios, payment-to-bill coverage, delinquency counts, and four risk tiers."
      },
      {
        "stepNumber": "06",
        "phase": "Exploratory Analysis",
        "title": "Compare Default Trajectories",
        "description": "Tracked M6-to-M1 delinquency escalation (24.28% to 51.67% for defaulters) and stagnant repayment amounts despite rising bills."
      },
      {
        "stepNumber": "07",
        "phase": "Statistical Analysis",
        "title": "Execute Hypothesis & Driver Models",
        "description": "Verified behavioral dominance via Cramer V (0.4223), Mann-Whitney U, and Random Forest driver ranking (ROC-AUC 0.7788)."
      },
      {
        "stepNumber": "08",
        "phase": "Data Visualization",
        "title": "Build FastAPI-Next.js Dashboard",
        "description": "Delivered a dark-mode interactive risk workspace with six global filters, KPI cards, cohort heatmap, and paginated client table."
      },
      {
        "stepNumber": "09",
        "phase": "Insights & Strategy",
        "title": "Formulate Prioritized Action Plan",
        "description": "Translated statistical evidence into early-warning triggers on PAY_1=1 accounts, <=140K utilization alerts, and Critical Risk triage."
      },
      {
        "stepNumber": "10",
        "phase": "Executive Reporting",
        "title": "Publish 15-Slide Presentation",
        "description": "Designed and exported a 15-slide dark-mode executive deck in PPTX and PDF formats reconciled against analysis_summary.json."
      }
    ]
  },
  "dataAnalyticsPresentationSlides": [
    {
      "slideNumber": 1,
      "title": "Cover Slide: Credit Card Default Risk Driver Analysis",
      "imageUrl": "/images/projects/credit_card_default_risk/slide01.webp"
    },
    {
      "slideNumber": 2,
      "title": "Executive Summary: Three Core Portfolio Risk Signals",
      "imageUrl": "/images/projects/credit_card_default_risk/slide02.webp"
    },
    {
      "slideNumber": 3,
      "title": "Business Context & Problem Statement",
      "imageUrl": "/images/projects/credit_card_default_risk/slide03.webp"
    },
    {
      "slideNumber": 4,
      "title": "Business Objectives & Five Analytical Questions",
      "imageUrl": "/images/projects/credit_card_default_risk/slide04.webp"
    },
    {
      "slideNumber": 5,
      "title": "Dataset Overview & Analytical Scope",
      "imageUrl": "/images/projects/credit_card_default_risk/slide05.webp"
    },
    {
      "slideNumber": 6,
      "title": "Data Quality & Non-Destructive Preparation",
      "imageUrl": "/images/projects/credit_card_default_risk/slide06.webp"
    },
    {
      "slideNumber": 7,
      "title": "Analytical Methodology & Five-Stage Flow",
      "imageUrl": "/images/projects/credit_card_default_risk/slide07.webp"
    },
    {
      "slideNumber": 8,
      "title": "Overall Portfolio Performance Overview",
      "imageUrl": "/images/projects/credit_card_default_risk/slide08.webp"
    },
    {
      "slideNumber": 9,
      "title": "Key Findings I: Dominance of Recent Repayment Status",
      "imageUrl": "/images/projects/credit_card_default_risk/slide09.webp"
    },
    {
      "slideNumber": 10,
      "title": "Key Findings II: Six-Month Trajectory Divergence",
      "imageUrl": "/images/projects/credit_card_default_risk/slide10.webp"
    },
    {
      "slideNumber": 11,
      "title": "Key Findings III: Credit Limit, Utilization & Cohort Pattern",
      "imageUrl": "/images/projects/credit_card_default_risk/slide11.webp"
    },
    {
      "slideNumber": 12,
      "title": "Business Insights & Operational Implications",
      "imageUrl": "/images/projects/credit_card_default_risk/slide12.webp"
    },
    {
      "slideNumber": 13,
      "title": "90-Day Strategic Action Plan & Monitoring KPIs",
      "imageUrl": "/images/projects/credit_card_default_risk/slide13.webp"
    },
    {
      "slideNumber": 14,
      "title": "Conclusion & Controlled Experiment Next Steps",
      "imageUrl": "/images/projects/credit_card_default_risk/slide14.webp"
    },
    {
      "slideNumber": 15,
      "title": "Appendix: Statistical Validation & Reproducibility",
      "imageUrl": "/images/projects/credit_card_default_risk/slide15.webp"
    }
  ],
  "dataAnalyticsKeyFindings": [
    {
      "metricValue": "22.12%",
      "metricLabel": "Baseline Default Rate",
      "title": "Material Portfolio Credit Loss Exposure",
      "description": "6,636 of 30,000 clients defaulted next month, concentrating 863,407,680 in credit limit exposure (17.18% of portfolio limits) and 321,906,801 in M1 statement balances.",
      "impactTag": "Portfolio Baseline"
    },
    {
      "metricValue": "69.55%",
      "metricLabel": "Default Rate (2+ Mos Late)",
      "title": "Recent Repayment Status Dominates Risk",
      "description": "PAY_1 ranks #1 in Random Forest importance (27.48%) and Cramer V (0.4223); risk jumps from 12.81% on-time revolving to 33.95% at 1 month late and 69.55% at 2+ months late.",
      "impactTag": "Primary Driver"
    },
    {
      "metricValue": "70.32%",
      "metricLabel": "Default Rate (6 Mos Late)",
      "title": "Monotonic Escalation by Delinquency Persistence",
      "description": "delinquent_months_count shows the strongest rank correlation (Spearman 0.3877, OR 2.14x per SD), rising from 11.71% at 0 late months to 70.32% at 6 consecutive late months.",
      "impactTag": "Behavioral Trend"
    },
    {
      "metricValue": "58.47%",
      "metricLabel": "Share of All Defaults",
      "title": "Critical Risk Segment Concentrates Majority Losses",
      "description": "The 8,380 clients classified into Risiko Kritis (27.93% of accounts) experience a 46.30% default rate and generate 3,880 of the 6,636 portfolio default events.",
      "impactTag": "Risk Triage"
    },
    {
      "metricValue": "69.26%",
      "metricLabel": "High-Limit 2+ Late DR",
      "title": "High Credit Limits Lose Protection Under Severe Delay",
      "description": "While >240K limit accounts average 13.98% default vs 31.79% for <=50K, cohort matrix cells show >240K clients at 2+ months late still default at 69.26% (205/296).",
      "impactTag": "Cohort Insight"
    },
    {
      "metricValue": "0.7788",
      "metricLabel": "Random Forest ROC-AUC",
      "title": "Non-Linear Behavioral Interactions Outperform Demographics",
      "description": "Random Forest outperforms Logistic Regression (0.7372 ROC-AUC), while static demographics exhibit weak Cramer V (0.0306-0.0731) and insignificant continuous AGE (p = 0.3725).",
      "impactTag": "Model Validation"
    }
  ],
  "recommendationsAndConclusion": {
    "recommendations": [
      {
        "title": "Automate Early Intervention on First-Month Delinquency (PAY_1 = 1)",
        "action": "Deploy D+3 multi-channel reminders, temporary limit freezes, and structured repayment plans for the 3,688 accounts at PAY_1 = 1 to prevent roll-rate conversion into 2+ months late (69.55% risk).",
        "priority": "HIGH"
      },
      {
        "title": "Enforce Utilization & Payment-Ratio Alerts in <=140K Limit Tiers",
        "action": "Trigger automated risk reviews whenever accounts with credit limits <=140K exhibit avg_utilization >= 50%, payment_to_bill_ratio < 8%, and rising 6-month balances (addressing 65.13% of defaults).",
        "priority": "HIGH"
      },
      {
        "title": "Prioritize Critical Risk & High-Exposure Delinquent Triage",
        "action": "Focus intensive collections and credit-line reassessment on the 8,380 Critical Risk accounts (58.47% of defaults), prioritizing the 296 high-limit (>240K) clients already 2+ months late.",
        "priority": "HIGH"
      },
      {
        "title": "Transition Underwriting to Dynamic Behavioral Calibration",
        "action": "Replace static demographic weightings with rolling 6-month delinquency counts and utilization metrics, validating treatment thresholds via 61-90 day champion-challenger A/B pilots.",
        "priority": "STRATEGIC"
      }
    ],
    "conclusion": "Credit card default across these 30,000 accounts is governed primarily by recent repayment deterioration, recurring delinquency, and utilization strain rather than demographics. Intervening at first-month delinquency and calibrating cohort thresholds via controlled pilots offers the highest-leverage path to reducing credit losses."
  },
  "dataAnalyticsSupportingFiles": [
    {
      "name": "UCI_Credit_Card.csv",
      "format": "CSV"
    },
    {
      "name": "UCI_Credit_Card_cleaned.csv",
      "format": "CSV"
    },
    {
      "name": "UCI_Credit_Card_transformed.csv",
      "format": "CSV"
    },
    {
      "name": "analysis_summary.json",
      "format": "JSON"
    },
    {
      "name": "pipeline.py",
      "format": "PY"
    },
    {
      "name": "validate_pipeline.py",
      "format": "PY"
    },
    {
      "name": "dashboard_full-page.png",
      "format": "PNG"
    },
    {
      "name": "Credit Card Default Risk Driver Analysis.pptx",
      "format": "PPTX"
    },
    {
      "name": "Credit Card Default Risk Driver Analysis.pdf",
      "format": "PDF"
    }
  ]
}
```
