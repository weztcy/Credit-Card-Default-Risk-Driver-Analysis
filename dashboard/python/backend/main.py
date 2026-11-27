"""
Analytical Data Service for Credit Card Default Risk Driver Analysis Dashboard.
Computes live filtered KPIs, trajectories, segmentations, cohort matrices, and paginated records
directly from dataset/UCI_Credit_Card_transformed.csv and dataset/analysis_summary.json.
"""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any, Optional

import numpy as np
import pandas as pd
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

PROJECT_ROOT = Path(__file__).resolve().parents[3]
TRANSFORMED_PATH = PROJECT_ROOT / "dataset" / "UCI_Credit_Card_transformed.csv"
SUMMARY_PATH = PROJECT_ROOT / "dataset" / "analysis_summary.json"

app = FastAPI(title="Credit Card Risk Data Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

df_global: pd.DataFrame = pd.DataFrame()
summary_global: dict[str, Any] = {}

LIMIT_TIER_ORDER = [
    "Rendah (<=50K)",
    "Menengah Bawah (50K–140K)",
    "Menengah Atas (140K–240K)",
    "Tinggi (>240K)",
]
PAY_STATUS_ORDER = [
    "Tidak Aktif (-2)",
    "Lunas Penuh (-1)",
    "Revolving Tepat Waktu (0)",
    "Terlambat 1 Bulan (1)",
    "Terlambat 2+ Bulan (2+)",
]
RISK_SEGMENT_ORDER = [
    "Risiko Rendah",
    "Risiko Menengah",
    "Risiko Tinggi",
    "Risiko Kritis",
]
AGE_GROUP_ORDER = ["21–29", "30–39", "40–49", "50–59", "60+"]
EDUCATION_ORDER = ["Pascasarjana", "Sarjana", "SMA", "Lainnya"]


@app.on_event("startup")
def load_data() -> None:
    global df_global, summary_global
    if not TRANSFORMED_PATH.exists() or not SUMMARY_PATH.exists():
        raise RuntimeError("Transformed dataset or summary JSON not found.")
    df_global = pd.read_csv(TRANSFORMED_PATH)
    with open(SUMMARY_PATH, encoding="utf-8") as f:
        summary_global = json.load(f)


def apply_filters(
    df: pd.DataFrame,
    risk_segment: Optional[str],
    limit_tier: Optional[str],
    recent_pay_status: Optional[str],
    education: Optional[str],
    age_group: Optional[str],
    sex: Optional[str],
) -> pd.DataFrame:
    sub = df
    if risk_segment and risk_segment != "ALL":
        sub = sub[sub["risk_segment"] == risk_segment]
    if limit_tier and limit_tier != "ALL":
        sub = sub[sub["limit_tier"] == limit_tier]
    if recent_pay_status and recent_pay_status != "ALL":
        sub = sub[sub["recent_pay_status_label"] == recent_pay_status]
    if education and education != "ALL":
        sub = sub[sub["education_label"] == education]
    if age_group and age_group != "ALL":
        sub = sub[sub["age_group"] == age_group]
    if sex and sex != "ALL":
        sub = sub[sub["sex_label"] == sex]
    return sub


def build_segment_list(
    sub: pd.DataFrame, col: str, order: Optional[list[str]] = None
) -> list[dict[str, Any]]:
    total_n = len(sub)
    total_d = int(sub["default_next_month"].sum()) if total_n > 0 else 0
    if total_n == 0:
        return []
    grp = (
        sub.groupby(col, observed=False)
        .agg(
            clients=("ID", "count"),
            defaults=("default_next_month", "sum"),
            avg_limit=("LIMIT_BAL", "mean"),
            avg_util=("avg_utilization", "mean"),
            avg_bill=("BILL_AMT1", "mean"),
            total_limit=("LIMIT_BAL", "sum"),
        )
        .reset_index()
    )
    if order:
        order_map = {k: i for i, k in enumerate(order)}
        grp["_ord"] = grp[col].astype(str).map(order_map).fillna(999)
        grp = grp.sort_values("_ord").drop(columns=["_ord"])

    items = []
    for _, r in grp.iterrows():
        n = int(r["clients"])
        d = int(r["defaults"])
        seg_val = str(int(r[col])) if col == "delinquent_months_count" else str(r[col])
        items.append(
            {
                "segment": seg_val,
                "clients": n,
                "defaults": d,
                "non_defaults": n - d,
                "default_rate_pct": round(d / n * 100, 2) if n > 0 else 0.0,
                "client_share_pct": round(n / total_n * 100, 2),
                "default_share_pct": round(d / total_d * 100, 2) if total_d > 0 else 0.0,
                "avg_limit": round(float(r["avg_limit"]), 0),
                "avg_util_pct": round(float(r["avg_util"] * 100), 2),
                "avg_bill": round(float(r["avg_bill"]), 0),
                "total_limit": round(float(r["total_limit"]), 0),
            }
        )
    return items


@app.get("/api/health")
def health() -> dict[str, Any]:
    return {"status": "ok", "records": int(len(df_global))}


@app.get("/api/filters")
def get_filters() -> dict[str, Any]:
    return {
        "risk_segments": RISK_SEGMENT_ORDER,
        "limit_tiers": LIMIT_TIER_ORDER,
        "recent_pay_statuses": PAY_STATUS_ORDER,
        "educations": EDUCATION_ORDER,
        "age_groups": AGE_GROUP_ORDER,
        "sexes": ["Perempuan", "Laki-laki"],
    }


@app.get("/api/dashboard")
def get_dashboard(
    risk_segment: Optional[str] = Query(default="ALL"),
    limit_tier: Optional[str] = Query(default="ALL"),
    recent_pay_status: Optional[str] = Query(default="ALL"),
    education: Optional[str] = Query(default="ALL"),
    age_group: Optional[str] = Query(default="ALL"),
    sex: Optional[str] = Query(default="ALL"),
) -> dict[str, Any]:
    sub = apply_filters(
        df_global, risk_segment, limit_tier, recent_pay_status, education, age_group, sex
    )
    total_n = int(len(sub))
    if total_n == 0:
        return {
            "empty": True,
            "kpis": {
                "total_clients": 0,
                "total_defaults": 0,
                "total_non_defaults": 0,
                "default_rate_pct": 0.0,
                "portfolio_baseline_rate_pct": summary_global["kpis"]["default_rate_pct"],
                "total_limit_exposure": 0.0,
                "default_limit_exposure": 0.0,
                "default_limit_share_pct": 0.0,
                "median_limit_bal": 0.0,
                "mean_avg_utilization_pct": 0.0,
                "median_payment_ratio_pct": 0.0,
                "ever_delinquent_pct": 0.0,
            },
            "monthly_trajectory": [],
            "segments": {},
            "utilization_buckets": [],
            "cohort_matrix": [],
            "driver_rankings": summary_global["predictive_drivers"]["feature_rankings"][:10],
            "correlations": summary_global["correlations"][:10],
            "model_benchmarks": {
                "logistic_regression_auc": summary_global["predictive_drivers"]["logistic_regression"]["roc_auc"],
                "random_forest_auc": summary_global["predictive_drivers"]["random_forest"]["roc_auc"],
            },
        }

    total_d = int(sub["default_next_month"].sum())
    total_limit = float(sub["LIMIT_BAL"].sum())
    def_limit = float(sub.loc[sub["default_next_month"] == 1, "LIMIT_BAL"].sum())
    pay_ratio_valid = sub["payment_to_bill_ratio"].dropna()

    kpis = {
        "total_clients": total_n,
        "total_defaults": total_d,
        "total_non_defaults": total_n - total_d,
        "default_rate_pct": round(total_d / total_n * 100, 2),
        "portfolio_baseline_rate_pct": summary_global["kpis"]["default_rate_pct"],
        "total_limit_exposure": round(total_limit, 0),
        "default_limit_exposure": round(def_limit, 0),
        "default_limit_share_pct": round(def_limit / total_limit * 100, 2) if total_limit > 0 else 0.0,
        "median_limit_bal": round(float(sub["LIMIT_BAL"].median()), 0),
        "mean_avg_utilization_pct": round(float(sub["avg_utilization"].mean() * 100), 2),
        "median_payment_ratio_pct": round(float(pay_ratio_valid.median() * 100), 2) if len(pay_ratio_valid) > 0 else 0.0,
        "ever_delinquent_pct": round(float((sub["delinquent_months_count"] >= 1).mean() * 100), 2),
    }

    # 6-month trajectory
    month_order = [
        (6, "Bulan 1 (M6)"),
        (5, "Bulan 2 (M5)"),
        (4, "Bulan 3 (M4)"),
        (3, "Bulan 4 (M3)"),
        (2, "Bulan 5 (M2)"),
        (1, "Bulan 6 (M1)"),
    ]
    sub_def = sub[sub["default_next_month"] == 1]
    sub_non = sub[sub["default_next_month"] == 0]
    trajectory = []
    for idx, label in month_order:
        b_col = f"BILL_AMT{idx}"
        p_col = f"PAY_AMT{idx}"
        st_col = f"PAY_{idx}"
        trajectory.append(
            {
                "month_code": f"M{idx}",
                "label": label,
                "overall_delinquent_rate_pct": round(float((sub[st_col] >= 1).mean() * 100), 2),
                "default_delinquent_rate_pct": round(float((sub_def[st_col] >= 1).mean() * 100), 2) if len(sub_def) > 0 else 0.0,
                "non_default_delinquent_rate_pct": round(float((sub_non[st_col] >= 1).mean() * 100), 2) if len(sub_non) > 0 else 0.0,
                "default_avg_bill": round(float(sub_def[b_col].mean()), 0) if len(sub_def) > 0 else 0.0,
                "non_default_avg_bill": round(float(sub_non[b_col].mean()), 0) if len(sub_non) > 0 else 0.0,
                "default_avg_pay": round(float(sub_def[p_col].mean()), 0) if len(sub_def) > 0 else 0.0,
                "non_default_avg_pay": round(float(sub_non[p_col].mean()), 0) if len(sub_non) > 0 else 0.0,
            }
        )

    # Utilization buckets
    util_bins = [-10, 0.0001, 0.25, 0.50, 0.75, 1.0, 100]
    util_labels = ["<=0% (Nol/Kredit)", "0%–25%", "25%–50%", "50%–75%", "75%–100%", ">100% (Over-Limit)"]
    util_cat = pd.cut(sub["avg_utilization"], bins=util_bins, labels=util_labels)
    util_df = sub.assign(util_bucket=util_cat.astype(str))
    utilization_buckets = build_segment_list(util_df, "util_bucket", util_labels)

    # Cohort matrix (Limit Tier x Recent Pay Status)
    cohort_matrix = []
    for lt in LIMIT_TIER_ORDER:
        for ps in PAY_STATUS_ORDER:
            cell = sub[(sub["limit_tier"] == lt) & (sub["recent_pay_status_label"] == ps)]
            cn = int(len(cell))
            cd = int(cell["default_next_month"].sum()) if cn > 0 else 0
            cohort_matrix.append(
                {
                    "limit_tier": lt,
                    "recent_pay_status": ps,
                    "clients": cn,
                    "defaults": cd,
                    "default_rate_pct": round(cd / cn * 100, 2) if cn > 0 else 0.0,
                }
            )

    segments = {
        "recent_pay_status": build_segment_list(sub, "recent_pay_status_label", PAY_STATUS_ORDER),
        "delinquent_months": build_segment_list(
            sub, "delinquent_months_count", [str(i) for i in range(7)]
        ),
        "limit_tier": build_segment_list(sub, "limit_tier", LIMIT_TIER_ORDER),
        "risk_segment": build_segment_list(sub, "risk_segment", RISK_SEGMENT_ORDER),
        "education": build_segment_list(sub, "education_label", EDUCATION_ORDER),
        "age_group": build_segment_list(sub, "age_group", AGE_GROUP_ORDER),
        "sex": build_segment_list(sub, "sex_label"),
    }

    return {
        "empty": False,
        "kpis": kpis,
        "monthly_trajectory": trajectory,
        "segments": segments,
        "utilization_buckets": utilization_buckets,
        "cohort_matrix": cohort_matrix,
        "driver_rankings": summary_global["predictive_drivers"]["feature_rankings"][:10],
        "correlations": summary_global["correlations"][:10],
        "model_benchmarks": {
            "logistic_regression_auc": summary_global["predictive_drivers"]["logistic_regression"]["roc_auc"],
            "random_forest_auc": summary_global["predictive_drivers"]["random_forest"]["roc_auc"],
        },
    }


@app.get("/api/clients")
def get_clients(
    risk_segment: Optional[str] = Query(default="ALL"),
    limit_tier: Optional[str] = Query(default="ALL"),
    recent_pay_status: Optional[str] = Query(default="ALL"),
    education: Optional[str] = Query(default="ALL"),
    age_group: Optional[str] = Query(default="ALL"),
    sex: Optional[str] = Query(default="ALL"),
    search: Optional[str] = Query(default=""),
    sort_by: str = Query(default="max_delinquency"),
    sort_dir: str = Query(default="desc"),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=5, le=50),
) -> dict[str, Any]:
    sub = apply_filters(
        df_global, risk_segment, limit_tier, recent_pay_status, education, age_group, sex
    )
    if search and search.strip():
        q = search.strip()
        sub = sub[sub["ID"].astype(str).str.contains(q, na=False)]

    allowed_sort = {
        "ID", "LIMIT_BAL", "AGE", "BILL_AMT1", "PAY_AMT1",
        "avg_utilization", "delinquent_months_count", "max_delinquency", "default_next_month",
    }
    if sort_by not in allowed_sort:
        sort_by = "max_delinquency"
    ascending = sort_dir.lower() == "asc"
    sub = sub.sort_values(by=[sort_by, "ID"], ascending=[ascending, True])

    total = int(len(sub))
    start = (page - 1) * page_size
    end = start + page_size
    page_df = sub.iloc[start:end]

    rows = []
    for _, r in page_df.iterrows():
        rows.append(
            {
                "id": int(r["ID"]),
                "limit_bal": int(r["LIMIT_BAL"]),
                "limit_tier": str(r["limit_tier"]),
                "sex": str(r["sex_label"]),
                "education": str(r["education_label"]),
                "age": int(r["AGE"]),
                "recent_pay_status": str(r["recent_pay_status_label"]),
                "delinquent_months": int(r["delinquent_months_count"]),
                "max_delinquency": int(r["max_delinquency"]),
                "bill_amt1": round(float(r["BILL_AMT1"]), 0),
                "pay_amt1": round(float(r["PAY_AMT1"]), 0),
                "avg_utilization_pct": round(float(r["avg_utilization"] * 100), 1),
                "risk_segment": str(r["risk_segment"]),
                "default_next_month": int(r["default_next_month"]),
            }
        )

    return {
        "total": total,
        "page": page,
        "page_size": page_size,
        "total_pages": max(1, (total + page_size - 1) // page_size),
        "rows": rows,
    }
