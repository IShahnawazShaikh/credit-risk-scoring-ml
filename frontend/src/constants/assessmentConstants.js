
// ============================================================
// INITIAL ASSESSMENT FORM DATA
// ============================================================

// All 23 input features required by the ML model.
// Empty values prevent accidental predictions using missing data.

export const INITIAL_ASSESSMENT_DATA = {
  credit_limit: '',
  sex: '',
  education: '',
  marriage: '',
  age: '',

  pay_0: '',
  pay_2: '',
  pay_3: '',
  pay_4: '',
  pay_5: '',
  pay_6: '',

  bill_amt1: '',
  bill_amt2: '',
  bill_amt3: '',
  bill_amt4: '',
  bill_amt5: '',
  bill_amt6: '',

  pay_amt1: '',
  pay_amt2: '',
  pay_amt3: '',
  pay_amt4: '',
  pay_amt5: '',
  pay_amt6: ''
}


// ============================================================
// GENDER OPTIONS
// ============================================================

export const GENDER_OPTIONS = [
  { value: 1, label: 'Male' },
  { value: 2, label: 'Female' }
]


// ============================================================
// EDUCATION OPTIONS
// ============================================================

export const EDUCATION_OPTIONS = [
  { value: 1, label: 'Graduate School' },
  { value: 2, label: 'University' },
  { value: 3, label: 'High School' },
  { value: 4, label: 'Others' },
  { value: 0, label: 'Unknown (Code 0)' },
  { value: 5, label: 'Unknown (Code 5)' },
  { value: 6, label: 'Unknown (Code 6)' }
]


// ============================================================
// MARITAL STATUS OPTIONS
// ============================================================

export const MARITAL_STATUS_OPTIONS = [
  { value: 1, label: 'Married' },
  { value: 2, label: 'Single' },
  { value: 3, label: 'Others' },
  { value: 0, label: 'Unknown' }
]


// ============================================================
// REPAYMENT STATUS OPTIONS
// ============================================================

// Historical repayment codes used by the trained UCI model.
// Codes -2 and 0 use commonly accepted interpretations.

export const REPAYMENT_STATUS_OPTIONS = [
  { value: -2, label: 'No Consumption' },
  { value: -1, label: 'Paid on Time' },
  { value: 0, label: 'Revolving Credit' },
  { value: 1, label: '1 Month Overdue' },
  { value: 2, label: '2 Months Overdue' },
  { value: 3, label: '3 Months Overdue' },
  { value: 4, label: '4 Months Overdue' },
  { value: 5, label: '5 Months Overdue' },
  { value: 6, label: '6 Months Overdue' },
  { value: 7, label: '7 Months Overdue' },
  { value: 8, label: '8 Months Overdue' },
  { value: 9, label: '9+ Months Overdue' }
]


// ============================================================
// SIX-MONTH FINANCIAL HISTORY FIELD MAPPING
// ============================================================

// Map UI fields to the exact backend feature names.
// The original dataset uses pay_0 for the latest month
// and pay_2 through pay_6 for the previous five months.

export const FINANCIAL_HISTORY_FIELDS = [
  {
    label: 'Latest Month',
    bill: 'bill_amt1',
    payment: 'pay_amt1',
    status: 'pay_0'
  },
  {
    label: '2 Months Ago',
    bill: 'bill_amt2',
    payment: 'pay_amt2',
    status: 'pay_2'
  },
  {
    label: '3 Months Ago',
    bill: 'bill_amt3',
    payment: 'pay_amt3',
    status: 'pay_3'
  },
  {
    label: '4 Months Ago',
    bill: 'bill_amt4',
    payment: 'pay_amt4',
    status: 'pay_4'
  },
  {
    label: '5 Months Ago',
    bill: 'bill_amt5',
    payment: 'pay_amt5',
    status: 'pay_5'
  },
  {
    label: '6 Months Ago',
    bill: 'bill_amt6',
    payment: 'pay_amt6',
    status: 'pay_6'
  }
]


// ============================================================
// SYNTHETIC SAMPLE: LOWER-RISK CUSTOMER
// ============================================================

// Relatively low credit utilization, revolving credit
// and consistent recorded payment amounts.

export const LOW_RISK_SAMPLE = {
  credit_limit: 200000,
  sex: 2,
  education: 2,
  marriage: 1,
  age: 35,

  pay_0: 0,
  pay_2: 0,
  pay_3: 0,
  pay_4: 0,
  pay_5: 0,
  pay_6: 0,

  bill_amt1: 25000,
  bill_amt2: 24000,
  bill_amt3: 23000,
  bill_amt4: 22000,
  bill_amt5: 21000,
  bill_amt6: 20000,

  pay_amt1: 5000,
  pay_amt2: 5000,
  pay_amt3: 5000,
  pay_amt4: 5000,
  pay_amt5: 5000,
  pay_amt6: 5000
}


// ============================================================
// SYNTHETIC SAMPLE: HIGHER-RISK CUSTOMER
// ============================================================

// High credit utilization, overdue repayments
// and very low recorded payment amounts.

export const HIGH_RISK_SAMPLE = {
  credit_limit: 50000,
  sex: 1,
  education: 2,
  marriage: 1,
  age: 35,

  pay_0: 3,
  pay_2: 3,
  pay_3: 2,
  pay_4: 2,
  pay_5: 2,
  pay_6: 2,

  bill_amt1: 49000,
  bill_amt2: 48000,
  bill_amt3: 47000,
  bill_amt4: 46000,
  bill_amt5: 45000,
  bill_amt6: 44000,

  pay_amt1: 0,
  pay_amt2: 0,
  pay_amt3: 500,
  pay_amt4: 0,
  pay_amt5: 500,
  pay_amt6: 0
}
