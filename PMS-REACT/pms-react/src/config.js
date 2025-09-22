

export const BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:2030/PMS-SPRINGBOOT";

export const ENDPOINTS = {
  products: `${BASE_URL}/products`, 
  productById: (id) => `${BASE_URL}/products/${id}`, 
};
