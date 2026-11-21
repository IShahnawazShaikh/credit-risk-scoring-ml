# Credit Risk Scoring — Machine Learning

A machine learning project exploring credit card default risk using customer demographics, credit limits, repayment history, billing amounts, and previous payments.

The project uses the UCI Default of Credit Card Clients dataset. This repository documents the implementation and findings as the analysis progresses.

## Dataset

**Source:** [UCI Machine Learning Repository — Default of Credit Card Clients](https://archive.ics.uci.edu/dataset/350/default+of+credit+card+clients)

The dataset contains historical credit card records from Taiwan, including six months of repayment and billing information.

| Property | Value |
|---|---|
| Original observations | 30,000 |
| Predictive features | 23 |
| Target | `default_next_month` |
| Classification | Binary (0 = No Default, 1 = Default) |
| Missing values | 0 |
| Exact duplicate rows removed | 35 |
| Observations after cleaning | 29,965 |

## Technology Stack

- **Python** — data processing
- **Pandas / NumPy** — data analysis
- **Seaborn / Matplotlib** — statistical visualizations
- **JupyterLab** — exploratory analysis
- **ucimlrepo** — dataset retrieval

## Repository Structure

```text
credit-risk-scoring-ml/
├── data/
│   └── raw/                     # Local dataset cache
├── notebooks/
│   └── 01_credit_risk_eda.ipynb
├── src/
│   └── data/
│       └── load_data.py
├── README.md
├── requirements.txt
└── .gitignore
```

The raw dataset cache is excluded from version control and can be regenerated using the data loader.

## Data Preparation

The dataset is retrieved using `ucimlrepo`, renamed to descriptive feature names, and cached locally for reproducibility.

Initial quality checks found:

- No missing values.
- All 24 columns stored as integer values.
- 35 exact duplicate rows across all columns, including the target.
- Undocumented category codes in `education` (0, 5, 6) and `marriage` (0).

Exact duplicates were removed from the working EDA DataFrame. The original dataset is preserved.

Undocumented categorical values have not been reassigned or imputed.

## Exploratory Data Analysis

### Target Distribution

After duplicate removal:

| Default Status | Customers | Percentage |
|---|---:|---:|
| No Default (0) | 23,335 | 77.87% |
| Default (1) | 6,630 | 22.13% |
| **Total** | **29,965** | **100%** |

The dataset exhibits class imbalance, with approximately 3.5 non-default observations for every default observation.

A majority-class-only classifier would achieve 77.87% accuracy while failing to identify any actual defaults. This demonstrates why accuracy alone is not sufficient for evaluating default prediction.

### Technical Decisions

| Decision | Rationale |
|---|---|
| Preserve raw dataset | Maintain reproducibility |
| Remove exact duplicate rows | Avoid repeated identical observations in the working analysis |
| Retain undocumented category codes | Avoid unsupported assumptions during initial EDA |
| Examine target imbalance | Establish appropriate evaluation considerations |
| Use Seaborn and Matplotlib | Produce statistical visualizations for analysis |

No model training, resampling, or test-set evaluation has been performed yet.

## Running the Project

Clone the repository and create a virtual environment:

```bash
git clone https://github.com/IShahnawazShaikh/credit-risk-scoring-ml.git
cd credit-risk-scoring-ml

python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Load the dataset:

```bash
python src/data/load_data.py
```

Start JupyterLab:

```bash
jupyter lab
```

Open `notebooks/01_credit_risk_eda.ipynb` to reproduce the exploratory analysis.

## Reference

Yeh, I. C., & Lien, C. H. (2009). *The comparisons of data mining techniques for the predictive accuracy of probability of default of credit card clients.* Expert Systems with Applications, 36(2), 2473–2480.