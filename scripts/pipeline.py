"""
Reproducible Analytical Pipeline for Credit Card Default Risk Driver Analysis.

Executes Data Profiling (Stage 3), Data Cleaning (Stage 4), Data Transformation (Stage 5),
Exploratory Data Analysis (Stage 6), and Statistical & Driver Analysis (Stage 7).
Outputs cleaned/transformed datasets and verified JSON summary artifacts to dataset/.
"""

from __future__ import annotations

import json
import math
from pathlib import Path
from typing import Any

import numpy as np
import pandas as pd
from scipy import stats
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import roc_auc_score, average_precision_score
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

PROJECT_ROOT = Path(__file__).resolve().parent.parent
DATASET_DIR = PROJECT_ROOT / "dataset"
RAW_PATH = DATASET_DIR / "UCI_Credit_Card.csv"
CLEANED_PATH = DATASET_DIR / "UCI_Credit_Card_cleaned.csv"
TRANSFORMED_PATH = DATASET_DIR / "UCI_Credit_Card_transformed.csv"
SUMMARY_PATH = DATASET_DIR / "analysis_summary.json"


def cramers_v(contingency: pd.DataFrame) -> tuple[float, float, float, int]:
    """Compute Chi-square statistic, p-value, Cramér's V, and degrees of freedom."""
    chi2, p_val, dof, _ = stats.chi2_contingency(contingency)
    n = contingency.to_numpy().sum()
    min_dim = min(contingency.shape) - 1
    v = math.sqrt(chi2 / (n * min_dim)) if n > 0 and min_dim > 0 else 0.0
    return float(chi2), float(p_val), float(v), int(dof)


def iqr_outlier_stats(series: pd.Series) -> dict[str, Any]:
    """Compute IQR bounds and outlier counts for a numeric series."""
    q1 = float(series.quantile(0.25))
    q3 = float(series.quantile(0.75))
    iqr = q3 - q1
    lower = q1 - 1.5 * iqr
    upper = q3 + 1.5 * iqr
    below = int((series < lower).sum())
    above = int((series > upper).sum())
    total = below + above
    return {
        "q1": round(q1, 2),
        "q3": round(q3, 2),
        "iqr": round(iqr, 2),
        "lower_bound": round(lower, 2),
        "upper_bound": round(upper, 2),
        "outliers_below": below,
        "outliers_above": above,
        "outliers_total": total,
        "outliers_pct": round(total / len(series) * 100, 2),
    }


def categorize_recent_pay(val: int) -> str:
    if val == -2:
        return "Tidak Aktif (-2)"
    if val == -1:
        return "Lunas Penuh (-1)"
    if val == 0:
        return "Revolving Tepat Waktu (0)"
    if val == 1:
        return "Terlambat 1 Bulan (1)"
    return "Terlambat 2+ Bulan (2+)"


def assign_risk_segment(row: pd.Series) -> str:
    if row["max_delinquency"] >= 2 or row["PAY_1"] >= 2:
        return "Risiko Kritis"
    if row["PAY_1"] == 1 or row["delinquent_months_count"] >= 2:
        return "Risiko Tinggi"
    if row["delinquent_months_count"] == 1 or row["avg_utilization"] >= 0.70:
        return "Risiko Menengah"
    return "Risiko Rendah"


