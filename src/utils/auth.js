// Phiên đăng nhập được lưu trong localStorage.
import { ADMIN_ROLES } from "../constants";

const TOKEN_KEY = "token";
const USER_ID_KEY = "userId";
const ROLE_KEY = "role";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const getUserId = () => localStorage.getItem(USER_ID_KEY);
export const getRole = () => localStorage.getItem(ROLE_KEY);

export const isAdminRole = (role) => ADMIN_ROLES.includes(role);

export function saveSession({ token, userId, role }) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_ID_KEY, userId);
  localStorage.setItem(ROLE_KEY, role ?? "");
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_ID_KEY);
  localStorage.removeItem(ROLE_KEY);
}
