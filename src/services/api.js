import axios from "axios";

// Create axios instance
const API = axios.create({
  baseURL: "https://smart-expense-backend-qipt.onrender.com/api",
});

// ------------------------------
// 🔐 Attach JWT Token Automatically
// ------------------------------
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("authToken");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  req.headers["Content-Type"] = "application/json";

  return req;
});

// ------------------------------
// 🔥 Global Response Error Handler
// ------------------------------
API.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error("API Error:", err.response?.data || err.message);

    if (err.response?.status === 401) {
      localStorage.removeItem("authToken");
      localStorage.removeItem("user");
      localStorage.removeItem("userId");
      window.location.href = "/login";
    }

    return Promise.reject(err);
  }
);

// ------------------------------
// 🔐 AUTH API
// ------------------------------
export const signup = (data) => API.post("/auth/signup", data);

export const login = async (data) => {
  const response = await API.post("/auth/login", data);

  // Save JWT token + user details
  if (response.data.token) {
    localStorage.setItem("authToken", response.data.token);
    localStorage.setItem("userId", response.data.user.id);  // FIXED
    localStorage.setItem("user", JSON.stringify(response.data.user)); // FIXED
  }

  return response;
};

// ------------------------------
// 💰 EXPENSE CRUD APIs
// ------------------------------
export const getExpenses = (userId) =>
  API.get(`/expenses/${userId}`);

export const addExpense = (data) =>
  API.post("/expenses", data);

export const updateExpense = (id, data) =>
  API.put(`/expenses/${id}`, data);

export const deleteExpense = (id) =>
  API.delete(`/expenses/${id}`);

export default API;
