import {
  INITIAL_ASSESSMENT_DATA
} from '../constants/assessmentConstants'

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

    if (!Number.isFinite(numericValue)) {
      throw new Error(`Invalid numerical value: ${field}`)
    }

    payload[field] = numericValue
  }

  return payload
}

// Original dataset order: Latest to oldest.
// Chart display order: Oldest to latest.

export function buildFinancialChartData(payload) {

  return Array.from({ length: 6 }, (_, index) => {

    const month = 6 - index

    return {

      month: `M${month}`,

      label: month === 1
        ? 'Latest Month'
        : `${month} Months Ago`,

      billAmount: Number(
        payload[`bill_amt${month}`]
      ),

      paymentAmount: Number(
        payload[`pay_amt${month}`]
      )

    }

  })
}

export function formatCurrency(amount) {

  return new Intl.NumberFormat('en-TW', {
    style: 'currency',
    currency: 'TWD',
    maximumFractionDigits: 2
  }).format(amount)

}
