import { Form, Input, Modal, Table, message } from "antd";
import AdminToolbar from "./components/AdminToolbar";
import confirmDelete from "./components/confirmDelete";
import { actionColumn } from "./components/RowActions";
import { TABLE_PAGINATION, dateColumn } from "./components/tableConfig";
import useFetch from "../../hooks/useFetch";
import useFormModal from "../../hooks/useFormModal";
import { deleteComment, getComments, updateComment } from "../../api/commentApi";
import { getErrorMessage } from "../../api/client";

const fetchNewestComments = async () => [...(await getComments())].reverse();

const toFormValues = ({ content }) => ({ content });

function AComment() {
  const { data: comments, loading, reload } = useFetch(fetchNewestComments, [], []);
  const [form] = Form.useForm();
  const modal = useFormModal(form, toFormValues);

  const handleSave = async () => {
    const values = await form.validateFields().catch(() => null);
    if (!values) return;

    try {
      await updateComment(modal.record._id, values);
      message.success("Comment updated successfully");
      modal.close();
      reload();
    } catch (error) {
      message.error(getErrorMessage(error, "Failed to save the comment"));
    }
  };

  const handleDelete = (comment) =>
    confirmDelete({
      itemName: "comment",
      onDelete: () => deleteComment(comment._id),
      onDone: reload,
    });

  const columns = [
    actionColumn({ onEdit: modal.openEdit, onDelete: handleDelete }),
    { title: "ID", dataIndex: "_id" },
    { title: "Product", dataIndex: ["product", "name"] },
    { title: "Author", dataIndex: ["user", "username"] },
    { title: "Content", dataIndex: "content" },
    dateColumn("Created At", "createdAt"),
  ];

  return (
    <>
      <AdminToolbar title="List Comments" />
      <Table
        rowKey="_id"
        columns={columns}
        dataSource={comments}
        loading={loading}
        scroll={{ y: 400 }}
        pagination={TABLE_PAGINATION}
      />

      <Modal
        title="Update Comment"
        open={modal.open}
        onOk={handleSave}
        onCancel={modal.close}
        forceRender
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="content"
            label="Content"
            rules={[{ required: true, message: "Please enter the comment" }]}
          >
            <Input.TextArea rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}

export default AComment;
