import axios from "axios";

const api = axios.create({
  baseURL: "https://backendapi-cwp7.onrender.com/api",
});

export const getProducts = async () => {
  const res = await api.get("/products/");
  return res.data;
};

export const getProductById = async (id) => {
  const res = await api.get(`/products/${id}/`);
  return res.data;
};

export const getCartItems = async () => {
  const res = await api.get("/cart/");
  return res.data;
};

export const addToCart = async ({ title, quantity, price }) => {
  const res = await api.post("/cart/", { title, quantity, price });
  return res.data;
};

export const updateCartItem = async ({ id, quantity }) => {
  const res = await api.put(`/cart/${id}/`, { quantity });
  return res.data;
};

export const deleteCartItem = async (id) => {
  const res = await api.delete(`/cart/${id}/`);
  return res.data;
};

