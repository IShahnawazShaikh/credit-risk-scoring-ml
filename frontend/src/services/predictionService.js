
import apiClient from './apiClient'

// Submit customer information for credit risk prediction.
export async function predictCreditRisk(payload) {

  const response = await apiClient.post(
    '/predict',
    payload
  )

  return response.data
}

// Check backend application availability.
export async function checkBackendHealth() {

  const response = await apiClient.get('/health')

  return response.data
}
