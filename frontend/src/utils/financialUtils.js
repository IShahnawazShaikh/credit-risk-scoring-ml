
import {
  INITIAL_ASSESSMENT_DATA
} from '../constants/assessmentConstants'


// ============================================================
// BUILD PREDICTION REQUEST PAYLOAD
// ============================================================

// Convert form data into the numerical ML request payload.
export function buildPredictionPayload(formData) {

  const payload = {}

  for (const field of Object.keys(INITIAL_ASSESSMENT_DATA)) {

    const value = formData[field]

    // Prevent empty values from being converted to zero.
    if (
      value === '' ||
      value === null ||
      value === undefined ||
      String(value).trim() === ''
    ) {
      throw new Error(`Required field is missing: ${field}`)
    }

    const numericValue = Number(value)

    // Reject NaN and infinite numerical values.
    if (!Number.isFinite(numericValue)) {
      throw new Error(`Invalid numerical value: ${field}`)
    }

    payload[field] = numericValue
  }

  return payload
}


// ============================================================
// BUILD FINANCIAL CHART DATA
// ============================================================

// Convert individual financial features into an array
// of monthly records supported by Recharts.
//
// Original dataset order: Latest to oldest.
// Chart display order: Oldest to latest.

export function buildFinancialChartData(payload) {

  return Array.from({ length: 6 }, (_, index) => {

    // Reverse the month order: 6, 5, 4, 3, 2, 1.
    const month = 6 - index

    return {

      // Short label displayed on the chart X-axis.
      month: `M${month}`,

      // Detailed label displayed inside the tooltip.
      label: month === 1
        ? 'Latest Month'
        : `${month} Months Ago`,

      // Historical bill amount.
      billAmount: Number(
        payload[`bill_amt${month}`]
      ),

      // Historical payment amount.
      paymentAmount: Number(
        payload[`pay_amt${month}`]
      )

    }

  })
}


// ============================================================
// FORMAT CURRENCY
// ============================================================

// Format financial amounts in New Taiwan Dollars.
//
// Our ML model was trained using Taiwanese credit card data,
// so we retain the original dataset currency.

export function formatCurrency(amount) {

  return new Intl.NumberFormat('en-TW', {
    style: 'currency',
    currency: 'TWD',
    maximumFractionDigits: 2
  }).format(amount)

}
