// Giỏ hàng: danh sách id sản phẩm lưu trong localStorage.
const CART_KEY = "productIds";

export function getCartIds() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

const saveCartIds = (ids) => localStorage.setItem(CART_KEY, JSON.stringify(ids));

/** Trả về false nếu sản phẩm đã có trong giỏ. */
export function addToCart(productId) {
  const ids = getCartIds();
  if (ids.includes(productId)) return false;
  saveCartIds([...ids, productId]);
  return true;
}

export function removeFromCart(productId) {
  saveCartIds(getCartIds().filter((id) => id !== productId));
}
