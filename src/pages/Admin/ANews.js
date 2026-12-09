import { Button, Form, Input, Modal, Select, Table, Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import AdminToolbar from "./components/AdminToolbar";
import confirmDelete from "./components/confirmDelete";
import { actionColumn } from "./components/RowActions";
import { TABLE_PAGINATION, clampColumn, dateColumn } from "./components/tableConfig";
import StatusTag from "../../components/StatusTag/StatusTag";
import useFormModal from "../../hooks/useFormModal";
import useSearchList from "../../hooks/useSearchList";
import { createNews, deleteNews, getNews, searchNews, updateNews } from "../../api/newsApi";
import { getErrorMessage } from "../../api/client";
import { ACTIVE_STATUS_TAGS, toSelectOptions } from "../../constants/status";
import { getUserId } from "../../utils/auth";
import { getUploadedFile, toFormData, uploadValueFromEvent } from "../../utils/form";

const toFormValues = ({ title, content, status }) => ({ title, content, status });

function ANews() {
  const { items, loading, query, setQuery, reload } = useSearchList(getNews, searchNews);
  const [form] = Form.useForm();
  const modal = useFormModal(form, toFormValues);

  const handleSave = async () => {
    const values = await form.validateFields().catch(() => null);
    if (!values) return;

    const { image, ...fields } = values;
    // `user`: người tạo (khi thêm mới) hoặc người cập nhật (khi sửa)
    const formData = toFormData({ ...fields, user: getUserId() }, { image: getUploadedFile(image) });

    try {
      if (modal.isEdit) {
        await updateNews(modal.record._id, formData);
        message.success("News updated successfully");
      } else {
        await createNews(formData);
        message.success("News created successfully");
      }
      modal.close();
      reload();
    } catch (error) {
      message.error(getErrorMessage(error, "Failed to save the news"));
    }
  };

  const handleDelete = (news) =>
    confirmDelete({ itemName: "news", onDelete: () => deleteNews(news._id), onDone: reload });

  const columns = [
    actionColumn({ onEdit: modal.openEdit, onDelete: handleDelete }),
    { title: "Created by", dataIndex: ["user", "username"] },
    clampColumn("Title", "title"),
    clampColumn("Content", "content"),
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
        title="News Management"
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Search news"
        onAdd={modal.openCreate}
        addLabel="Add News"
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
        title={modal.isEdit ? "Update News" : "Add News"}
        open={modal.open}
        onOk={handleSave}
        onCancel={modal.close}
        width={700}
        forceRender
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="title"
            label="Title"
            rules={[{ required: true, message: "Please enter the title" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="image"
            label="Image"
            valuePropName="fileList"
            getValueFromEvent={uploadValueFromEvent}
            rules={modal.isEdit ? [] : [{ required: true, message: "Please upload an image" }]}
          >
            <Upload listType="picture" beforeUpload={() => false} maxCount={1}>
              <Button icon={<UploadOutlined />}>Upload Image</Button>
            </Upload>
          </Form.Item>
          <Form.Item
            name="content"
            label="Content"
            rules={[{ required: true, message: "Please enter the content" }]}
          >
            <Input.TextArea rows={4} />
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

export default ANews;
