import axios from "axios";

const api = axios.create({
  // baseURL: "http://localhost:5000/api",
  baseURL: "https://xss-security-system-backend.vercel.app/api",
  withCredentials: true, // required to send cookies
});

export default api;