def run_pipeline() -> dict[str, Any]:
    raw_df = pd.read_csv(RAW_PATH)

    # ------------------------------------------------------------------
    # STAGE 3: DATA PROFILING & QUALITY ASSESSMENT (ON RAW DATA)
    # ------------------------------------------------------------------
    pay_cols_raw = ["PAY_0", "PAY_2", "PAY_3", "PAY_4", "PAY_5", "PAY_6"]
    bill_cols = [f"BILL_AMT{i}" for i in range(1, 7)]
    pay_amt_cols = [f"PAY_AMT{i}" for i in range(1, 7)]
    num_cols_profile = ["LIMIT_BAL", "AGE"] + bill_cols + pay_amt_cols

    desc_stats = {}
    iqr_stats = {}
    for col in num_cols_profile:
        s = raw_df[col]
        desc_stats[col] = {
            "count": int(s.count()),
            "mean": round(float(s.mean()), 2),
            "std": round(float(s.std()), 2),
            "min": round(float(s.min()), 2),
            "p25": round(float(s.quantile(0.25)), 2),
            "median": round(float(s.median()), 2),
            "p75": round(float(s.quantile(0.75)), 2),
            "max": round(float(s.max()), 2),
            "skew": round(float(s.skew()), 3),
        }
        iqr_stats[col] = iqr_outlier_stats(s)

    edu_undoc = int(raw_df["EDUCATION"].isin([0, 5, 6]).sum())
    mar_undoc = int((raw_df["MARRIAGE"] == 0).sum())
    dupes_excl_id = int(raw_df.drop(columns=["ID"]).duplicated().sum())

    neg_bill_counts = {col: int((raw_df[col] < 0).sum()) for col in bill_cols}
    over_limit_counts = {
        col: int((raw_df[col] > raw_df["LIMIT_BAL"]).sum()) for col in bill_cols
    }
    any_neg_bill = int((raw_df[bill_cols] < 0).any(axis=1).sum())
    any_over_limit = int(
        raw_df[bill_cols].gt(raw_df["LIMIT_BAL"], axis=0).any(axis=1).sum()
    )

    profiling = {
        "rows": int(raw_df.shape[0]),
        "columns": int(raw_df.shape[1]),
        "total_cells": int(raw_df.size),
        "missing_cells": int(raw_df.isnull().sum().sum()),
        "completeness_pct": 100.0,
        "id_unique_count": int(raw_df["ID"].nunique()),
        "exact_row_duplicates": int(raw_df.duplicated().sum()),
        "profile_duplicates_excl_id": dupes_excl_id,
        "education_undocumented_codes": {
            "0": int((raw_df["EDUCATION"] == 0).sum()),
            "5": int((raw_df["EDUCATION"] == 5).sum()),
            "6": int((raw_df["EDUCATION"] == 6).sum()),
            "total": edu_undoc,
            "pct": round(edu_undoc / len(raw_df) * 100, 2),
        },
        "marriage_undocumented_codes": {
            "0": mar_undoc,
            "pct": round(mar_undoc / len(raw_df) * 100, 2),
        },
        "negative_bill_counts": neg_bill_counts,
        "any_negative_bill_clients": any_neg_bill,
        "over_limit_counts": over_limit_counts,
        "any_over_limit_clients": any_over_limit,
        "descriptive_stats": desc_stats,
        "iqr_outliers": iqr_stats,
    }

    # ------------------------------------------------------------------
    # STAGE 4: DATA CLEANING
    # ------------------------------------------------------------------
    clean_df = raw_df.copy()
    clean_df = clean_df.rename(
        columns={
            "PAY_0": "PAY_1",
            "default.payment.next.month": "default_next_month",
        }
    )

    # Preserve raw codes for auditability before harmonizing undocumented codes
    clean_df["EDUCATION_RAW"] = clean_df["EDUCATION"]
    clean_df["MARRIAGE_RAW"] = clean_df["MARRIAGE"]

    clean_df["EDUCATION"] = clean_df["EDUCATION"].replace({0: 4, 5: 4, 6: 4})
    clean_df["MARRIAGE"] = clean_df["MARRIAGE"].replace({0: 3})

    # Audit flags (retain records, do not silently drop valid extremes or profile twins)
    clean_df["is_duplicate_profile"] = clean_df.drop(
        columns=["ID", "EDUCATION_RAW", "MARRIAGE_RAW"]
    ).duplicated(keep=False).astype(int)
    clean_df["has_negative_bill"] = (clean_df[bill_cols] < 0).any(axis=1).astype(int)
    clean_df["has_over_limit"] = (
        clean_df[bill_cols].gt(clean_df["LIMIT_BAL"], axis=0).any(axis=1).astype(int)
    )

    # Enforce integer types on categorical & repayment code fields
    int_cols = [
        "ID", "SEX", "EDUCATION", "MARRIAGE", "AGE",
        "PAY_1", "PAY_2", "PAY_3", "PAY_4", "PAY_5", "PAY_6",
        "default_next_month", "EDUCATION_RAW", "MARRIAGE_RAW",
        "is_duplicate_profile", "has_negative_bill", "has_over_limit",
    ]
    for c in int_cols:
        clean_df[c] = clean_df[c].astype(int)

    clean_df.to_csv(CLEANED_PATH, index=False)

    # ------------------------------------------------------------------
    # STAGE 5: DATA TRANSFORMATION & FEATURE ENGINEERING
    # ------------------------------------------------------------------
    df = clean_df.copy()
    pay_cols = [f"PAY_{i}" for i in range(1, 7)]

    df["sex_label"] = df["SEX"].map({1: "Laki-laki", 2: "Perempuan"})
    df["education_label"] = df["EDUCATION"].map(
        {1: "Pascasarjana", 2: "Sarjana", 3: "SMA", 4: "Lainnya"}
    )
    df["marriage_label"] = df["MARRIAGE"].map(
        {1: "Menikah", 2: "Lajang", 3: "Lainnya"}
    )

    df["age_group"] = pd.cut(
        df["AGE"],
        bins=[20, 29, 39, 49, 59, 100],
        labels=["21–29", "30–39", "40–49", "50–59", "60+"],
    ).astype(str)

    df["limit_tier"] = pd.cut(
        df["LIMIT_BAL"],
        bins=[0, 50000, 140000, 240000, 10000000],
        labels=[
            "Rendah (<=50K)",
            "Menengah Bawah (50K–140K)",
            "Menengah Atas (140K–240K)",
            "Tinggi (>240K)",
        ],
    ).astype(str)

    df["avg_bill_amt"] = df[bill_cols].mean(axis=1).round(2)
    df["max_bill_amt"] = df[bill_cols].max(axis=1).round(2)
    df["total_bill_amt"] = df[bill_cols].sum(axis=1).round(2)
    df["avg_pay_amt"] = df[pay_amt_cols].mean(axis=1).round(2)
    df["total_pay_amt"] = df[pay_amt_cols].sum(axis=1).round(2)

    df["utilization_m1"] = (df["BILL_AMT1"] / df["LIMIT_BAL"]).round(4)
    df["avg_utilization"] = (df["avg_bill_amt"] / df["LIMIT_BAL"]).round(4)
    df["max_utilization"] = (df["max_bill_amt"] / df["LIMIT_BAL"]).round(4)

    df["payment_to_bill_ratio"] = np.where(
        df["total_bill_amt"] > 0,
        np.clip(df["total_pay_amt"] / df["total_bill_amt"], 0, 5),
        np.nan,
    )
    df["payment_to_bill_ratio"] = df["payment_to_bill_ratio"].round(4)

    df["bill_trend_m6_to_m1"] = (df["BILL_AMT1"] - df["BILL_AMT6"]).round(2)
    df["max_delinquency"] = df[pay_cols].max(axis=1).astype(int)
    df["delinquent_months_count"] = (df[pay_cols] >= 1).sum(axis=1).astype(int)
    df["severe_delinquency_flag"] = (df["max_delinquency"] >= 2).astype(int)
    df["recent_pay_status_label"] = df["PAY_1"].apply(categorize_recent_pay)
    df["risk_segment"] = df.apply(assign_risk_segment, axis=1)

    df.to_csv(TRANSFORMED_PATH, index=False)

    # ------------------------------------------------------------------
    # STAGE 6 & 7: EDA, COMPARATIVE, SEGMENTATION, & STATISTICAL ANALYSIS
    # ------------------------------------------------------------------
    total_clients = int(len(df))
    total_defaults = int(df["default_next_month"].sum())
    default_rate = round(total_defaults / total_clients * 100, 2)
    total_limit_exposure = float(df["LIMIT_BAL"].sum())
    default_limit_exposure = float(
        df.loc[df["default_next_month"] == 1, "LIMIT_BAL"].sum()
    )
    total_bill_m1 = float(df["BILL_AMT1"].sum())
    default_bill_m1 = float(
        df.loc[df["default_next_month"] == 1, "BILL_AMT1"].sum()
    )

    kpis = {
        "total_clients": total_clients,
        "total_defaults": total_defaults,
        "total_non_defaults": total_clients - total_defaults,
        "default_rate_pct": default_rate,
        "total_limit_exposure": round(total_limit_exposure, 2),
        "default_limit_exposure": round(default_limit_exposure, 2),
        "default_limit_share_pct": round(
            default_limit_exposure / total_limit_exposure * 100, 2
        ),
        "total_bill_m1": round(total_bill_m1, 2),
        "default_bill_m1": round(default_bill_m1, 2),
        "median_limit_bal": round(float(df["LIMIT_BAL"].median()), 2),
        "mean_limit_bal": round(float(df["LIMIT_BAL"].mean()), 2),
        "mean_avg_utilization_pct": round(float(df["avg_utilization"].mean() * 100), 2),
        "median_avg_utilization_pct": round(
            float(df["avg_utilization"].median() * 100), 2
        ),
        "ever_delinquent_clients": int((df["delinquent_months_count"] >= 1).sum()),
        "ever_delinquent_pct": round(
            float((df["delinquent_months_count"] >= 1).mean() * 100), 2
        ),
    }

    # Segment breakdowns & Chi-square tests
    segment_dimensions = [
        "sex_label",
        "education_label",
        "marriage_label",
        "age_group",
        "limit_tier",
        "recent_pay_status_label",
        "delinquent_months_count",
        "risk_segment",
    ]
    segments_summary: dict[str, list[dict[str, Any]]] = {}
    chi2_tests: dict[str, dict[str, Any]] = {}

    for dim in segment_dimensions:
        grp = (
            df.groupby(dim, observed=False)
            .agg(
                clients=("ID", "count"),
                defaults=("default_next_month", "sum"),
                avg_limit=("LIMIT_BAL", "mean"),
                median_limit=("LIMIT_BAL", "median"),
                avg_bill_m1=("BILL_AMT1", "mean"),
                avg_util=("avg_utilization", "mean"),
                total_limit=("LIMIT_BAL", "sum"),
            )
            .reset_index()
        )
        grp["default_rate_pct"] = (grp["defaults"] / grp["clients"] * 100).round(2)
        grp["client_share_pct"] = (grp["clients"] / total_clients * 100).round(2)
        grp["default_share_pct"] = (grp["defaults"] / total_defaults * 100).round(2)

        records = []
        for _, r in grp.iterrows():
            records.append(
                {
                    "segment": str(r[dim]),
                    "clients": int(r["clients"]),
                    "defaults": int(r["defaults"]),
                    "default_rate_pct": float(r["default_rate_pct"]),
                    "client_share_pct": float(r["client_share_pct"]),
                    "default_share_pct": float(r["default_share_pct"]),
                    "avg_limit": round(float(r["avg_limit"]), 2),
                    "median_limit": round(float(r["median_limit"]), 2),
                    "avg_bill_m1": round(float(r["avg_bill_m1"]), 2),
                    "avg_util_pct": round(float(r["avg_util"] * 100), 2),
                    "total_limit": round(float(r["total_limit"]), 2),
                }
            )
        segments_summary[dim] = records

        ct = pd.crosstab(df[dim], df["default_next_month"])
        chi2, p_val, v, dof = cramers_v(ct)
        chi2_tests[dim] = {
            "chi2": round(chi2, 4),
            "p_value": float(f"{p_val:.4e}") if p_val > 0 else 0.0,
            "cramers_v": round(v, 4),
            "dof": dof,
        }

    # 6-month trajectory (M6 = April/Bulan -6 up to M1 = September/Bulan -1)
    month_order = [
        (6, "Bulan 1 (M6)"),
        (5, "Bulan 2 (M5)"),
        (4, "Bulan 3 (M4)"),
        (3, "Bulan 4 (M3)"),
        (2, "Bulan 5 (M2)"),
        (1, "Bulan 6 (M1)"),
    ]
    monthly_trajectory = []
    for idx, label in month_order:
        b_col = f"BILL_AMT{idx}"
        p_col = f"PAY_AMT{idx}"
        st_col = f"PAY_{idx}"
        sub_def = df[df["default_next_month"] == 1]
        sub_non = df[df["default_next_month"] == 0]
        monthly_trajectory.append(
            {
                "month_code": f"M{idx}",
                "label": label,
                "overall_avg_bill": round(float(df[b_col].mean()), 2),
                "overall_avg_pay": round(float(df[p_col].mean()), 2),
                "overall_delinquent_rate_pct": round(
                    float((df[st_col] >= 1).mean() * 100), 2
                ),
                "default_avg_bill": round(float(sub_def[b_col].mean()), 2),
                "non_default_avg_bill": round(float(sub_non[b_col].mean()), 2),
                "default_avg_pay": round(float(sub_def[p_col].mean()), 2),
                "non_default_avg_pay": round(float(sub_non[p_col].mean()), 2),
                "default_delinquent_rate_pct": round(
                    float((sub_def[st_col] >= 1).mean() * 100), 2
                ),
                "non_default_delinquent_rate_pct": round(
                    float((sub_non[st_col] >= 1).mean() * 100), 2
                ),
            }
        )

    # Mann-Whitney U tests for numeric features
    mann_whitney_features = [
        "LIMIT_BAL",
        "AGE",
        "BILL_AMT1",
        "PAY_AMT1",
        "avg_bill_amt",
        "avg_pay_amt",
        "avg_utilization",
        "payment_to_bill_ratio",
        "delinquent_months_count",
        "max_delinquency",
    ]
    mann_whitney_results = {}
    for feat in mann_whitney_features:
        g0 = df.loc[df["default_next_month"] == 0, feat].dropna()
        g1 = df.loc[df["default_next_month"] == 1, feat].dropna()
        u_stat, p_val = stats.mannwhitneyu(g0, g1, alternative="two-sided")
        # Rank-biserial correlation: 1 - (2U)/(n0*n1)
        rbc = 1.0 - (2.0 * u_stat) / (len(g0) * len(g1))
        mann_whitney_results[feat] = {
            "non_default_median": round(float(g0.median()), 4),
            "default_median": round(float(g1.median()), 4),
            "non_default_mean": round(float(g0.mean()), 4),
            "default_mean": round(float(g1.mean()), 4),
            "u_statistic": round(float(u_stat), 1),
            "p_value": float(f"{p_val:.4e}") if p_val > 0 else 0.0,
            "rank_biserial_r": round(float(rbc), 4),
        }

    # Spearman & Pearson correlations with target
    corr_features = [
        "PAY_1", "PAY_2", "PAY_3", "PAY_4", "PAY_5", "PAY_6",
        "max_delinquency", "delinquent_months_count",
        "LIMIT_BAL", "avg_utilization", "utilization_m1",
        "avg_pay_amt", "PAY_AMT1", "avg_bill_amt", "BILL_AMT1",
        "payment_to_bill_ratio", "AGE",
    ]
    correlations = []
    for feat in corr_features:
        sub = df[[feat, "default_next_month"]].dropna()
        r_pearson, p_pear = stats.pearsonr(sub[feat], sub["default_next_month"])
        r_spearman, p_spear = stats.spearmanr(sub[feat], sub["default_next_month"])
        correlations.append(
            {
                "feature": feat,
                "pearson_r": round(float(r_pearson), 4),
                "spearman_rho": round(float(r_spearman), 4),
                "spearman_p_value": float(f"{p_spear:.4e}") if p_spear > 0 else 0.0,
            }
        )
    correlations.sort(key=lambda x: abs(x["spearman_rho"]), reverse=True)

    # Multivariable associative driver models (Logistic Regression + Random Forest)
    model_features = [
        "LIMIT_BAL", "AGE", "SEX", "EDUCATION", "MARRIAGE",
        "PAY_1", "PAY_2", "PAY_3", "PAY_4", "PAY_5", "PAY_6",
        "BILL_AMT1", "PAY_AMT1", "avg_utilization",
        "delinquent_months_count", "max_delinquency",
    ]
    X = df[model_features].copy()
    y = df["default_next_month"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)

    logreg = LogisticRegression(max_iter=1000, random_state=42)
    logreg.fit(X_train_scaled, y_train)
    y_prob_lr = logreg.predict_proba(X_test_scaled)[:, 1]
    lr_auc = roc_auc_score(y_test, y_prob_lr)
    lr_ap = average_precision_score(y_test, y_prob_lr)

    rf = RandomForestClassifier(
        n_estimators=200, max_depth=10, min_samples_leaf=20, random_state=42, n_jobs=-1
    )
    rf.fit(X_train, y_train)
    y_prob_rf = rf.predict_proba(X_test)[:, 1]
    rf_auc = roc_auc_score(y_test, y_prob_rf)
    rf_ap = average_precision_score(y_test, y_prob_rf)

    driver_rankings = []
    for i, feat in enumerate(model_features):
        coef = float(logreg.coef_[0][i])
        driver_rankings.append(
            {
                "feature": feat,
                "std_log_odds_coef": round(coef, 4),
                "odds_ratio_per_1sd": round(float(math.exp(coef)), 4),
                "rf_importance": round(float(rf.feature_importances_[i]), 4),
            }
        )
    driver_rankings.sort(key=lambda x: x["rf_importance"], reverse=True)

    # Cohort matrix: Recent PAY_1 status x Limit Tier default rates
    cohort_matrix = []
    for lt in [
        "Rendah (<=50K)",
        "Menengah Bawah (50K–140K)",
        "Menengah Atas (140K–240K)",
        "Tinggi (>240K)",
    ]:
        for ps in [
            "Tidak Aktif (-2)",
            "Lunas Penuh (-1)",
            "Revolving Tepat Waktu (0)",
            "Terlambat 1 Bulan (1)",
            "Terlambat 2+ Bulan (2+)",
        ]:
            sub = df[(df["limit_tier"] == lt) & (df["recent_pay_status_label"] == ps)]
            n_sub = int(len(sub))
            d_sub = int(sub["default_next_month"].sum()) if n_sub > 0 else 0
            cohort_matrix.append(
                {
                    "limit_tier": lt,
                    "recent_pay_status": ps,
                    "clients": n_sub,
                    "defaults": d_sub,
                    "default_rate_pct": round(d_sub / n_sub * 100, 2) if n_sub > 0 else 0.0,
                }
            )

    summary = {
        "metadata": {
            "project_title": "Credit Card Default Risk Driver Analysis",
            "method": "Python",
            "raw_rows": int(raw_df.shape[0]),
            "raw_columns": int(raw_df.shape[1]),
            "cleaned_rows": int(clean_df.shape[0]),
            "cleaned_columns": int(clean_df.shape[1]),
            "transformed_rows": int(df.shape[0]),
            "transformed_columns": int(df.shape[1]),
        },
        "profiling": profiling,
        "kpis": kpis,
        "segments": segments_summary,
        "chi2_tests": chi2_tests,
        "monthly_trajectory": monthly_trajectory,
        "mann_whitney_tests": mann_whitney_results,
        "correlations": correlations,
        "predictive_drivers": {
            "train_size": int(len(X_train)),
            "test_size": int(len(X_test)),
            "logistic_regression": {
                "roc_auc": round(float(lr_auc), 4),
                "pr_auc": round(float(lr_ap), 4),
            },
            "random_forest": {
                "roc_auc": round(float(rf_auc), 4),
                "pr_auc": round(float(rf_ap), 4),
            },
            "feature_rankings": driver_rankings,
        },
        "cohort_matrix": cohort_matrix,
    }

    with open(SUMMARY_PATH, "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=2, ensure_ascii=False)

    return summary


if __name__ == "__main__":
    result = run_pipeline()
    print("Pipeline completed successfully.")
    print("KPIs:", json.dumps(result["kpis"], indent=2))
    print("RF AUC:", result["predictive_drivers"]["random_forest"])
    print("LR AUC:", result["predictive_drivers"]["logistic_regression"])
