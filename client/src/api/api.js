import axios from "axios";

const api = axios.create({
  baseURL: "/api/v1",
  timeout: 20000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  if (config.data instanceof FormData) {
    if (config.headers?.set) {
      config.headers.set("Content-Type", false);
    } else {
      delete config.headers["Content-Type"];
    }
  }
  return config;
});

export const fetchProducts = () => api.get("/products");
export const fetchProduct = (id) => api.get(`/products/${id}`);
export const createProduct = (formData) => api.post("/products", formData);
export const updateProduct = (id, formData) => api.put(`/products/${id}`, formData);
export const deleteProduct = (id) => api.delete(`/products/${id}`);

export default api;
