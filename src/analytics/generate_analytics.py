
import json
from pathlib import Path

import pandas as pd


# ==========================================================
# PROJECT PATH CONFIGURATION
# ==========================================================

# Resolve the project root independently of the directory
# from which the Python script is executed.
PROJECT_ROOT = Path(__file__).resolve().parents[2]

DATASET_PATH = (
    PROJECT_ROOT / "data" / "raw" / "credit_default.csv"
)

OUTPUT_PATH = (
    PROJECT_ROOT
    / "frontend"
    / "src"
    / "data"
    / "datasetAnalytics.json"
)

TARGET_COLUMN = "default_next_month"


# ==========================================================
# DATASET COLUMN MAPPING
# ==========================================================

# Supports both the original UCI column names and the
# renamed columns used during exploratory data analysis.

COLUMN_MAPPING = {
    "X1": "credit_limit",
    "X2": "sex",
    "X3": "education",
    "X4": "marriage",
    "X5": "age",
    "X6": "pay_0",
    "X7": "pay_2",
    "X8": "pay_3",
    "X9": "pay_4",
    "X10": "pay_5",
    "X11": "pay_6",
    "X12": "bill_amt1",
    "X13": "bill_amt2",
    "X14": "bill_amt3",
    "X15": "bill_amt4",
    "X16": "bill_amt5",
    "X17": "bill_amt6",
    "X18": "pay_amt1",
    "X19": "pay_amt2",
    "X20": "pay_amt3",
    "X21": "pay_amt4",
    "X22": "pay_amt5",
    "X23": "pay_amt6",
    "Y": TARGET_COLUMN,
    "default.payment.next.month": TARGET_COLUMN,
    "default payment next month": TARGET_COLUMN
}

EXPECTED_COLUMNS = [
    "credit_limit",
    "sex",
    "education",
    "marriage",
    "age",
    "pay_0",
    "pay_2",
    "pay_3",
    "pay_4",
    "pay_5",
    "pay_6",
    *[f"bill_amt{i}" for i in range(1, 7)],
    *[f"pay_amt{i}" for i in range(1, 7)],
    TARGET_COLUMN
]


# ==========================================================
# 1. LOAD AND VALIDATE DATASET
# ==========================================================

def load_dataset():

    if not DATASET_PATH.exists():

        raise FileNotFoundError(
            f"Dataset not found: {DATASET_PATH}"
        )

    df = pd.read_csv(DATASET_PATH)

    # Standardize column names.
    df.columns = df.columns.str.strip()

    df = df.rename(columns=COLUMN_MAPPING)

    # Verify that all required features are available.
    missing_columns = [
        column
        for column in EXPECTED_COLUMNS
        if column not in df.columns
    ]

    if missing_columns:

        raise ValueError(
            f"Missing dataset columns: {missing_columns}"
        )

    # Retain only the 23 features and target.
    # This excludes identifiers and CSV index columns.
    df = df[EXPECTED_COLUMNS].copy()

    # Ensure all model features are numeric.
    df = df.apply(pd.to_numeric, errors="raise")

    if df.empty:

        raise ValueError("Dataset is empty.")

    # Avoid silently calculating statistics on incomplete data.
    if df.isna().any().any():

        raise ValueError(
            "Dataset contains missing values. "
            "Review the data before generating analytics."
        )

    # Ensure that the target contains valid binary labels.
    if not df[TARGET_COLUMN].isin([0, 1]).all():

        raise ValueError(
            "Target column must contain only 0 and 1."
        )

    return df


# ==========================================================
# 2. CLEAN DATASET AND CALCULATE DATA QUALITY
# ==========================================================

def clean_dataset(df):

    original_records = len(df)

    missing_values = int(df.isna().sum().sum())

    duplicate_records = int(df.duplicated().sum())

    # Remove exact full-row duplicates only.
    # Feature-only duplicates are intentionally retained.
    cleaned_df = df.drop_duplicates().reset_index(drop=True)

    data_quality = {
        "originalRecords": int(original_records),
        "cleanedRecords": int(len(cleaned_df)),
        "duplicatesRemoved": duplicate_records,
        "remainingDuplicates": int(
            cleaned_df.duplicated().sum()
        ),
        "missingValues": missing_values,
        "totalFeatures": int(
            len(cleaned_df.columns) - 1
        ),
        "targetVariables": 1
    }

    return cleaned_df, data_quality


