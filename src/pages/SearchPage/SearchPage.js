import { Spin } from "antd";
import { useSearchParams } from "react-router-dom";
import PageBreadcrumb from "../../components/PageBreadcrumb/PageBreadcrumb";
import ProductListing from "../../components/ProductListing/ProductListing";
import useFetch from "../../hooks/useFetch";
import { searchProducts } from "../../api/productApi";

function SearchPage() {
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get("key") || "";

  const { data: products, loading, error } = useFetch(
    async () => (keyword ? searchProducts(keyword) : []),
    [keyword],
    []
  );

  return (
    <div className="max-w-[1240px] mx-auto mt-8">
      <PageBreadcrumb items={[{ title: "Tìm kiếm" }]} />
      <div className="xl:max-w-[1240px] mx-auto mt-8 bg-white p-3">
        {loading && <Spin size="large" />}
        {error && <p>Có lỗi khi tìm kiếm sản phẩm.</p>}
        <ProductListing
          products={products}
          title={<p className="text-lg">Kết quả tìm kiếm cho "{keyword}"</p>}
        />
      </div>
    </div>
  );
}

export default SearchPage;
