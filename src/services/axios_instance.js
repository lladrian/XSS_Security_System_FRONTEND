import axios from "axios";

const api = axios.create({
  // baseURL: "http://localhost:5000/api",
  // // baseURL: "https://xss-security-system-backend.vercel.app/api",
  baseURL: "/api",
  withCredentials: true
});

export default api;
