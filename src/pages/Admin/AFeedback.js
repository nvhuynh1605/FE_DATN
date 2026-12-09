import { Table } from "antd";
import AdminToolbar from "./components/AdminToolbar";
import { TABLE_PAGINATION, dateColumn } from "./components/tableConfig";
import useSearchList from "../../hooks/useSearchList";
import { getFeedbacks, searchFeedbacks } from "../../api/feedbackApi";

const COLUMNS = [
  { title: "ID", dataIndex: "_id" },
  { title: "Content", dataIndex: "content" },
  { title: "User", dataIndex: ["user", "username"] },
  { title: "Email", dataIndex: "email" },
  { title: "Phone Number", dataIndex: "phoneNum" },
  dateColumn("Created At", "createdAt"),
];

function AFeedback() {
  const { items, loading, query, setQuery } = useSearchList(getFeedbacks, searchFeedbacks);

  return (
    <>
      <AdminToolbar
        title="Feedback Management"
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Search by content or username"
      />
      <Table
        rowKey="_id"
        columns={COLUMNS}
        dataSource={items}
        loading={loading}
        scroll={{ y: 400 }}
        pagination={TABLE_PAGINATION}
      />
    </>
  );
}

export default AFeedback;
