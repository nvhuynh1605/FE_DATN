import axios from "axios";
import { getToken } from "../utils/auth";

export const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3001/api";

const client = axios.create({ baseURL: API_URL });

// Gửi kèm JWT (nếu đã đăng nhập) cho mọi request.
client.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Trả thẳng `response.data` để các hàm API không phải lặp lại `.data`.
client.interceptors.response.use((response) => response.data);

/** Lấy thông báo lỗi từ backend (`{ message }`), nếu không có thì dùng `fallback`. */
export const getErrorMessage = (error, fallback = "Đã có lỗi xảy ra, vui lòng thử lại.") =>
  error?.response?.data?.message || fallback;

export default client;
