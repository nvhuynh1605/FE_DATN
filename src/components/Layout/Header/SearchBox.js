import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AutoComplete } from "antd";
import { ICSearch } from "../../../assets/icons/ICSearch";
import { searchProducts } from "../../../api/productApi";

/** Ô tìm kiếm trên header: gợi ý sản phẩm khi gõ, Enter để sang trang kết quả. */
function SearchBox() {
  const [keyword, setKeyword] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();

  const goToSearchPage = () => {
    const trimmed = keyword.trim();
    if (!trimmed) return;
    navigate(`/search?key=${encodeURIComponent(trimmed)}`);
    setKeyword("");
  };

  const handleChange = async (value) => {
    setKeyword(value);
    if (!value.trim()) {
      setSuggestions([]);
      return;
    }

    try {
      const products = await searchProducts(value);
      setSuggestions(products.map((p) => ({ value: p.name, label: p.name, id: p._id })));
    } catch {
      setSuggestions([]);
    }
  };

  const handleSelect = (_, option) => {
    setKeyword("");
    navigate(`/product-detail?id=${option.id}`);
  };

  return (
    <div className="flex w-1/2 relative">
      <AutoComplete
        className="w-full"
        options={suggestions}
        value={keyword}
        onChange={handleChange}
        onSelect={handleSelect}
        onKeyDown={(e) => e.key === "Enter" && goToSearchPage()}
      >
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-2 flex items-center pointer-events-none">
            <ICSearch />
          </div>
          <input className="w-full h-8 outline-none rounded-md pl-8" placeholder="Nhập để tìm kiếm" />
        </div>
      </AutoComplete>
      <button
        className="flex items-center absolute h-6 p-1 top-1 right-1 bg-gradient-to-b from-[#003FA4] to-[#002868] text-white text-sm px-2"
        onClick={goToSearchPage}
      >
        Tìm kiếm
      </button>
    </div>
  );
}

export default SearchBox;
