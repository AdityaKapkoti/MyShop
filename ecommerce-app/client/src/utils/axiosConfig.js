import axios from "axios";

export default axios.create({
  baseURL: "http://localhost:8000/api", // correct backend port
  headers: { "Content-Type": "application/json" },
});