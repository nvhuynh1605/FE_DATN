const vndFormatter = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  maximumFractionDigits: 0,
});

export const formatVND = (amount) => vndFormatter.format(Number(amount) || 0);

export const formatDateTime = (value) => (value ? new Date(value).toLocaleString("vi-VN") : "");

export const formatDate = (value) => (value ? new Date(value).toLocaleDateString("vi-VN") : "");
