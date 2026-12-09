import { useEffect, useMemo, useState } from "react";
import { Pagination, Select } from "antd";
import ProductCard from "../ProductCard/ProductCard";

const PAGE_SIZE = 10;

const SORT_OPTIONS = [
  { value: "asc", label: "Giá: tăng dần" },
  { value: "desc", label: "Giá: giảm dần" },
];

function sortByPrice(products, order) {
  if (!order) return products;
  const direction = order === "asc" ? 1 : -1;
  return [...products].sort((a, b) => direction * (a.currentPrice - b.currentPrice));
}

/** Lưới sản phẩm có sắp xếp theo giá và phân trang. */
function ProductListing({ products, title }) {
  const [sortOrder, setSortOrder] = useState(null);
  const [page, setPage] = useState(1);

  // Danh sách mới (đổi danh mục / từ khoá) -> quay về trang 1
  useEffect(() => setPage(1), [products]);

  const sortedProducts = useMemo(() => sortByPrice(products, sortOrder), [products, sortOrder]);
  const pageProducts = sortedProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between items-center">
        {title}
        <Select
          placeholder="Sắp xếp theo"
          className="w-[200px]"
          options={SORT_OPTIONS}
          onChange={setSortOrder}
        />
      </div>

      <div className="flex flex-wrap gap-3 items-center">
        {pageProducts.length > 0 ? (
          pageProducts.map((product) => (
            <div key={product._id} className="w-[220px]">
              <ProductCard product={product} />
            </div>
          ))
        ) : (
          <p>Không tìm thấy sản phẩm nào.</p>
        )}
      </div>

      <div className="w-full flex justify-center mt-4">
        <Pagination
          current={page}
          pageSize={PAGE_SIZE}
          total={products.length}
          onChange={setPage}
        />
      </div>
    </div>
  );
}

export default ProductListing;
