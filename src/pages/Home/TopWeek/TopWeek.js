import { useState } from "react";
import { Link } from "react-router-dom";
import { List, Spin, Tabs } from "antd";
import useFetch from "../../../hooks/useFetch";
import { getTopWeek } from "../../../api/orderApi";
import { getProductById } from "../../../api/productApi";
import { formatVND } from "../../../utils/format";

// Gộp số liệu bán hàng với thông tin chi tiết sản phẩm (bỏ qua sản phẩm đã bị xoá).
async function fetchTopWeekProducts() {
  const topSelling = await getTopWeek();
  const products = await Promise.all(
    topSelling.map(async (item) => {
      const product = await getProductById(item._id).catch(() => null);
      return product && { ...item, ...product };
    })
  );
  return products.filter(Boolean);
}

function ProductPreview({ product }) {
  if (!product) return <p>Không có sản phẩm nào.</p>;

  return (
    <div className="border-none flex flex-row gap-3">
      <div className="w-[240px]">
        <img
          src={product.image_url}
          alt={product.name}
          className="!w-[240px] h-[240px] object-cover max-w-none"
        />
      </div>
      <div className="flex flex-col">
        <p className="text-lg font-bold">{product.name}</p>
        <p>Tác giả: {product.author}</p>
        <p className="mt-3 font-semibold text-xl">{formatVND(product.currentPrice)}</p>
        <p className="mb-3 line-through text-gray-500">{formatVND(product.price)}</p>
        <div
          className="line-clamp-[9]"
          dangerouslySetInnerHTML={{ __html: product.des || "Chưa cập nhật" }}
        />
      </div>
    </div>
  );
}

/** Top sản phẩm bán chạy trong tuần: danh sách bên trái, chi tiết khi hover bên phải. */
function TopWeek() {
  const { data: products, loading } = useFetch(fetchTopWeekProducts, [], []);
  const [hovered, setHovered] = useState(null);
  const previewProduct = hovered || products[0];

  const list = loading ? (
    <Spin />
  ) : (
    <List
      dataSource={products}
      renderItem={(product, index) => (
        <List.Item
          onMouseEnter={() => setHovered(product)}
          style={{ borderBlockEnd: 0 }}
          className="py-3 hover:border-r-2 hover:border-orange-500"
        >
          <Link
            to={`/product-detail?id=${product._id}`}
            className="flex flex-row gap-2 justify-center"
          >
            <div className="flex items-center font-semibold px-2">
              {String(index + 1).padStart(2, "0")}
            </div>
            <img
              src={product.image_url}
              alt={product.name}
              className="!w-[95px] !h-[95px] object-cover max-w-[95px]"
            />
            <div className="flex flex-col gap-2">
              <p>{product.name}</p>
              <p>{product.author}</p>
            </div>
          </Link>
        </List.Item>
      )}
    />
  );

  return (
    <div className="flex w-[1240px] min-h-[600px] mx-auto gap-2 bg-white p-3 mt-10 rounded-lg">
      <div className="flex w-[40%] border-none">
        <Tabs className="w-full" items={[{ key: "week", label: "Top Tuần", children: list }]} />
      </div>
      <div className="flex-1 mt-[60px] border-l px-4">
        <ProductPreview product={previewProduct} />
      </div>
    </div>
  );
}

export default TopWeek;
