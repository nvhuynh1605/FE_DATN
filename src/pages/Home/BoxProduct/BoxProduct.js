import ProductSlider from "../../../components/ProductSlider/ProductSlider";
import TitleSection from "../../../components/TitleSection/TitleSection";
import useFetch from "../../../hooks/useFetch";
import { getProductsByCategory } from "../../../api/productApi";

/** Một khối sản phẩm theo danh mục trên trang chủ (ẩn nếu danh mục chưa có sản phẩm). */
function BoxProduct({ category }) {
  const { data: products } = useFetch(
    () => getProductsByCategory(category._id),
    [category._id],
    []
  );

  if (!products.length) return null;

  return (
    <div className="w-[1240px] mt-10 mx-auto">
      <TitleSection title={category.name} categoryId={category._id} />
      <ProductSlider products={products} />
    </div>
  );
}

export default BoxProduct;
