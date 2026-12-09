import { Tag } from "antd";

const UNKNOWN = { label: "Không xác định", color: "default" };

/** Hiển thị trạng thái theo bảng cấu hình trong constants/status.js. */
function StatusTag({ status, tags }) {
  const { label, color } = tags[status] || UNKNOWN;
  return <Tag color={color}>{label}</Tag>;
}

export default StatusTag;
