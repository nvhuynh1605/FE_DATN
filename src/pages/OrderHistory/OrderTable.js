import { useCallback } from "react";
import { Button, Input, Modal, Table, notification } from "antd";
import { CiTrash } from "react-icons/ci";
import StatusTag from "../../components/StatusTag/StatusTag";
import useSearchList from "../../hooks/useSearchList";
import { getOrdersByUser, searchOrders, updateOrder } from "../../api/orderApi";
import { ORDER_STATUS, ORDER_STATUS_TAGS } from "../../constants/status";
import { getUserId } from "../../utils/auth";
import { formatDateTime, formatVND } from "../../utils/format";
import { TABLE_PAGINATION } from "../Admin/components/tableConfig";

const buildColumns = (onCancelOrder) => [
  {
    title: "Action",
    width: 100,
    // Chỉ được huỷ đơn khi đơn còn đang xử lý
    render: (_, order) =>
      order.status === ORDER_STATUS.PROCESSING && (
        <Button type="link" danger onClick={() => onCancelOrder(order)}>
          <CiTrash className="text-lg" />
        </Button>
      ),
  },
  {
    title: "Status",
    dataIndex: "status",
    width: 200,
    render: (status) => <StatusTag status={status} tags={ORDER_STATUS_TAGS} />,
  },
  {
    title: "Name",
    dataIndex: "products",
    render: (products) =>
      products?.map((product) => (
        <div key={product._id} className="line-clamp-1">
          {product.name}
        </div>
      )),
  },
  { title: "Total", dataIndex: "amount", width: 150, render: formatVND },
  {
    title: "Receiver",
    dataIndex: "fullName",
    width: 200,
    render: (fullName) => <div className="line-clamp-2">{fullName}</div>,
  },
  { title: "Phone Number", dataIndex: "phoneNum", width: 150 },
  {
    title: "Address",
    dataIndex: "address",
    width: 250,
    render: (address) => <div className="line-clamp-2">{address}</div>,
  },
  { title: "Order date", dataIndex: "orderDate", render: formatDateTime },
];

function OrderTable() {
  const userId = getUserId();

  const fetchMyOrders = useCallback(() => getOrdersByUser(userId), [userId]);
  const searchMyOrders = useCallback((keyword) => searchOrders(keyword, userId), [userId]);
  const { items: orders, loading, query, setQuery, reload } = useSearchList(
    fetchMyOrders,
    searchMyOrders
  );

  const confirmCancel = (order) =>
    Modal.confirm({
      title: "Huỷ đơn hàng",
      content: "Bạn có chắc chắn muốn huỷ đơn hàng này?",
      okText: "Huỷ đơn",
      okButtonProps: { danger: true },
      cancelText: "Quay lại",
      onOk: async () => {
        try {
          await updateOrder(order._id, { status: ORDER_STATUS.CANCELLED });
          notification.success({ message: "Đã huỷ đơn hàng" });
          reload();
        } catch {
          notification.error({ message: "Huỷ đơn hàng thất bại" });
        }
      },
    });

  return (
    <div>
      <Input.Search
        placeholder="Tìm đơn hàng"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ marginBottom: 16, width: 300 }}
      />
      <Table
        rowKey="_id"
        columns={buildColumns(confirmCancel)}
        dataSource={orders}
        loading={loading}
        scroll={{ x: 1500, y: 500 }}
        pagination={TABLE_PAGINATION}
      />
    </div>
  );
}

export default OrderTable;
