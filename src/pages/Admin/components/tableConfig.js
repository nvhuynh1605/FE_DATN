import { formatDateTime } from "../../../utils/format";

/** Cấu hình phân trang dùng chung cho các bảng. */
export const TABLE_PAGINATION = {
  defaultPageSize: 10,
  showSizeChanger: true,
  pageSizeOptions: ["5", "10", "20", "50"],
  showTotal: (total) => `Total items: ${total}`,
};

/** Cột hiển thị ngày giờ. */
export const dateColumn = (title, dataIndex) => ({
  title,
  dataIndex,
  width: 200,
  render: formatDateTime,
});

/** Cột text dài, cắt bớt còn 2 dòng. */
export const clampColumn = (title, dataIndex, width) => ({
  title,
  dataIndex,
  width,
  render: (text) => <div className="line-clamp-2">{text}</div>,
});
