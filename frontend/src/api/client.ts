import axios from 'axios'

/** Same origin by default; set VITE_API_URL when the API lives elsewhere. */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '',
  timeout: 10_000,
})
