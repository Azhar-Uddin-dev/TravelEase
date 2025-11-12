import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://3d-models-hub-server-jet.vercel.app'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api



