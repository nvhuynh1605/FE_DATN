import { Spin, Tabs } from "antd";
import { useSearchParams } from "react-router-dom";
import ProductListing from "../../../components/ProductListing/ProductListing";
import useFetch from "../../../hooks/useFetch";
import { getCategories } from "../../../api/categoryApi";
import { getProductsByCategory } from "../../../api/productApi";

function CategoryProducts({ categoryId }) {
  const { data: products, loading } = useFetch(
    () => getProductsByCategory(categoryId),
    [categoryId],
    []
  );

  if (loading) return <Spin />;
  return <ProductListing products={products} />;
}

/** Mỗi danh mục là một tab; tab đang chọn được lưu trên URL (?tab=<categoryId>). */
function CategoryTabs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: categories } = useFetch(getCategories, [], []);

  const activeTab = searchParams.get("tab") || categories[0]?._id;

  const tabs = categories.map((category) => ({
    key: category._id,
    label: category.name,
    children: <CategoryProducts categoryId={category._id} />,
  }));

  return (
    <div className="bg-white p-4">
      <Tabs
        className="font-bold"
        activeKey={activeTab}
        items={tabs}
        onChange={(key) => setSearchParams({ tab: key }, { replace: true })}
      />
    </div>
  );
}

export default CategoryTabs;
