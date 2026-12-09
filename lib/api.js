import axios from "axios";

const api = axios.create({
  baseURL:
    process.env.API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://127.0.0.1:8000",
  headers: {
    Accept: "application/json",
  },
});

export default api;
