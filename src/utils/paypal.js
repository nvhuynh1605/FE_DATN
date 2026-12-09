// Thông tin giao hàng được lưu tạm trong lúc người dùng sang trang PayPal,
// khi PayPal redirect về /payment-detail sẽ đọc lại để tạo đơn hàng.
import { USD_TO_VND_RATE } from "../constants";

const PAYMENT_INFO_KEY = "paymentInfo";

export const vndToUsd = (vnd) => Number((Number(vnd) / USD_TO_VND_RATE).toFixed(2));

export const savePaymentInfo = (info) =>
  localStorage.setItem(PAYMENT_INFO_KEY, JSON.stringify(info));

export function takePaymentInfo() {
  const info = JSON.parse(localStorage.getItem(PAYMENT_INFO_KEY) || "{}");
  localStorage.removeItem(PAYMENT_INFO_KEY);
  return info;
}
