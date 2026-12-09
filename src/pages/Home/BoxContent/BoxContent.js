import { Link } from "react-router-dom";
import useFetch from "../../../hooks/useFetch";
import { getProductById, getProducts } from "../../../api/productApi";
import { getBestSelling, getTopWeek } from "../../../api/orderApi";

// Sản phẩm có thể đã bị xoá -> trả null thay vì làm hỏng cả khối.
const getProductSafely = (id) => (id ? getProductById(id).catch(() => null) : null);

async function fetchHighlights() {
  const [products, bestSelling, topWeek] = await Promise.all([
    getProducts(),
    getBestSelling(),
    getTopWeek(),
  ]);

  const [suggested, weeklyBest] = await Promise.all([
    getProductSafely(bestSelling[0]?._id),
    getProductSafely(topWeek[0]?._id),
  ]);

  return [
    { title: "Sản phẩm mới nhất", product: products[products.length - 1] },
    { title: "Gợi ý cho bạn", product: suggested },
    { title: "Bán chạy nhất", product: weeklyBest },
  ].filter((item) => item.product);
}

/** 3 ô nổi bật dưới banner: mới nhất / gợi ý / bán chạy. */
function BoxContent() {
  const { data: highlights } = useFetch(fetchHighlights, [], []);

  return (
    <div className="grid grid-cols-3 gap-2 md:gap-3 w-[1240px] mx-auto mt-10">
      {highlights.map(({ title, product }) => (
        <Link
          key={title}
          to={`/product-detail?id=${product._id}`}
          className="bg-white rounded-lg overflow-hidden justify-between items-center drop-shadow-sm flex cursor-pointer p-4"
        >
          <div className="flex flex-col gap-3 p-2 md:p-0 text-center md:text-left">
            <div className="text-base font-medium !text-black md:!text-blue-500 line-clamp-2">
              {title}
            </div>
            <div className="text-sm hidden font-bold !text-black md:!line-clamp-2">
              {product.name}
            </div>
          </div>
          <img
            src={product.image_url}
            width={1000}
            height={1000}
            alt={product.name}
            className="md:rounded-lg w-[150px] h-[150px] !object-cover"
          />
        </Link>
      ))}
    </div>
  );
}

export default BoxContent;
