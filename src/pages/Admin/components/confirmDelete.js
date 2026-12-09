import { Modal, message } from "antd";
import { getErrorMessage } from "../../../api/client";

/**
 * Hộp thoại xác nhận xoá. `onDelete` là hàm async gọi API;
 * thành công thì báo + gọi `onDone`, lỗi thì hiện message từ backend.
 */
export default function confirmDelete({ itemName, onDelete, onDone }) {
  Modal.confirm({
    title: "Confirm Delete",
    content: `Are you sure you want to delete this ${itemName}?`,
    okText: "Delete",
    okButtonProps: { danger: true },
    cancelText: "Cancel",
    onOk: async () => {
      try {
        await onDelete();
        message.success(`Deleted ${itemName} successfully`);
        onDone?.();
      } catch (error) {
        message.error(getErrorMessage(error, `Failed to delete ${itemName}`));
      }
    },
  });
}
