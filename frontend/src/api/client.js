// src/api/client.js
import axios from "axios";

<<<<<<< HEAD
const isLocal = window.location.hostname === "localhost";

// 로컬에서도, 서버에서도 동일하게 <EC2_PUBLIC_IP>:8080 API 서버
const API_BASE_URL = isLocal
  ? "http://<EC2_PUBLIC_IP>:8080"
  : "http://<EC2_PUBLIC_IP>:8080";

=======
>>>>>>> b85c8270d209d928750eeea0af9f4873d66a1483
const apiClient = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

export default apiClient;