# ==========================================================
# 3. DEFAULT CLASS DISTRIBUTION
# ==========================================================

def calculate_default_distribution(df):

    total_records = len(df)

    class_counts = df[TARGET_COLUMN].value_counts()

    no_default_count = int(class_counts.get(0, 0))

    default_count = int(class_counts.get(1, 0))

    return [
        {
            "name": "No Default",
            "count": no_default_count,
            "percentage": round(
                no_default_count / total_records * 100,
                2
            )
        },
        {
            "name": "Default",
            "count": default_count,
            "percentage": round(
                default_count / total_records * 100,
                2
            )
        }
    ]


# ==========================================================
# 4. CREDIT LIMIT DISTRIBUTION
# ==========================================================

def calculate_credit_limit_distribution(df):

    # Fixed credit limit ranges in New Taiwan Dollars.
    bins = [
        float("-inf"),
        50000,
        100000,
        200000,
        300000,
        500000,
        float("inf")
    ]

    labels = [
        "<50K",
        "50K–100K",
        "100K–200K",
        "200K–300K",
        "300K–500K",
        "500K+"
    ]

    credit_groups = pd.cut(
        df["credit_limit"],
        bins=bins,
        labels=labels,
        right=False
    )

    distribution = (
        credit_groups
        .value_counts(sort=False)
    )

    return [
        {
            "range": str(credit_range),
            "count": int(count)
        }
        for credit_range, count in distribution.items()
    ]


# ==========================================================
# 5. AGE GROUP DEFAULT ANALYSIS
# ==========================================================

def calculate_age_group_analysis(df):

    analysis_df = df.copy()

    bins = [
        float("-inf"),
        20,
        30,
        40,
        50,
        60,
        70,
        float("inf")
    ]

    labels = [
        "Under 20",
        "20–29",
        "30–39",
        "40–49",
        "50–59",
        "60–69",
        "70+"
    ]

    analysis_df["age_group"] = pd.cut(
        analysis_df["age"],
        bins=bins,
        labels=labels,
        right=False
    )

    # For a binary target:
    # count = total customers
    # sum   = total defaulters
    # mean  = default rate

    grouped = (
        analysis_df
        .groupby("age_group", observed=True)[TARGET_COLUMN]
        .agg(
            total_customers="count",
            default_customers="sum",
            default_rate="mean"
        )
        .reset_index()
    )

    return [
        {
            "ageGroup": str(row.age_group),
            "totalCustomers": int(row.total_customers),
            "defaultCustomers": int(row.default_customers),
            "defaultRate": round(
                float(row.default_rate) * 100,
                2
            )
        }
        for row in grouped.itertuples(index=False)
    ]


# ==========================================================
# 6. REPAYMENT BEHAVIOR ANALYSIS
# ==========================================================

def calculate_repayment_analysis(df):

    analysis_df = df.copy()

    # pay_0 represents the most recent repayment status.
    # Positive values indicate repayment delays.

    bins = [
        float("-inf"),
        1,
        2,
        3,
        4,
        float("inf")
    ]

    labels = [
        "No Recorded Delay",
        "1 Month Overdue",
        "2 Months Overdue",
        "3 Months Overdue",
        "4+ Months Overdue"
    ]

    analysis_df["repayment_group"] = pd.cut(
        analysis_df["pay_0"],
        bins=bins,
        labels=labels,
        right=False
    )

    grouped = (
        analysis_df
        .groupby(
            "repayment_group",
            observed=True
        )[TARGET_COLUMN]
        .agg(
            total_customers="count",
            default_customers="sum",
            default_rate="mean"
        )
        .reset_index()
    )

    return [
        {
            "repaymentStatus": str(row.repayment_group),
            "totalCustomers": int(row.total_customers),
            "defaultCustomers": int(row.default_customers),
            "defaultRate": round(
                float(row.default_rate) * 100,
                2
            )
        }
        for row in grouped.itertuples(index=False)
    ]


