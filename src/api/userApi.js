import client from "./client";

/** Trả về `{ token, userId, role }`. */
export const login = (credentials) => client.post("/user/login", credentials);
export const register = (data) => client.post("/user/register", data);

export const getUsers = () => client.get("/user");
export const getUserById = (id) => client.get(`/user/${id}`);
export const searchUsers = (query) => client.get("/user/search", { params: { query } });
// data: object JSON hoặc FormData (khi có ảnh "avatar")
export const updateUser = (id, data) => client.put(`/user/update/${id}`, data);
