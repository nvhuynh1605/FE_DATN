import { useState } from "react";

/**
 * Quản lý trạng thái của modal Thêm / Sửa dùng antd Form.
 *  - openCreate(): mở form trống
 *  - openEdit(record): mở form điền sẵn `toFormValues(record)`
 *  - record: bản ghi đang sửa (null khi đang thêm mới)
 *
 * Modal chứa Form nên đặt `forceRender` để form luôn được mount.
 */
export default function useFormModal(form, toFormValues = (record) => record) {
  const [state, setState] = useState({ open: false, record: null });

  const openCreate = () => {
    form.resetFields();
    setState({ open: true, record: null });
  };

  const openEdit = (record) => {
    form.resetFields();
    form.setFieldsValue(toFormValues(record));
    setState({ open: true, record });
  };

  const close = () => setState({ open: false, record: null });

  return {
    open: state.open,
    record: state.record,
    isEdit: Boolean(state.record),
    openCreate,
    openEdit,
    close,
  };
}
