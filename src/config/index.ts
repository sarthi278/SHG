// Prefer build-time `VITE_API_URL`; otherwise default to deployed backend
export const API_URL = import.meta.env.VITE_API_URL || 'https://shg-kteh.onrender.com/api';