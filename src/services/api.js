import axios from 'axios'

// One shared Axios instance. Every service file imports this.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
  timeout: 8000,
})

export function getErrorMessage(error) {
  if (!error.response) {
    return 'Cannot reach the API. Start JSON Server with "npm run api" and try again.'
  }
  if (error.response.status === 404) return 'That item no longer exists.'
  return `The server returned an error (${error.response.status}).`
}

export default api
