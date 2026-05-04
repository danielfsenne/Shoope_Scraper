import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 20000,
  headers: { 'Content-Type': 'application/json' },
})

// Desempacota .data automaticamente para simplificar o código das stores
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.error ?? error.message ?? 'Erro de rede'
    return Promise.reject(new Error(message))
  }
)

export default api
