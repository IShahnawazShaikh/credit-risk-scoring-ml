import apiClient from './apiClient'

export async function predictCreditRisk(payload) {

  const response = await apiClient.post(
    '/predict',
    payload
  )

  return response.data
}

export async function checkBackendHealth() {

  const response = await apiClient.get('/health')

  return response.data
}
