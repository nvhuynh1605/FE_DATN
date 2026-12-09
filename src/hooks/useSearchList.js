import { useState } from "react";
import useFetch from "./useFetch";

/**
 * Danh sách có ô tìm kiếm: từ khoá rỗng -> `fetchAll()`, ngược lại -> `search(keyword)`.
 * Kết quả được đảo ngược để bản ghi mới nhất lên đầu.
 *
 * Lưu ý: `fetchAll` và `search` phải là hàm ổn định (khai báo ngoài component
 * hoặc bọc bằng useCallback), nếu không sẽ gọi API liên tục.
 */
export default function useSearchList(fetchAll, search) {
  const [query, setQuery] = useState("");
  const keyword = query.trim();

  const { data, loading, reload } = useFetch(
    async () => {
      const items = keyword ? await search(keyword) : await fetchAll();
      return [...items].reverse();
    },
    [keyword, fetchAll, search],
    []
  );

  return { items: data, loading, query, setQuery, reload };
}
