import axios from "axios";

const API_BASE = "http://localhost:5000";

// Submit to the correct backend route
export async function submitApplication(data) {
  const res = await axios.post(`${API_BASE}/api/submit`, data);
  return res.data;
}

// Dashboard analytics (now exists)
export async function fetchAnalytics() {
  const res = await axios.get(`${API_BASE}/api/analytics`);
  return res.data;
}
