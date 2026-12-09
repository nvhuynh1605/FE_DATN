import client from "./client";

export const getProducts = () => client.get("/products");
export const getProductById = (id) => client.get(`/products/${id}`);
export const getProductsByCategory = (categoryId) =>
  client.get(`/products/category/${categoryId}`);

/** Tìm theo tên / tác giả (trang khách). */
export const searchProducts = (query) => client.get("/products/search", { params: { query } });
/** Tìm theo tên / tác giả / tên danh mục (trang admin). */
export const searchProductsAdmin = (query) =>
  client.get("/products/admin/search", { params: { query } });

// formData: multipart, ảnh ở field "image"
export const createProduct = (formData) => client.post("/products", formData);
export const updateProduct = (id, formData) => client.put(`/products/${id}`, formData);
export const deleteProduct = (id) => client.delete(`/products/${id}`);
