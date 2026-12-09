import { Form, Input, Modal, Select, Table, message } from "antd";
import AdminToolbar from "./components/AdminToolbar";
import confirmDelete from "./components/confirmDelete";
import { actionColumn } from "./components/RowActions";
import { TABLE_PAGINATION, dateColumn } from "./components/tableConfig";
import StatusTag from "../../components/StatusTag/StatusTag";
import useFormModal from "../../hooks/useFormModal";
import useSearchList from "../../hooks/useSearchList";
import {
  createCategory,
  deleteCategory,
  getCategories,
  searchCategories,
  updateCategory,
} from "../../api/categoryApi";
import { getErrorMessage } from "../../api/client";
import { ACTIVE_STATUS_TAGS, toSelectOptions } from "../../constants/status";

const toFormValues = ({ name, status }) => ({ name, status });

function ACategory() {
  const { items, loading, query, setQuery, reload } = useSearchList(
    getCategories,
    searchCategories
  );
  const [form] = Form.useForm();
  const modal = useFormModal(form, toFormValues);

  const handleSave = async () => {
    const values = await form.validateFields().catch(() => null);
    if (!values) return; // antd đã hiển thị lỗi tại từng field

    try {
      if (modal.isEdit) {
        await updateCategory(modal.record._id, values);
        message.success("Category updated successfully");
      } else {
        await createCategory(values);
        message.success("Category created successfully");
      }
      modal.close();
      reload();
    } catch (error) {
      message.error(getErrorMessage(error, "Failed to save the category"));
    }
  };

  const handleDelete = (category) =>
    confirmDelete({
      itemName: "category",
      onDelete: () => deleteCategory(category._id),
      onDone: reload,
    });

  const columns = [
    actionColumn({ onEdit: modal.openEdit, onDelete: handleDelete }),
    { title: "ID", dataIndex: "_id" },
    { title: "Name", dataIndex: "name" },
    dateColumn("Created At", "createdAt"),
    dateColumn("Updated At", "updatedAt"),
    {
      title: "Status",
      dataIndex: "status",
      render: (status) => <StatusTag status={status} tags={ACTIVE_STATUS_TAGS} />,
    },
  ];

  return (
    <>
      <AdminToolbar
        title="List categories"
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Search category"
        onAdd={modal.openCreate}
      />
      <Table
        rowKey="_id"
        columns={columns}
        dataSource={items}
        loading={loading}
        scroll={{ y: 400 }}
        pagination={TABLE_PAGINATION}
      />

      <Modal
        title={modal.isEdit ? "Update Category" : "Add New Category"}
        open={modal.open}
        onOk={handleSave}
        onCancel={modal.close}
        forceRender
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Category Name"
            rules={[{ required: true, message: "Please enter the category name" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: "Please select the status" }]}
          >
            <Select placeholder="Select a status" options={toSelectOptions(ACTIVE_STATUS_TAGS)} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}

export default ACategory;
