# Credit Card Default Risk Driver Analysis

![Project Banner](screenshots/banner.webp)

![Project Type](https://img.shields.io/badge/Project_Type-Code--Based_Analytics-blue)
![Primary Language](https://img.shields.io/badge/Primary_Language-Python-blue)
![Analytics Tools](https://img.shields.io/badge/Analytics_Tools-SciPy_%7C_scikit--learn-orange)
![Data Processing](https://img.shields.io/badge/Data_Processing-Pandas_%7C_NumPy-informational)
![Visualization Tools](https://img.shields.io/badge/Visualization_Tools-Recharts_%7C_Tailwind_CSS-purple)
![Dashboard Platform](https://img.shields.io/badge/Dashboard_Platform-FastAPI_%2B_Next.js-red)
![Dataset Format](https://img.shields.io/badge/Dataset_Format-CSV_%2F_JSON-green)
![Project Status](https://img.shields.io/badge/Project_Status-Completed-success)
![Project Year](https://img.shields.io/badge/Project_Year-2026-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## Project Overview

This project investigates the behavioral, financial, and demographic drivers of next-month credit card default across a portfolio of 30,000 retail accounts. Using a reproducible Python analytical pipeline paired with an interactive FastAPI and Next.js analytics dashboard and a 15-slide executive presentation, the analysis quantifies how recent repayment status, delinquency persistence, credit utilization, and credit limit tiers differentiate defaulting and non-defaulting cardholders.

## Business Understanding

Retail credit card portfolios face elevated credit losses when early delinquency signals go undetected before accounts roll into severe default. Across the 30,000 accounts evaluated in this portfolio, 6,636 cardholders (22.12%) defaulted in the target month, exposing 863,407,680 in credit limits (17.18% of the 5,024,529,680 total portfolio limit) and 321,906,801 in most-recent statement balances (`BILL_AMT1`). Without separating short-term behavioral deterioration from static demographic attributes, risk and collections teams cannot target early-stage interventions efficiently.

- **Primary Objective:** Establish the portfolio baseline default rate and credit limit exposure, rank behavioral and financial risk drivers using statistical tests and multivariate models, and translate findings into a tiered early-warning and collections action plan.
- **BQ1 — Portfolio Baseline:** What are the baseline default rate, delinquent prevalence, and credit limit exposure across the portfolio?
- **BQ2 — Six-Month Trajectory:** How do monthly delinquency rates, statement balances, and repayment amounts diverge between default and non-default cohorts over the six-month observation window (`M6` to `M1`)?
- **BQ3 — Recent Repayment & Persistence:** How sharply does default risk escalate by most recent repayment status (`PAY_1`) and cumulative delinquent months (`0` to `6` months)?
- **BQ4 — Limit & Utilization Dynamics:** How do credit limit quartiles (`LIMIT_BAL`), credit utilization (`avg_utilization`), and payment-to-bill coverage shape default risk?
- **BQ5 — Cohort & Demographic Segmentation:** Which demographic segments and `limit_tier x recent_pay_status` cohorts exhibit the highest risk, and does high credit limit protect severely delinquent accounts?

## Dataset & Data Sources

The analysis relies on a single flat-file retail credit card dataset containing 30,000 unique client records and 25 raw columns covering demographic profiles, credit limits, six months of repayment statuses (`PAY_0`, `PAY_2`–`PAY_6`), statement balances (`BILL_AMT1`–`BILL_AMT6`), payment amounts (`PAY_AMT1`–`PAY_AMT6`), and next-month default status. Non-destructive cleaning and feature engineering produce separate intermediate and analytical datasets alongside a verified JSON summary artifact.

| Dataset | Source | Period | Rows | Columns | Format |
|---|---|---|---|---|---|
| [UCI_Credit_Card.csv](dataset/UCI_Credit_Card.csv) | UCI Credit Card Clients Portfolio (Raw) | 6-month history (`M6`–`M1`) + target month (Analysis Year: `2026`) | 30,000 | 25 | CSV |
| [UCI_Credit_Card_cleaned.csv](dataset/UCI_Credit_Card_cleaned.csv) | Output of Stage 04 (`scripts/pipeline.py`) | 6-month history (`M6`–`M1`) + target month | 30,000 | 30 | CSV |
| [UCI_Credit_Card_transformed.csv](dataset/UCI_Credit_Card_transformed.csv) | Output of Stage 05 (`scripts/pipeline.py`) | 6-month history (`M6`–`M1`) + target month | 30,000 | 50 | CSV |
| [analysis_summary.json](dataset/analysis_summary.json) | Aggregated profiling, tests, and models (`scripts/pipeline.py`) | 6-month history (`M6`–`M1`) + target month | 30,000 (summary) | Multi-section JSON | JSON |

## Tech Stack

| Category | Technology | Purpose |
|---|---|---|
| Core Language | Python | End-to-end profiling, cleaning, feature engineering, statistical testing, and backend API |
| Data Processing | Pandas, NumPy | Vectorized transformations, aggregations, quartile binning, and cohort cross-tabulations |
| Statistical & Driver Modeling | SciPy, scikit-learn | Chi-square, Cramér's V, Mann-Whitney U, Spearman/Pearson correlations, Logistic Regression, Random Forest |
| Backend API | FastAPI, Uvicorn, Pydantic | Live filtered KPI, trajectory, cohort matrix, and paginated client endpoints |
| Interactive Dashboard | Next.js, React, TypeScript, Tailwind CSS, Recharts | Dark-mode single-page risk analytics dashboard with cross-filtering and high-DPI PNG exports |
| Presentation Design | Canva | Executive 15-slide visual presentation exported to PPTX and PDF |

## Analytical Workflow

The project follows the ten-stage Data Analytics standard workflow, with every stage documented in `reports/` and reconciled programmatically against the source dataset.

| No. | Workflow | Status | Documentation |
|---|---|---|---|
| 1 | Business Understanding | Mandatory (Completed) | [01. Business Understanding.md](reports/01.%20Business%20Understanding.md) |
| 2 | Data Understanding & Inspection | Mandatory (Completed) | [02. Data Understanding.md](reports/02.%20Data%20Understanding.md) |
| 3 | Data Profiling & Quality Assessment | Mandatory (Completed) | [03. Data Profiling%20%26%20Quality%20Assessment.md](reports/03.%20Data%20Profiling%20%26%20Quality%20Assessment.md) |
| 4 | Data Cleaning | Conditional (Performed) | [04. Data Cleaning.md](reports/04.%20Data%20Cleaning.md) |
| 5 | Data Transformation & Preparation | Conditional (Performed) | [05. Data Transformation.md](reports/05.%20Data%20Transformation.md) |
| 6 | Exploratory Data Analysis (EDA) | Mandatory (Completed) | [06. Exploratory Data Analysis.md](reports/06.%20Exploratory%20Data%20Analysis.md) |
| 7 | Statistical Analysis | Conditional (Performed) | [07. Data Analysis.md](reports/07.%20Data%20Analysis.md) |
| 8 | Data Visualization | Mandatory (Completed) | [08. Data Visualization.md](reports/08.%20Data%20Visualization.md) |
| 9 | Insight Generation & Interpretation | Mandatory (Completed) | [09. Business Insights%20%26%20Recommendations.md](reports/09.%20Business%20Insights%20%26%20Recommendations.md) |
| 10 | Reporting & Business Recommendation | Mandatory (Completed) | [10. Data Analysis Presentation.md](reports/10.%20Data%20Analysis%20Presentation.md) |

## Data Cleaning

Non-destructive data cleaning in [scripts/pipeline.py](scripts/pipeline.py) preserves the raw file intact and outputs [dataset/UCI_Credit_Card_cleaned.csv](dataset/UCI_Credit_Card_cleaned.csv) with 30,000 rows and 30 columns (25 original fields harmonized plus 2 raw audit backups and 3 audit flags).

| Issue Identified | Affected Scope | Cleaning Rule | Affected Count | Rationale |
|---|---|---|---|---|
| Missing Values | All 25 columns | Verified zero nulls; no imputation needed | 0 cells | 100.0% raw data completeness |
| Inconsistent Column Naming | `PAY_0`, `default.payment.next.month` | Renamed to `PAY_1` and `default_next_month` | 30,000 rows | Aligns monthly payment index (`PAY_1`–`PAY_6`) and identifier hygiene |
| Undocumented `EDUCATION` Codes | Codes `0`, `5`, `6` | Backed up to `EDUCATION_RAW`, mapped `{0, 5, 6} -> 4` (Other) | 345 rows (1.15%) | Consolidates sparse undocumented codes while preserving auditability |
| Undocumented `MARRIAGE` Code | Code `0` | Backed up to `MARRIAGE_RAW`, mapped `{0} -> 3` (Other) | 54 rows (0.18%) | Standardizes marital status into 3 documented categories |
| Profile Duplicates (excl. `ID`) | 24 feature columns | Retained all records; flagged via `is_duplicate_profile` | 35 duplicate pairs | Avoids dropping legitimate inactive accounts with identical zero profiles |
| Financial Edge Cases | `BILL_AMT1`–`BILL_AMT6` | Retained values; added `has_negative_bill` and `has_over_limit` flags | 1,930 & 3,931 clients | Overpayments (credit balances) and over-limit balances carry genuine risk signals |

1. Retain all 30,000 client observations without silent outlier trimming so portfolio default rates and exposure totals reconcile 100% with the source file.
2. Preserve original categorical codes in `EDUCATION_RAW` and `MARRIAGE_RAW` prior to consolidating undocumented values.
3. Enforce explicit integer casting across 17 categorical, repayment-status, target, and audit-flag columns to prevent floating-point coercion.

## Data Transformation & Preparation

Stage 05 transforms the cleaned dataset into [dataset/UCI_Credit_Card_transformed.csv](dataset/UCI_Credit_Card_transformed.csv) (30,000 rows × 50 columns) by adding 20 standardized labels, quartile tiers, behavioral aggregations, financial ratios, and a rule-based operational risk segmentation.

| Engineered Feature | Formula / Rule | Range / Categories | Analytical Purpose |
|---|---|---|---|
| `limit_tier` | Quartile bins on `LIMIT_BAL` | `<=50K`, `50K–140K`, `140K–240K`, `>240K` | Evaluates risk concentration across balanced credit-line tiers |
| `age_group` | Demographic age brackets | `21–29`, `30–39`, `40–49`, `50–59`, `60+` | Compares default incidence across client age cohorts |
| `recent_pay_status_label` | Mapped from `PAY_1` | `-2` Inactive, `-1` Paid Full, `0` Revolving On Time, `1` 1 Mo Late, `2+` 2+ Mos Late | Isolates immediate repayment behavior prior to target month |
| `avg_utilization`, `utilization_m1` | `avg_bill_amt / LIMIT_BAL`, `BILL_AMT1 / LIMIT_BAL` | Continuous decimal ratio | Quantifies 6-month and most-recent credit line pressure |
| `payment_to_bill_ratio` | `clip(total_pay_amt / total_bill_amt, 0, 5)` if `total_bill_amt > 0` else `NaN` | `0.0` to `5.0` (500% cap) | Measures repayment coverage while preventing division distortion |
| `delinquent_months_count`, `max_delinquency` | Count of `PAY_1..6 >= 1`, `max(PAY_1..6)` | `0–6` months; `-2` to `8` | Captures delinquency persistence and peak severity |
| `risk_segment` | Hierarchical rule over `max_delinquency`, `PAY_1`, `delinquent_months_count`, `avg_utilization` | Critical (46.30% DR), High (24.99%), Medium (14.46%), Low (11.02%) | Transparent operational triage tiers without target leakage |

1. Map numeric demographic codes (`SEX`, `EDUCATION`, `MARRIAGE`) and `PAY_1` statuses into readable analytical segment labels.
2. Compute six-month billing (`avg_bill_amt`, `max_bill_amt`, `total_bill_amt`, `bill_trend_m6_to_m1`) and repayment (`avg_pay_amt`, `total_pay_amt`) summaries alongside utilization and coverage ratios.
3. Validate segment totals in [scripts/validate_pipeline.py](scripts/validate_pipeline.py) to confirm every segmentation dimension sums exactly to 30,000 clients and 6,636 defaults.

## Statistical Analysis

Because financial amounts (`BILL_AMT1`–`BILL_AMT6`, `PAY_AMT1`–`PAY_AMT6`) exhibit strong right skewness (skewness `2.66` to `30.45`), the analysis combines non-parametric hypothesis tests (Chi-square with Cramér's V, Mann-Whitney U with rank-biserial correlation `r`, Spearman rank correlation `ρ`) and stratified `80/20` (`24,000` train / `6,000` test) multivariable models (standardized Logistic Regression and Random Forest) strictly to rank associative drivers rather than assert causality.

| Feature / Dimension | Test Used | Statistic / Score | Effect Size / Performance | Interpretation |
|---|---|---|---|---|
| `recent_pay_status_label` | Chi-square | `χ² = 5,349.35` (`p < 1e-300`) | Cramér's `V = 0.4223` | Strongest categorical association with default |
| `delinquent_months_count` | Chi-square & Mann-Whitney U | `χ² = 4,971.99`, `U = 42.47M` (`p < 1e-300`) | Cramér's `V = 0.4071`, `r = +0.4522`, `ρ = 0.3877` | Strongest continuous/count discriminator (`OR = 2.14x` per 1 SD) |
| `max_delinquency` | Mann-Whitney U & Spearman | `U = 45.31M` (`p < 1e-300`) | `r = +0.4155`, `ρ = 0.3210` | Peak delinquency severity strongly separates defaulters |
| `limit_tier` / `LIMIT_BAL` | Chi-square & Mann-Whitney U | `χ² = 819.02`, `U = 95.79M` (`p = 1.23e-189`) | Cramér's `V = 0.1652`, `r = -0.2356` | Lower limits face higher default concentration |
| `avg_utilization` | Mann-Whitney U & Spearman | `U = 67.61M` (`p = 4.59e-57`) | `r = +0.1279`, `ρ = 0.0919` | Defaulters carry nearly 2x median utilization (`46.27%` vs `24.17%`) |
| Demographic Segments (`SEX`, `AGE`, `MARRIAGE`, `EDUCATION`) | Chi-square & Mann-Whitney U | `AGE` `U = 76.97M` (`p = 0.3725`) | Cramér's `V = 0.0306`–`0.0731` | Weak associative power (5x–14x smaller than payment behavior) |
| Multivariable Driver Models | Logistic Regression / Random Forest | Test `n = 6,000` | LR `ROC-AUC = 0.7372` (`PR = 0.5001`); RF `ROC-AUC = 0.7788` (`PR = 0.5610`) | Top RF drivers: `PAY_1` (27.48%), `max_delinquency` (14.82%), `delinquent_months_count` (13.09%) |

```python
ct = pd.crosstab(df["recent_pay_status_label"], df["default_next_month"])
chi2, p_val, dof, _ = stats.chi2_contingency(ct)
cramers_v = math.sqrt(chi2 / (ct.to_numpy().sum() * (min(ct.shape) - 1)))

rf = RandomForestClassifier(
    n_estimators=200, max_depth=10, min_samples_leaf=20, random_state=42, n_jobs=-1
)
rf.fit(X_train, y_train)
rf_auc = roc_auc_score(y_test, rf.predict_proba(X_test)[:, 1])
```

## Data Dictionary

| Field | Origin | Type | Description |
|---|---|---|---|
| `ID` | Raw | Integer | Unique client account identifier (`1` to `30,000`) |
| `LIMIT_BAL` | Raw | Float | Credit limit granted (`10,000` to `1,000,000`, NT Dollar convention) |
| `SEX`, `EDUCATION`, `MARRIAGE`, `AGE` | Raw | Integer | Client demographic attributes (`EDUCATION` harmonized `{0,5,6}->4`, `MARRIAGE` `{0}->3`) |
| `PAY_1` – `PAY_6` | Cleaned (`PAY_0` renamed) | Integer | Monthly repayment status from most recent (`M1`) to 6 months prior (`M6`): `-2` inactive, `-1` paid in full, `0` revolving on time, `1+` months delayed |
| `BILL_AMT1` – `BILL_AMT6` | Raw | Float | Monthly statement bill balances from `M1` to `M6` (negative values indicate credit/overpayment balances) |
| `PAY_AMT1` – `PAY_AMT6` | Raw | Float | Monthly payment amounts from `M1` to `M6` (`>= 0`) |
| `avg_utilization` | Engineered | Float | Mean 6-month bill balance divided by `LIMIT_BAL` |
| `payment_to_bill_ratio` | Engineered | Float | Total 6-month payments divided by total 6-month bills, clipped to `[0, 5]` (`NaN` when total bill `<= 0`) |
| `delinquent_months_count` | Engineered | Integer | Count of months (`0` to `6`) with `PAY_m >= 1` |
| `max_delinquency` | Engineered | Integer | Maximum repayment delay status observed across `M6`–`M1` |
| `risk_segment` | Engineered | String | Rule-based operational tier (`Risiko Rendah`, `Risiko Menengah`, `Risiko Tinggi`, `Risiko Kritis`) |
| `default_next_month` | Cleaned target | Binary | Next-month default indicator (`1` = Default, `0` = Non-Default) |

## Data Pipeline & ETL

The analytical workflow is orchestrated deterministically by [scripts/pipeline.py](scripts/pipeline.py), verified by [scripts/validate_pipeline.py](scripts/validate_pipeline.py), and served dynamically to the dashboard through [dashboard/python/backend/main.py](dashboard/python/backend/main.py).

```mermaid
flowchart LR
    A["dataset/UCI_Credit_Card.csv (30,000 x 25)"] --> B["scripts/pipeline.py: Profiling & Non-Destructive Cleaning"]
    B --> C["dataset/UCI_Credit_Card_cleaned.csv (30,000 x 30)"]
    C --> D["scripts/pipeline.py: Feature Engineering & Statistical Tests"]
    D --> E["dataset/UCI_Credit_Card_transformed.csv (30,000 x 50)"]
    D --> F["dataset/analysis_summary.json"]
    E & F --> G["scripts/validate_pipeline.py: Reconciliation Assertions"]
    E & F --> H["dashboard/python/backend/main.py (FastAPI)"]
    H --> I["dashboard/python/frontend/src/app/page.tsx (Next.js Dashboard)"]
```

## Dashboard

The interactive dark-mode analytics dashboard translates portfolio statistics, six-month repayment trajectories, segment distributions, cohort matrices, and multivariate driver rankings into an executive decision workspace for credit risk managers, collections teams, and portfolio analysts. Built with a FastAPI data service and a Next.js + Recharts frontend, the dashboard queries the transformed 30,000-record dataset in real time.

![Credit Card Default Risk Driver Analysis — Full-Page Dashboard](dashboard/exports/dashboard_full-page.png)

The full-page layout pairs a persistent left navigation and risk-tier sidebar (`dashboard-sidebar`) with a top six-filter control bar, six headline KPI summary cards, two six-month behavioral trajectory charts (`M6` to `M1`), four comparative segment and utilization charts, a `limit_tier x recent_pay_status` cohort heatmap alongside the top-eight multivariable risk driver ranking, a searchable and sortable client risk table, and bottom cards summarizing key insights, strategic recommendations, and operational methodology boundaries.

**Key Performance Indicators (KPIs):**
- **Total Active Clients:** `30,000` cardholders (`6,636` defaulted vs `23,364` non-defaulted) dynamically updated across active filters.
- **Default Rate:** `22.12%` portfolio baseline with dynamic percentage-point variance badges when segments are filtered.
- **Default Limit Exposure:** `863,407,680` (`17.18%` of total `5,024,529,680` credit limit exposure) concentrated in defaulting accounts.
- **Mean Credit Utilization:** `37.30%` average six-month utilization alongside `140,000` median credit limit.
- **Median Payment-to-Bill Ratio:** `9.45%` overall (`11.97%` for non-defaults vs `5.97%` for defaults), tracking repayment coverage.
- **Ever Delinquent Prevalence:** `33.56%` (`10,069` clients) with at least one late payment month across `M6`–`M1`.

**Interactive Features & Slicers:**
- **Six Global Portfolio Slicers:** Synchronized dropdown filters for Risk Segment, Credit Limit Tier, Recent Payment Status (`M1`), Education, Age Group, and Gender, with a one-click reset button.
- **Sidebar Quick Risk-Tier Switcher:** Instant single-click focus across All Segments, Critical Risk, High Risk, Medium Risk, and Low Risk tiers, updating the active coverage footer.
- **Client Profile Data Table:** Server-paginated table (`8` rows per page across `30,000` accounts) supporting ID search and ascending/descending sorting by delinquency, limit, balance, utilization, and target outcome.
- **Live Backend Aggregation:** All KPI cards, trajectories, segment charts, and cohort cells recompute directly from `UCI_Credit_Card_transformed.csv` via `/api/dashboard` and `/api/clients`.

**Deliverable & Access Links:**
- **Full-Page Dashboard Export:** [dashboard/exports/dashboard_full-page.png](dashboard/exports/dashboard_full-page.png)
- **Backend API Source:** [dashboard/python/backend/main.py](dashboard/python/backend/main.py)
- **Frontend Application Source:** [dashboard/python/frontend/src/app/page.tsx](dashboard/python/frontend/src/app/page.tsx)

## Data Visualizations

The analytical findings and strategic roadmap are structured across 15 presentation slides (`Slide 01` through `Slide 15`) exported from Canva in high-contrast dark mode to maintain visual continuity with the dashboard:

### Slide 01 — Cover Slide: Credit Card Default Risk Driver Analysis

![Slide 01 — Cover Slide: Credit Card Default Risk Driver Analysis](screenshots/Slide%2001.webp)

The opening cover slide establishes the project title (`Credit Card Default Risk Driver Analysis`), evaluation year (`2026`), and analyst attribution (`Yohanes Dimas Pratama — Data Analyst`) over a dark navy visual canvas with a crimson accent rule. It sets the executive framing for a decision-oriented credit risk review rather than a purely academic modeling exercise.

### Slide 02 — Executive Summary: Three Core Portfolio Risk Signals

![Slide 02 — Executive Summary: Three Core Portfolio Risk Signals](screenshots/Slide%2002.webp)

Three side-by-side summary cards highlight the dominant portfolio indicators: most-recent repayment status (`PAY_0` / `PAY_1`) as the most direct risk trigger, six-month delinquency trajectory as a stronger signal than single-month snapshots, and the `22.12%` baseline default rate (`6,636` out of `30,000` clients). This executive snapshot immediately directs stakeholder attention toward behavioral timing and portfolio-scale intervention value.

### Slide 03 — Business Context & Problem Statement

![Slide 03 — Business Context & Problem Statement](screenshots/Slide%2003.webp)

A four-stage process flow traces how early payment behavior deteriorates into repeated delinquency and credit losses unless intercepted by timely early intervention. By framing the core business question around who to prioritize, when to reach out, and which action is proportional, the slide anchors the analysis in operational collections economics.

### Slide 04 — Business Objectives & Five Analytical Questions

![Slide 04 — Business Objectives & Five Analytical Questions](screenshots/Slide%2004.webp)

Five numbered cards map out the analytical inquiry from establishing the baseline default rate (`01`) and identifying primary behavioral drivers (`02`) to tracking six-month trajectories (`03`), testing credit limit and utilization interactions (`04`), and evaluating cohort resilience (`05`). Structuring the investigation around these five questions ensures every subsequent chart ties back to a specific risk management decision.

### Slide 05 — Dataset Overview & Scope

![Slide 05 — Dataset Overview & Scope](screenshots/Slide%2005.webp)

Four metric cards summarize the scope of the UCI Default of Credit Card Clients dataset: `30,000` client-level observations, `6,636` default events, `23` predictor attributes, and `6` consecutive months of historical billing and repayment records. A concise footer clarifies the variable groups—demographics, credit limit, statement bills, payments, delinquency statuses, and next-month default target—along with monetary unit conventions.

### Slide 06 — Data Quality & Non-Destructive Preparation

![Slide 06 — Data Quality & Non-Destructive Preparation](screenshots/Slide%2006.webp)

A four-step pipeline diagram illustrates schema and range auditing, validation of anomalous categories, behavioral and utilization feature engineering, and full 30,000-row reconciliation. The guardrail note emphasizes that unusual `PAY` categories and financial edge cases were explicitly preserved, mapped, and flagged rather than silently deleted.

### Slide 07 — Analytical Methodology & Associative Framework

![Slide 07 — Analytical Methodology & Associative Framework](screenshots/Slide%2007.webp)

Five sequential blocks outline the analytical progression from profiling (`01`) and bivariate comparison (`02`) to cohort cross-tabulation (`03`), multivariable effect ranking (`04`), and actionable recommendations (`05`). The methodology explicitly states that cross-tabulations, trend comparisons, cohort segmentation, and statistical tests establish associative driver priority without claiming causal proof.

### Slide 08 — Overall Portfolio Performance Overview

![Slide 08 — Overall Portfolio Performance Overview](screenshots/Slide%2008.webp)

Four headline KPI tiles establish the benchmark against which all segments are evaluated: `30,000` total cardholders, `6,636` defaulting accounts, a `22.12%` default rate, and a `77.88%` non-default rate. Because nearly one in five accounts defaults, even modest improvements in early-stage cure rates translate into material portfolio loss reduction.

### Slide 09 — Key Findings I: Dominance of Recent Repayment Status

![Slide 09 — Key Findings I: Dominance of Recent Repayment Status](screenshots/Slide%2009.webp)

A comparative bar chart demonstrates how default rates escalate sharply as recent payment status (`PAY_0` / `PAY_1`) worsens from on-time/settled (`<=0`) through one month late (`1`) to two months (`2`) and three or more months late (`3+`). The adjacent callout highlights the steep risk multiplier (`5.6x` in visual summary; `5.43x` exact pipeline ratio between `PAY_1 >= 2` at `69.55%` and revolving on time at `12.81%`), proving recent delinquency status is the single sharpest near-term risk separator.

### Slide 10 — Key Findings II: Six-Month Trajectory Divergence

![Slide 10 — Key Findings II: Six-Month Trajectory Divergence](screenshots/Slide%2010.webp)

A dual-line trajectory chart contrasts the standardized delinquency progression from month `-6` (`M6`) to month `-1` (`M1`), showing defaulting accounts rising steadily while non-defaulting accounts remain flat near the baseline. The operational takeaway advises risk teams to trigger reviews after two consecutive deteriorating periods rather than waiting for final-month balance spikes.

### Slide 11 — Key Findings III: Credit Limit, Utilization & Cohort Pattern

![Slide 11 — Key Findings III: Credit Limit, Utilization & Cohort Pattern](screenshots/Slide%2011.webp)

Grouped bar comparisons across low, medium, and high credit limit tiers split by low versus high utilization reveal that elevated utilization consistently amplifies default risk across every limit tier. This visual refutes the assumption that high-limit cardholders are inherently safe and supports using cohort calibration instead of static credit-line stereotypes.

### Slide 12 — Business Insights & Operational Implications

![Slide 12 — Business Insights & Operational Implications](screenshots/Slide%2012.webp)

A three-column translation matrix bridges empirical findings (`PAY_0` dominance, six-month trajectory divergence, and utilization context) to operational implications (accelerated early warning, trajectory monitoring, and cohort calibration) and concrete risk decisions (outreach prioritization, payment strategy adjustments, and credit limit reviews). Every insight is directly paired with an actionable portfolio lever.

### Slide 13 — 90-Day Strategic Action Plan & Monitoring KPIs

![Slide 13 — 90-Day Strategic Action Plan & Monitoring KPIs](screenshots/Slide%2013.webp)

Three phased implementation cards organize interventions across `0–30` days (rule-based early warning on `PAY_0` plus two-period deterioration), `31–60` days (cohort-calibrated thresholds and treatments), and `61–90` days (champion–challenger testing for net loss impact and fairness). The bottom KPI bar specifies six governance metrics: default rate, cure rate, roll rate, contact rate, approval impact, and fairness gap.

### Slide 14 — Conclusion & Next Steps

![Slide 14 — Conclusion & Next Steps](screenshots/Slide%2014.webp)

The closing synthesis slide reinforces three core strategic principles: intervene earlier, sharpen outreach prioritization, and maintain tighter risk control. It directs stakeholders to start with deterministic `PAY_1` and payment-trend rules, calibrate thresholds by cohort, and validate causal lift through controlled experiments before full deployment.

### Slide 15 — Appendix: Statistical Validation & Reproducibility

![Slide 15 — Appendix: Statistical Validation & Reproducibility](screenshots/Slide%2015.webp)

Four structured reference rows document the supporting validation pillars: Chi-square and effect-size testing for categorical associations, sensitivity checks on `PAY` category definitions, explicit observational limitations distinguishing association from causation, and full reproducibility via the data dictionary, transform log, and versioned Python pipeline. A closing note reminds stakeholders to reconcile slide figures against `analysis_summary.json` prior to production policy changes.

## Key Findings & Insights

The empirical investigation demonstrates that short-term repayment behavior and credit capacity strain drive default risk far more strongly than static demographic characteristics.

- **Recent Repayment Status (`PAY_1`) Is the #1 Predictor:** Moving from on-time revolving (`12.81%` default rate) to 1-month late (`33.95%`) and 2+ months late (`69.55%`) produces a 5.43x surge in default risk; the `3,130` accounts in the `2+` bucket (10.43% of clients) generate `32.81%` (`2,177`) of all defaults.
- **Monotonic Delinquency Accumulation (`0` to `6` Months):** Every additional delinquent month increases default risk linearly—from `11.71%` at `0` delinquent months (`19,931` clients) to `29.82%` (`1` month), `50.87%` (`3` months), and `70.32%` (`6` months, `943 / 1,341` clients).
- **Widening Six-Month Trajectory & Stagnant Repayments:** Between `M6` and `M1`, delinquency prevalence among defaulters more than doubles from `24.28%` to `51.67%` and average bills climb from `38,271` to `48,509`, while monthly payments remain stagnant around `3,156–3,441` (nearly half the `5,248–6,640` paid by non-defaulters).
- **Critical Risk Concentration (`Risiko Kritis`):** The `8,380` accounts in the rule-based Critical Risk tier (`27.93%` of the portfolio) hold `948,352,000` in credit limits, experience a `46.30%` default rate, and account for `58.47%` (`3,880 / 6,636`) of all defaults.
- **High Limits Fail to Protect Severely Delinquent Accounts:** While low credit limit accounts (`<=50K`) suffer a `31.79%` overall default rate vs `13.98%` for high limits (`>240K`), cohort analysis reveals that once accounts reach `2+` months late, high-limit clients default at `69.26%` (`205 / 296`), virtually identical to low-limit clients at `69.07%`.
- **Demographics Carry Minimal Explanatory Power:** Cramér's `V` for gender (`0.0399`), age group (`0.0392`), and marital status (`0.0306`) is 5x–14x weaker than behavioral indicators (`0.3709–0.4223`), and continuous `AGE` shows no statistically significant difference (`p = 0.3725`).

| Finding | Evidence / Metric | Interpretation |
|---|---|---|
| Portfolio Default Baseline | `22.12%` (`6,636 / 30,000`), `863.4M` limit exposure (`17.18%`) | Nearly 1 in 5 accounts defaults, making early roll-rate containment commercially material |
| Recent Repayment Dominance | `PAY_1` RF importance `27.48%`, Cramér's `V = 0.4223`, `69.55%` DR at `2+` mos late | Immediate delinquency status is the strongest operational trigger for intervention |
| Delinquency Persistence | `delinquent_months_count` Spearman `ρ = 0.3877`, `OR = 2.14x` per 1 SD, `70.32%` DR at 6 mos | Repeated late payments reflect chronic liquidity stress rather than one-off oversight |
| Repayment Coverage Gap | Median `payment_to_bill_ratio` `5.97%` (Default) vs `11.97%` (Non-Default), `p = 2.05e-117` | Defaulters cover half as much of their monthly bill while balances continue rising |
| Utilization & Limit Tier | Low limit `<=50K`: `31.79%` DR & `56.97%` avg util vs `>240K`: `13.98%` DR & `19.93%` util | High utilization combined with low credit buffers elevates vulnerability |
| Cohort Resilience Ceiling | At `PAY_1 >= 2`: `>240K` DR = `69.26%` vs `<=50K` DR = `69.07%` | Credit limit size loses protective power once severe delinquency begins |

## Reporting & Business Recommendations

The evidence indicates that the highest-leverage risk interventions occur during the transition from on-time revolving (`PAY_1 = 0`, `12.81%` risk) to first-month delinquency (`PAY_1 = 1`, `33.95%` risk) and within persistent utilization-strained accounts—while treating all findings as observational associations to be validated through controlled pilot experiments before policy rollout.

1. **Automated Early-Warning Intervention at First-Month Delinquency (`PAY_1 = 1` — High Priority):** Deploy automated multi-channel reminders three days post-due date, temporary credit-limit freezes, and structured installment offers for the `3,688` accounts at `PAY_1 = 1` to curb roll-rate escalation toward `PAY_1 >= 2` (`69.55%` default risk), tracking monthly `PAY=1 -> PAY>=2` roll rate and cure rate.
2. **Utilization & Payment-Coverage Triggers in Lower Limit Tiers (`<=140K` — High Priority):** Configure automated monitoring alerts whenever accounts with `LIMIT_BAL <= 140,000` combine `avg_utilization >= 50%`, `payment_to_bill_ratio < 8%`, and rising six-month balances (`BILL_AMT1 > BILL_AMT6`) to address the tier generating `65.13%` of portfolio defaults.
3. **Intensive Collections & Exposure Triage on Critical Risk Accounts (`Risiko Kritis` — High Priority):** Prioritize proactive outreach and credit-line reviews across the `8,380` Critical Risk accounts (`58.47%` of all defaults), giving immediate weight to the `296` high-limit (`>240K`) accounts already `2+` months delinquent where individual exposure is largest.
4. **Behavior-Driven Underwriting & Champion–Challenger Validation (`31–90` Days — Medium Priority):** Replace static demographic proxies with rolling six-month behavioral metrics (`delinquent_months_count`, `avg_utilization`, `PAY_1`) during periodic credit-line reviews, and validate treatment thresholds via randomized champion–challenger A/B pilots tracking default rate, cure rate, approval impact, and fairness gaps.

## Analysis Presentation

The executive 15-slide presentation summarizes the business context, data preparation guardrails, portfolio KPIs, three core analytical findings, 90-day action plan, and statistical appendix for risk leadership in both editable and distribution-ready formats:

- **Executive Summary & Framing:** Portfolio baseline (`22.12%` default rate across `30,000` accounts), problem statement, and five guiding business questions.
- **Methodology & Findings:** Non-destructive data preparation, associative driver hierarchy (`PAY_1`, 6-month trajectory divergence, utilization vs. credit limit cohorts), and cohort resilience limits.
- **Strategic Roadmap:** Phased `0–30`, `31–60`, and `61–90` day operational controls, governance KPIs, and statistical appendix.
- **PowerPoint Deck (`.pptx`):** [Credit Card Default Risk Driver Analysis.pptx](presentation/Credit%20Card%20Default%20Risk%20Driver%20Analysis.pptx)
- **PDF Presentation (`.pdf`):** [Credit Card Default Risk Driver Analysis.pdf](presentation/Credit%20Card%20Default%20Risk%20Driver%20Analysis.pdf)

## Reproducibility & Execution

All metrics, tables, and dashboard datasets can be regenerated directly from the raw CSV using the Python analytical pipeline and served locally through the FastAPI backend and Next.js frontend.

1. **Create a Python virtual environment and install dependencies:**
   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   pip install -r scripts/requirements.txt
   ```
2. **Execute the analytical pipeline and run reconciliation assertions:**
   ```powershell
   python scripts/pipeline.py
   python scripts/validate_pipeline.py
   ```
3. **Start the FastAPI analytical data service (Terminal 1):**
   ```powershell
   cd dashboard/python/backend
   uvicorn main:app --reload --port 8000
   ```
4. **Install frontend packages and launch the Next.js dashboard (Terminal 2):**
   ```powershell
   cd dashboard/python/frontend
   npm install
   npm run dev
   ```
5. **Inspect interactive results:** Open `http://localhost:3000` in your browser to explore live filters, cohort matrices, and paginated client profiles, or view the exported static full-page dashboard at [dashboard/exports/dashboard_full-page.png](dashboard/exports/dashboard_full-page.png).

## Contributing

Contributions that enhance statistical diagnostics, pipeline validation, or dashboard accessibility are welcome through standard GitHub pull requests:

1. Fork the repository.
2. Create a branch for the change.
3. Make the changes.
4. Validate or test the changes when applicable (including running `python scripts/validate_pipeline.py`).
5. Commit and push the branch.
6. Open a pull request with a clear explanation.

## License

This project is licensed under the MIT License.
See the [LICENSE](LICENSE) file for details.

## Author & Contact

**Yohanes Dimas Pratama**

- GitHub: [github.com/weztcy](https://github.com/weztcy)
- Portfolio: [yohanesdimas.com](https://yohanesdimas.com)
- LinkedIn: [linkedin.com/in/yohanes-dimas](https://www.linkedin.com/in/yohanes-dimas)
