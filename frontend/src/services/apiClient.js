
import axios from 'axios'

// Centralized HTTP client for backend communication.
const apiClient = axios.create({

  // Environment-specific backend URL.
  baseURL: import.meta.env.VITE_API_BASE_URL,

  // Maximum request waiting time in milliseconds.
  timeout: 30000,

  headers: {
    'Content-Type': 'application/json'
  }

})

export default apiClient
