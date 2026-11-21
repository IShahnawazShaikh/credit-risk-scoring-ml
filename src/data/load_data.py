
from pathlib import Path

import pandas as pd
from ucimlrepo import fetch_ucirepo

# Project root directory
BASE_DIR = Path(__file__).resolve().parents[2]

DATA_PATH = BASE_DIR / "data" / "raw" / "credit_default.csv"

# Original UCI column names mapped to readable names
COLUMN_NAMES = {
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
    "Y": "default_next_month"
}


def load_data():
    if DATA_PATH.exists():
        print("Loading dataset from local CSV...")
        df = pd.read_csv(DATA_PATH)

    else:
        print("Downloading dataset from UCI...")

        dataset = fetch_ucirepo(id=350)

        X = dataset.data.features
        y = dataset.data.targets

        df = pd.concat([X, y], axis=1)

        # Rename columns
        df = df.rename(columns=COLUMN_NAMES)

        # Create folders if missing
        DATA_PATH.parent.mkdir(parents=True, exist_ok=True)

        # Save dataset
        df.to_csv(DATA_PATH, index=False)

        print(f"Dataset saved at: {DATA_PATH}")

    return df


if __name__ == "__main__":
    df = load_data()

    print("\nDataset Shape:", df.shape)

    print("\nColumn Names:")
    print(df.columns.tolist())

    print("\nFirst 5 Records:")
    print(df.head())

    print("\nDefault Distribution:")
    print(df["default_next_month"].value_counts())
