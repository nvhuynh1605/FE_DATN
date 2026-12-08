import { useState } from "react";
import { Button, Checkbox, InputNumber } from "antd";
import { CiTrash } from "react-icons/ci";
import CheckoutModal from "../../components/CheckoutModal/CheckoutModal";
import PageBreadcrumb from "../../components/PageBreadcrumb/PageBreadcrumb";
import useFetch from "../../hooks/useFetch";
import { getProductById } from "../../api/productApi";
import { getCartIds, removeFromCart } from "../../utils/cart";
import { formatVND } from "../../utils/format";

// Lấy chi tiết các sản phẩm trong giỏ, bỏ qua sản phẩm không còn tồn tại.
async function fetchCartProducts() {
  const results = await Promise.allSettled(getCartIds().map(getProductById));
  return results.filter((r) => r.status === "fulfilled" && r.value).map((r) => r.value);
}

function Cart() {
  const { data: products, setData: setProducts } = useFetch(fetchCartProducts, [], []);
  // Sản phẩm được tick chọn: { [productId]: số lượng mua }
  const [quantities, setQuantities] = useState({});
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const selectedItems = products
    .filter((product) => product._id in quantities)
    .map((product) => ({ ...product, buyQuantity: quantities[product._id] }));

  const totalAmount = selectedItems.reduce(
    (total, item) => total + item.currentPrice * item.buyQuantity,
    0
  );

  const toggleSelect = (productId, checked) =>
    setQuantities(({ [productId]: _, ...rest }) => (checked ? { ...rest, [productId]: 1 } : rest));

  const changeQuantity = (productId, value) =>
    setQuantities((prev) => ({ ...prev, [productId]: value || 1 }));

  const removeProduct = (productId) => {
    removeFromCart(productId);
    setProducts((prev) => prev.filter((product) => product._id !== productId));
    toggleSelect(productId, false);
  };

  return (
    <div className="max-w-[1240px] mx-auto mt-8">
      <PageBreadcrumb items={[{ title: "Giỏ hàng" }]} />
      <div className="max-w-[1240px] mx-auto mt-8 bg-white py-4">
        <h3 className="mb-3 pl-3 text-lg font-medium">Giỏ hàng ({products.length} sản phẩm)</h3>
        <div className="flex flex-row gap-4 px-4">
          <div className="flex flex-col w-3/4">
            {products.map((product) => {
              const isSelected = product._id in quantities;
              const quantity = quantities[product._id] || 1;

              return (
                <div key={product._id} className="flex flex-row justify-between items-center py-4">
                  <Checkbox
                    checked={isSelected}
                    onChange={(e) => toggleSelect(product._id, e.target.checked)}
                  />
                  <div className="flex w-3/5 flex-row">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-[120px] h-[120px] object-cover"
                    />
                    <div className="flex flex-col justify-between">
                      <div className="max-w-[400px]">{product.name}</div>
                      <div>{formatVND(product.currentPrice)}</div>
                    </div>
                  </div>
                  <InputNumber
                    className="max-w-[80px]"
                    min={1}
                    max={product.quantity}
                    value={quantity}
                    disabled={!isSelected}
                    onChange={(value) => changeQuantity(product._id, value)}
                  />
                  <div className="min-w-[80px] text-center">
                    {formatVND(product.currentPrice * quantity)}
                  </div>
                  <Button danger type="link" onClick={() => removeProduct(product._id)}>
                    <CiTrash className="text-xl" />
                  </Button>
                </div>
              );
            })}
          </div>

          <div className="flex-1 flex flex-col gap-2 p-3 w-full">
            <div className="flex flex-row justify-between mb-6 items-center">
              <p className="text-lg font-semibold">Tổng tiền:</p>
              <p className="text-2xl font-bold text-red-500">{formatVND(totalAmount)}</p>
            </div>
            <Button
              type="primary"
              onClick={() => setIsCheckoutOpen(true)}
              disabled={selectedItems.length === 0}
              className="w-full !p-5"
            >
              <p className="text-xl font-semibold">Thanh toán</p>
            </Button>
            {selectedItems.length === 0 && (
              <div className="text-sm text-red-500 text-center">
                (Vui lòng chọn sản phẩm để thanh toán)
              </div>
            )}
          </div>
        </div>
      </div>

      <CheckoutModal
        open={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={selectedItems}
      />
    </div>
  );
}

export default Cart;
