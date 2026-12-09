import { getUserById } from "../api/userApi";
import { getUserId } from "../utils/auth";
import useFetch from "./useFetch";

/** Thông tin user đang đăng nhập (null nếu chưa đăng nhập). */
export default function useCurrentUser() {
  const userId = getUserId();
  const { data: user, reload } = useFetch(
    async () => (userId ? getUserById(userId) : null),
    [userId]
  );
  return { userId, user, reload };
}
