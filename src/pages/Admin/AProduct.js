import { useState } from "react";
import { Button, DatePicker, Form, Input, Modal, Select, Table, Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import AdminToolbar from "./components/AdminToolbar";
import confirmDelete from "./components/confirmDelete";
import { actionColumn } from "./components/RowActions";
import { TABLE_PAGINATION, clampColumn, dateColumn } from "./components/tableConfig";
import StatusTag from "../../components/StatusTag/StatusTag";
import useFormModal from "../../hooks/useFormModal";
import useSearchList from "../../hooks/useSearchList";
import useFetch from "../../hooks/useFetch";
import {
  createProduct,
  deleteProduct,
  getProducts,
  searchProductsAdmin,
  updateProduct,
} from "../../api/productApi";
import { getCategories } from "../../api/categoryApi";
import { getErrorMessage } from "../../api/client";
import { ACTIVE_STATUS_TAGS, toSelectOptions } from "../../constants/status";
import { formatVND } from "../../utils/format";
import { getUploadedFile, toFormData, uploadValueFromEvent } from "../../utils/form";

const toFormValues = (product) => ({
  name: product.name,
  category_id: product.category_id?._id,
  author: product.author,
  publishingHouse: product.publishingHouse,
  status: product.status,
  price: product.price,
  sale: product.sale,
  quantity: product.quantity,
  sold: product.sold,
  des: product.des,
});

/** Lọc theo khoảng ngày tạo (giá trị của RangePicker: [dayjs, dayjs]). */
const isCreatedInRange = (product, range) => {
  if (!range) return true;
  const createdAt = new Date(product.createdAt);
  return createdAt >= range[0].startOf("day").toDate() && createdAt <= range[1].endOf("day").toDate();
};

const buildColumns = ({ onEdit, onDelete }) => [
  actionColumn({ onEdit, onDelete }),
  {
    title: "Image",
    dataIndex: "image_url",
    width: 100,
    render: (url) => <img src={url} alt="product" className="w-[45px] h-[45px] object-cover" />,
  },
  clampColumn("Name", "name", 200),
  { title: "Category", dataIndex: ["category_id", "name"], width: 150 },
  { title: "Author", dataIndex: "author", width: 200 },
  { title: "NXB", dataIndex: "publishingHouse", width: 150 },
  { title: "Price", dataIndex: "price", width: 120, render: formatVND },
  { title: "Discount (%)", dataIndex: "sale", width: 120 },
  { title: "Current price", dataIndex: "currentPrice", width: 120, render: formatVND },
  { title: "Quantity", dataIndex: "quantity", width: 120 },
  { title: "Sold", dataIndex: "sold", width: 120 },
  clampColumn("Description", "des", 250),
  dateColumn("Created At", "createdAt"),
  dateColumn("Updated At", "updatedAt"),
  {
    title: "Status",
    dataIndex: "status",
    width: 100,
    render: (status) => <StatusTag status={status} tags={ACTIVE_STATUS_TAGS} />,
  },
];

function AProduct() {
  const { items, loading, query, setQuery, reload } = useSearchList(
    getProducts,
    searchProductsAdmin
  );
  const { data: categories } = useFetch(getCategories, [], []);
  const [createdRange, setCreatedRange] = useState(null);
  const [form] = Form.useForm();
  const modal = useFormModal(form, toFormValues);

  const products = items.filter((product) => isCreatedInRange(product, createdRange));

  const handleSave = async () => {
    const values = await form.validateFields().catch(() => null);
    if (!values) return;

    const { image, ...fields } = values;
    const formData = toFormData({ ...fields, sold: fields.sold ?? 0 }, { image: getUploadedFile(image) });

    try {
      if (modal.isEdit) {
        await updateProduct(modal.record._id, formData);
        message.success("Product updated successfully");
      } else {
        await createProduct(formData);
        message.success("Product added successfully");
      }
      modal.close();
      reload();
    } catch (error) {
      message.error(getErrorMessage(error, "Failed to save the product"));
    }
  };

  const handleDelete = (product) =>
    confirmDelete({
      itemName: "product",
      onDelete: () => deleteProduct(product._id),
      onDone: reload,
    });

  const requiredRule = (label) => [{ required: true, message: `Please enter the ${label}` }];

  return (
    <>
      <AdminToolbar
        title="List Products"
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Search by name, author, category"
        extra={
          <div>
            <div>Created At</div>
            <DatePicker.RangePicker onChange={setCreatedRange} />
          </div>
        }
        onAdd={modal.openCreate}
        addLabel="Add New Product"
      />
      <Table
        rowKey="_id"
        columns={buildColumns({ onEdit: modal.openEdit, onDelete: handleDelete })}
        dataSource={products}
        loading={loading}
        scroll={{ x: 2000, y: 500 }}
        pagination={TABLE_PAGINATION}
      />

      <Modal
        title={modal.isEdit ? "Edit Product" : "Add New Product"}
        open={modal.open}
        onOk={handleSave}
        onCancel={modal.close}
        width={800}
        forceRender
      >
        <Form form={form} layout="vertical">
          <div className="flex flex-row gap-2">
            <Form.Item name="name" label="Product Name" rules={requiredRule("product name")} className="w-3/5">
              <Input />
            </Form.Item>
            <Form.Item
              name="category_id"
              label="Category"
              rules={[{ required: true, message: "Please select a category" }]}
              className="flex-1"
            >
              <Select
                showSearch
                optionFilterProp="label"
                placeholder="Select a category"
                options={categories.map((c) => ({ value: c._id, label: c.name }))}
              />
            </Form.Item>
          </div>
          <div className="flex flex-row gap-2">
            <Form.Item name="author" label="Author" rules={requiredRule("author")} className="w-1/2">
              <Input />
            </Form.Item>
            <Form.Item name="publishingHouse" label="NXB" rules={requiredRule("publisher")} className="flex-1">
              <Input />
            </Form.Item>
          </div>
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
            name="status"
            label="Status"
            rules={[{ required: true, message: "Please select the status" }]}
          >
            <Select placeholder="Select a status" options={toSelectOptions(ACTIVE_STATUS_TAGS)} />
          </Form.Item>
          <div className="flex flex-row gap-2">
            <Form.Item name="price" label="Price" rules={requiredRule("price")}>
              <Input type="number" />
            </Form.Item>
            <Form.Item name="sale" label="Discount (%)" rules={requiredRule("discount")}>
              <Input type="number" />
            </Form.Item>
            <Form.Item name="quantity" label="Quantity" rules={requiredRule("quantity")}>
              <Input type="number" />
            </Form.Item>
            <Form.Item name="sold" label="Sold">
              <Input type="number" />
            </Form.Item>
          </div>
          <Form.Item name="des" label="Description">
            <Input.TextArea rows={5} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}

export default AProduct;
