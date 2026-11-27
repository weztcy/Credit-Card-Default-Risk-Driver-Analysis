"""Validation checks ensuring metric reconciliation across raw, cleaned, transformed, and summary outputs."""

import json
from pathlib import Path
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "dataset" / "UCI_Credit_Card.csv"
CLEANED = ROOT / "dataset" / "UCI_Credit_Card_cleaned.csv"
TRANSFORMED = ROOT / "dataset" / "UCI_Credit_Card_transformed.csv"
SUMMARY = ROOT / "dataset" / "analysis_summary.json"


def validate() -> None:
    raw_df = pd.read_csv(RAW)
    clean_df = pd.read_csv(CLEANED)
    trans_df = pd.read_csv(TRANSFORMED)
    with open(SUMMARY, encoding="utf-8") as f:
        summary = json.load(f)

    assert raw_df.shape == (30000, 25), f"Unexpected raw shape: {raw_df.shape}"
    assert len(clean_df) == 30000, "Cleaned row count mismatch"
    assert len(trans_df) == 30000, "Transformed row count mismatch"
    assert clean_df.isnull().sum().sum() == 0, "Cleaned data has unexpected nulls"

    assert int(raw_df["default.payment.next.month"].sum()) == summary["kpis"]["total_defaults"]
    assert float(raw_df["LIMIT_BAL"].sum()) == summary["kpis"]["total_limit_exposure"]
    assert float(raw_df["BILL_AMT1"].sum()) == summary["kpis"]["total_bill_m1"]

    for dim, rows in summary["segments"].items():
        assert sum(r["clients"] for r in rows) == 30000, f"Client sum mismatch in {dim}"
        assert sum(r["defaults"] for r in rows) == 6636, f"Default sum mismatch in {dim}"

    assert trans_df["EDUCATION"].isin([1, 2, 3, 4]).all()
    assert trans_df["MARRIAGE"].isin([1, 2, 3]).all()
    print("All pipeline reconciliation & data integrity checks PASSED.")


if __name__ == "__main__":
    validate()