# ==========================================================
# 7. MONTHLY FINANCIAL TRENDS
# ==========================================================

def calculate_monthly_financial_trends(df):

    monthly_trends = []

    # Iterate from the oldest month to the latest month.
    for month in range(6, 0, -1):

        bill_column = f"bill_amt{month}"

        payment_column = f"pay_amt{month}"

        monthly_trends.append({
            "month": f"M{month}",
            "averageBill": round(
                float(df[bill_column].mean()),
                2
            ),
            "averagePayment": round(
                float(df[payment_column].mean()),
                2
            )
        })

    return monthly_trends


# ==========================================================
# 8. FEATURE CORRELATION WITH TARGET
# ==========================================================

def calculate_feature_correlations(df):

    # Pearson correlation measures linear association.
    # It does not establish causation or model importance.

    # Exclude nominal demographic categories because their
    # numeric codes do not represent meaningful distances.
    excluded_columns = [
        "sex",
        "education",
        "marriage"
    ]

    correlation_df = df.drop(columns=excluded_columns)

    correlations = (
        correlation_df
        .corr(method="pearson")[TARGET_COLUMN]
        .drop(TARGET_COLUMN)
        .dropna()
    )

    # Sort by absolute correlation strength.
    # Preserve the original positive or negative sign.
    correlations = correlations.reindex(
        correlations.abs()
        .sort_values(ascending=False)
        .index
    )

    return [
        {
            "feature": str(feature),
            "correlation": round(float(value), 4)
        }
        for feature, value in correlations.items()
    ]


# ==========================================================
# 9. DATASET SUMMARY STATISTICS
# ==========================================================

def calculate_summary_statistics(df):

    return {
        "averageCreditLimit": round(
            float(df["credit_limit"].mean()),
            2
        ),
        "medianCreditLimit": round(
            float(df["credit_limit"].median()),
            2
        ),
        "averageAge": round(
            float(df["age"].mean()),
            2
        ),
        "minimumAge": int(df["age"].min()),
        "maximumAge": int(df["age"].max()),
        "defaultRate": round(
            float(df[TARGET_COLUMN].mean()) * 100,
            2
        )
    }


# ==========================================================
# 10. GENERATE ANALYTICS JSON
# ==========================================================

def generate_analytics():

    print("Loading credit risk dataset...")

    raw_df = load_dataset()

    print("Cleaning dataset...")

    df, data_quality = clean_dataset(raw_df)

    print("Calculating dataset analytics...")

    analytics = {
        "dataset": {
            "name": "Default of Credit Card Clients",
            "source": "UCI Machine Learning Repository",
            "currency": "TWD",
            "targetColumn": TARGET_COLUMN
        },

        "dataQuality": data_quality,

        "summaryStatistics":
            calculate_summary_statistics(df),

        "defaultDistribution":
            calculate_default_distribution(df),

        "creditLimitDistribution":
            calculate_credit_limit_distribution(df),

        "ageGroupAnalysis":
            calculate_age_group_analysis(df),

        "repaymentAnalysis":
            calculate_repayment_analysis(df),

        "monthlyFinancialTrends":
            calculate_monthly_financial_trends(df),

        "featureCorrelations":
            calculate_feature_correlations(df)
    }

    # Create the output directory if it does not exist.
    OUTPUT_PATH.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    # Export aggregated analytics only.
    # Individual customer records are not exported.
    with OUTPUT_PATH.open(
        "w",
        encoding="utf-8"
    ) as output_file:

        json.dump(
            analytics,
            output_file,
            indent=2,
            ensure_ascii=False,
            allow_nan=False
        )

    print("\nAnalytics generated successfully.")

    print("\nDataset Quality:")

    for key, value in data_quality.items():

        print(f"  {key}: {value}")

    print(
        "\nDefault Rate: "
        f"{analytics['summaryStatistics']['defaultRate']}%"
    )

    print(f"\nOutput File: {OUTPUT_PATH}")

    print(
        f"Output Size: "
        f"{OUTPUT_PATH.stat().st_size / 1024:.2f} KB"
    )


# ==========================================================
# SCRIPT ENTRY POINT
# ==========================================================

if __name__ == "__main__":

    generate_analytics()

