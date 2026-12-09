// Phải khớp với backend: BE-DATN/constants/status.js

export const STATUS = { INACTIVE: 0, ACTIVE: 1 };

export const ORDER_STATUS = {
  CANCELLED: 0,
  PROCESSING: 1,
  PAID: 2,
  DELIVERED: 3,
};

// Cấu hình hiển thị: status -> { label, color } (color là màu của antd Tag)

export const ACTIVE_STATUS_TAGS = {
  [STATUS.ACTIVE]: { label: "Active", color: "green" },
  [STATUS.INACTIVE]: { label: "Draft", color: "volcano" },
};

export const USER_STATUS_TAGS = {
  [STATUS.ACTIVE]: { label: "Active", color: "green" },
  [STATUS.INACTIVE]: { label: "Locked", color: "volcano" },
};

export const ORDER_STATUS_TAGS = {
  [ORDER_STATUS.PROCESSING]: { label: "Đang xử lý", color: "orange" },
  [ORDER_STATUS.PAID]: { label: "Đã thanh toán", color: "blue" },
  [ORDER_STATUS.DELIVERED]: { label: "Giao hàng thành công", color: "green" },
  [ORDER_STATUS.CANCELLED]: { label: "Đã hủy", color: "volcano" },
};

/** Chuyển cấu hình tag thành `options` cho antd Select. */
export const toSelectOptions = (tags) =>
  Object.entries(tags).map(([value, { label }]) => ({ value: Number(value), label }));
