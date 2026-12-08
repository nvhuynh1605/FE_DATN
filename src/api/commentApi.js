import client from "./client";

export const getComments = () => client.get("/comment");
export const getCommentsByProduct = (productId) => client.get(`/comment/product/${productId}`);
/** data: `{ userId, product, content }` */
export const createComment = (data) => client.post("/comment", data);
export const updateComment = (id, data) => client.put(`/comment/${id}`, data);
export const deleteComment = (id) => client.delete(`/comment/${id}`);
