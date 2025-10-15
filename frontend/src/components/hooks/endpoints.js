// Centralized endpoints for backend integration.
// Edit these values to match your backend API. Hooks below import this file.

const API_BASE = '' // e.g. 'https://api.example.com' or leave empty for same-origin

export default {
  // Upload endpoint: expects multipart/form-data POST, responds with JSON { jobId?: string, status?: string, data?: any }
  upload: API_BASE + '/api/upload',

  // Job-result endpoints: expect GET /api/transcript?jobId=... (or /api/transcript/:jobId)
  transcript: API_BASE + '/api/transcript',
  summary: API_BASE + '/api/summary',
  keypoints: API_BASE + '/api/keypoints',
  // Authentication endpoints (JWT cookie-based auth expected on backend)
  signup: API_BASE + '/auth/signup',
  login: API_BASE + '/auth/login',
  me: API_BASE + '/auth/me'
}
