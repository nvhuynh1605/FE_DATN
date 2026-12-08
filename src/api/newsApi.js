import client from "./client";

export const getNews = () => client.get("/news");
export const getNewsById = (id) => client.get(`/news/${id}`);
export const searchNews = (query) => client.get("/news/search", { params: { query } });
// formData: multipart, ảnh ở field "image"
export const createNews = (formData) => client.post("/news", formData);
export const updateNews = (id, formData) => client.put(`/news/${id}`, formData);
export const deleteNews = (id) => client.delete(`/news/${id}`);
