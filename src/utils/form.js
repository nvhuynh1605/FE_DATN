/**
 * Tạo FormData từ object, bỏ qua giá trị undefined/null
 * (tránh gửi chuỗi "undefined" lên server).
 */
export function toFormData(fields, files = {}) {
  const formData = new FormData();
  Object.entries(fields).forEach(([key, value]) => {
    if (value !== undefined && value !== null) formData.append(key, value);
  });
  Object.entries(files).forEach(([key, file]) => {
    if (file) formData.append(key, file);
  });
  return formData;
}

/** Lấy File gốc từ giá trị của antd Upload (fileList). */
export const getUploadedFile = (fileList) => fileList?.[0]?.originFileObj;

/** Dùng cho `<Form.Item valuePropName="fileList" getValueFromEvent={...}>` bọc antd Upload. */
export const uploadValueFromEvent = (event) => (Array.isArray(event) ? event : event?.fileList);
