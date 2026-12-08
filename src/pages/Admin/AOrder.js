import { useMemo } from "react";
import { Button, Form, Input, InputNumber, Modal, Select, Table, notification } from "antd";
import AdminToolbar from "./components/AdminToolbar";
import confirmDelete from "./components/confirmDelete";
import { actionColumn } from "./components/RowActions";
import { TABLE_PAGINATION, clampColumn, dateColumn } from "./components/tableConfig";
import StatusTag from "../../components/StatusTag/StatusTag";
import useFetch from "../../hooks/useFetch";
import useFormModal from "../../hooks/useFormModal";
import useSearchList from "../../hooks/useSearchList";
import {
  createOrder,
  deleteOrder,
  getOrders,
  searchOrders,
  updateOrder,
} from "../../api/orderApi";
import { getProducts } from "../../api/productApi";
import { getErrorMessage } from "../../api/client";
import { ORDER_STATUS_TAGS, toSelectOptions } from "../../constants/status";
import { formatVND } from "../../utils/format";

// Trong form, mỗi dòng sản phẩm chỉ gồm { product: productId, buyQuantity }
const toFormValues = (order) => ({
  fullName: order.fullName,
  phoneNum: order.phoneNum,
  address: order.address,
  note: order.note,
  status: order.status,
  products: order.products.map((item) => ({
    product: item.product_id,
    buyQuantity: item.buyQuantity,
  })),
});

const itemPrice = (item) => item.currentPrice ?? item.price ?? 0;

const buildColumns = ({ onEdit, onDelete }) => [
  actionColumn({ onEdit, onDelete }),
  {
    title: "Products",
    dataIndex: "products",
    width: 250,
    render: (products) =>
      products?.map((item) => (
        <div key={item._id} className="line-clamp-1">
          {item.buyQuantity} × {item.name}
        </div>
      )),
  },
  { title: "Payment ID", dataIndex: "paymentId", width: 250 },
  { title: "Amount", dataIndex: "amount", width: 130, render: formatVND },
  { title: "User", dataIndex: ["userId", "username"], width: 120 },
  { title: "Receiver", dataIndex: "fullName", width: 200 },
  { title: "Phone Number", dataIndex: "phoneNum", width: 150 },
  { title: "Address", dataIndex: "address", width: 250 },
  clampColumn("Note", "note", 200),
  {
    title: "Status",
    dataIndex: "status",
    width: 200,
    render: (status) => <StatusTag status={status} tags={ORDER_STATUS_TAGS} />,
  },
  dateColumn("Order date", "orderDate"),
  dateColumn("Updated At", "updatedAt"),
];

function AOrder() {
  const { items: orders, loading, query, setQuery, reload } = useSearchList(
    getOrders,
    searchOrders
  );
  const { data: products } = useFetch(getProducts, [], []);
  const [form] = Form.useForm();
  const modal = useFormModal(form, toFormValues);

  const productById = useMemo(
    () => Object.fromEntries(products.map((product) => [product._id, product])),
    [products]
  );
  const productOptions = products.map((product) => ({ value: product._id, label: product.name }));

  /**
   * Chuyển dòng sản phẩm trong form thành item của đơn hàng.
   * Sản phẩm đã có sẵn trong đơn thì giữ nguyên giá lúc mua, sản phẩm mới thì lấy giá hiện tại.
   */
  const toOrderItem = ({ product: productId, buyQuantity }) => {
    const existingItem = modal.record?.products.find((item) => item.product_id === productId);
    if (existingItem) return { ...existingItem, buyQuantity: Number(buyQuantity) };

    const product = productById[productId];
    return {
      product_id: productId,
      name: product?.name,
      price: product?.price,
      currentPrice: product?.currentPrice,
      buyQuantity: Number(buyQuantity),
    };
  };

  const handleSubmit = async ({ products: rows = [], ...info }) => {
    const orderItems = rows.map(toOrderItem);
    const amount = orderItems.reduce((sum, item) => sum + itemPrice(item) * item.buyQuantity, 0);
    const data = { ...info, products: orderItems, amount };

    try {
      if (modal.isEdit) {
        await updateOrder(modal.record._id, data);
        notification.success({ message: "Order updated successfully" });
      } else {
        await createOrder(data);
        notification.success({ message: "Order created successfully" });
      }
      modal.close();
      reload();
    } catch (error) {
      notification.error({ message: getErrorMessage(error, "Failed to save order") });
    }
  };

  const handleDelete = (order) =>
    confirmDelete({ itemName: "order", onDelete: () => deleteOrder(order._id), onDone: reload });

  return (
    <>
      <AdminToolbar
        title="List orders"
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Search orders"
        onAdd={modal.openCreate}
      />
      <Table
        rowKey="_id"
        columns={buildColumns({ onEdit: modal.openEdit, onDelete: handleDelete })}
        dataSource={orders}
        loading={loading}
        scroll={{ x: 2000, y: 500 }}
        pagination={TABLE_PAGINATION}
      />

      <Modal
        title={modal.isEdit ? "Update Order" : "Add New Order"}
        open={modal.open}
        onCancel={modal.close}
        footer={null}
        width={1000}
        forceRender
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.List
            name="products"
            rules={[
              {
                validator: (_, rows) =>
                  rows?.length ? Promise.resolve() : Promise.reject(new Error("Add at least one product")),
              },
            ]}
          >
            {(fields, { add, remove }, { errors }) => (
              <>
                {fields.map(({ key, name }) => (
                  <div key={key} className="flex gap-4 items-center">
                    <Form.Item
                      name={[name, "product"]}
                      label="Product"
                      rules={[{ required: true, message: "Please select a product" }]}
                      className="w-4/5"
                    >
                      <Select
                        showSearch
                        optionFilterProp="label"
                        placeholder="Select a product"
                        options={productOptions}
                      />
                    </Form.Item>
                    <Form.Item
                      name={[name, "buyQuantity"]}
                      label="Quantity"
                      rules={[{ required: true, message: "Please enter quantity" }]}
                    >
                      <InputNumber min={1} placeholder="Quantity" />
                    </Form.Item>
                    <Button type="link" danger onClick={() => remove(name)}>
                      X
                    </Button>
                  </div>
                ))}
                <Button type="dashed" onClick={() => add()} block>
                  Add Product
                </Button>
                <Form.ErrorList errors={errors} />
              </>
            )}
          </Form.List>

          <div className="flex flex-row gap-4 mt-4">
            <Form.Item
              name="fullName"
              label="Receiver's Name"
              rules={[{ required: true, message: "Please enter the receiver's name" }]}
              className="w-1/2"
            >
              <Input />
            </Form.Item>
            <Form.Item name="phoneNum" label="Phone Number" className="w-1/2">
              <Input />
            </Form.Item>
          </div>
          <Form.Item
            name="address"
            label="Address"
            rules={[{ required: true, message: "Please enter the address" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: "Please select the status" }]}
          >
            <Select placeholder="Select a status" options={toSelectOptions(ORDER_STATUS_TAGS)} />
          </Form.Item>
          <Form.Item name="note" label="Note">
            <Input.TextArea rows={3} />
          </Form.Item>
          <Button type="primary" htmlType="submit" className="w-full">
            {modal.isEdit ? "Update" : "Create"}
          </Button>
        </Form>
      </Modal>
    </>
  );
}

export default AOrder;
