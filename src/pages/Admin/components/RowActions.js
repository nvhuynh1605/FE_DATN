import { Button } from "antd";
import { CiEdit, CiTrash } from "react-icons/ci";

/** Nút Sửa / Xoá ở mỗi dòng của bảng. Truyền prop nào thì hiện nút đó. */
function RowActions({ onEdit, onDelete }) {
  return (
    <>
      {onEdit && (
        <Button type="link" onClick={onEdit}>
          <CiEdit className="text-lg" />
        </Button>
      )}
      {onDelete && (
        <Button type="link" danger onClick={onDelete}>
          <CiTrash className="text-lg" />
        </Button>
      )}
    </>
  );
}

/** Cột "Action" chứa RowActions. */
export const actionColumn = ({ onEdit, onDelete, width = 120 }) => ({
  title: "Action",
  width,
  fixed: "left",
  render: (_, record) => (
    <RowActions
      onEdit={onEdit && (() => onEdit(record))}
      onDelete={onDelete && (() => onDelete(record))}
    />
  ),
});

export default RowActions;
