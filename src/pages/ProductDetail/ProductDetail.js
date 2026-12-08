import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Breadcrumb, Spin, message } from "antd";
import { BsCart3 } from "react-icons/bs";
import CheckoutModal from "../../components/CheckoutModal/CheckoutModal";
import ProductSlider from "../../components/ProductSlider/ProductSlider";
import Comment from "../../components/Comment/Comment";
import useFetch from "../../hooks/useFetch";
import { getProductById, getProducts } from "../../api/productApi";
import { addToCart } from "../../utils/cart";
import { formatVND } from "../../utils/format";

const SUGGESTION_COUNT = 8;

const fetchNewestProducts = async () =>
  [...(await getProducts())].reverse().slice(0, SUGGESTION_COUNT);

function ProductInfo({ product }) {
  return (
    <div className="flex flex-col gap-2 w-3/5">
      <div className="text-2xl font-semibold">{product.name}</div>
      <div>Tác giả: {product.author}</div>
      {product.publishingHouse && <div>Nhà xuất bản: {product.publishingHouse}</div>}
      <div>Thể loại: {product.category_id?.name}</div>
      <div className="flex flex-row">
        <div className="pr-3">Số lượng: {product.quantity}</div>
        <div>Đã bán: {product.sold}</div>
      </div>
      <div className="flex flex-row gap-3 items-center my-4">
        <div className="text-3xl font-semibold text-red-600">{formatVND(product.currentPrice)}</div>
        <div className="text-xl font-semibold text-gray-400 line-through">
          {formatVND(product.price)}
        </div>
        <div>-{product.sale}%</div>
      </div>
      <div className="text-xl font-semibold">Mô tả sản phẩm</div>
      <div dangerouslySetInnerHTML={{ __html: product.des }} />
    </div>
  );
}

function ProductDetail() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const { data: product, loading, reload } = useFetch(
    async () => (id ? getProductById(id) : null),
    [id]
  );
  const { data: suggestions } = useFetch(fetchNewestProducts, [], []);

  if (loading) return <Spin size="large" />;
  if (!product) return <p className="text-center mt-8">Không tìm thấy sản phẩm.</p>;

  const isOutOfStock = product.quantity === 0;

  const handleAddToCart = () => {
    if (addToCart(product._id)) message.success("Đã thêm sản phẩm vào giỏ hàng.");
    else message.warning("Sản phẩm đã có trong giỏ hàng.");
  };

  return (
    <div className="max-w-[1240px] mx-auto my-8">
      <Breadcrumb
        separator=">"
        items={[
          { title: "Trang chủ", href: "/home" },
          { title: product.category_id?.name, href: `/category?tab=${product.category_id?._id}` },
          { title: <p className="max-w-[240px] line-clamp-1">{product.name}</p> },
        ]}
      />

      <div className="flex flex-row max-w-[1240px] mx-auto my-8 bg-white p-4 rounded-xl">
        <div className="flex flex-col max-h-[400px] justify-start items-center w-2/5">
          <div className="w-2/3">
            <img src={product.image_url} alt={product.name} className="w-[320px] h-[320px]" />
          </div>
          <div className="w-full flex gap-2 justify-between mt-4 px-8 font-semibold">
            <button
              className="w-1/2 bg-blue-500 p-2 text-white rounded-lg"
              onClick={() => setIsCheckoutOpen(true)}
              disabled={isOutOfStock}
            >
              Mua ngay
            </button>
            <button
              className="flex gap-2 justify-center items-center w-1/2 border-2 border-blue-500 text-blue-500 rounded-lg"
              onClick={handleAddToCart}
              disabled={isOutOfStock}
            >
              <BsCart3 />
              <div>Thêm vào giỏ hàng</div>
            </button>
          </div>
        </div>
        <ProductInfo product={product} />
      </div>

      <CheckoutModal
        open={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        product={product}
        onOrderSuccess={reload}
      />

      <div className="max-w-[1240px] mx-auto">
        <h1 className="font-semibold text-xl mb-2">Gợi ý cho bạn</h1>
        <ProductSlider products={suggestions} />
      </div>
      <div className="max-w-[1240px] mx-auto mt-8">
        <h1 className="font-semibold text-xl mb-2">Bình luận</h1>
        <Comment productId={product._id} />
      </div>
    </div>
  );
}

export default ProductDetail;
