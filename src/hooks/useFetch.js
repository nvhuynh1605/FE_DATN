import { useCallback, useEffect, useState } from "react";

/**
 * Gọi hàm async `fetcher` khi mount và mỗi khi `deps` thay đổi.
 * Bỏ qua kết quả của request cũ nếu deps đã đổi trước khi nó trả về.
 *
 * @example
 * const { data: product, loading } = useFetch(() => getProductById(id), [id]);
 */
export default function useFetch(fetcher, deps = [], initialData = null) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const load = useCallback(fetcher, deps);

  useEffect(() => {
    let isStale = false;

    setLoading(true);
    setError(null);
    load()
      .then((result) => !isStale && setData(result))
      .catch((err) => {
        if (isStale) return;
        console.error(err);
        setError(err);
      })
      .finally(() => !isStale && setLoading(false));

    return () => {
      isStale = true;
    };
  }, [load]);

  /** Gọi lại API (vd: sau khi thêm / sửa / xoá). */
  const reload = useCallback(async () => {
    try {
      setData(await load());
    } catch (err) {
      console.error(err);
      setError(err);
    }
  }, [load]);

  return { data, setData, loading, error, reload };
}
