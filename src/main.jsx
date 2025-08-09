import { BrowserRouter } from "react-router-dom";
import ReactDOM from "react-dom/client";
// import App from "./App";
import "./index.css";
import App from "./App.jsx";
import axios from "axios";

// Set base URL dan credentials
axios.defaults.baseURL = "http://localhost:8000";
axios.defaults.withCredentials = true;

// Interceptor untuk auto-inject XSRF token dari cookie ke header
axios.interceptors.request.use((config) => {
  const xsrfToken = getCookie("XSRF-TOKEN");
  if (xsrfToken) {
    config.headers["X-XSRF-TOKEN"] = decodeURIComponent(xsrfToken);
  }
  return config;
});

// Fungsi bantu ambil cookie
function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(";").shift();
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
