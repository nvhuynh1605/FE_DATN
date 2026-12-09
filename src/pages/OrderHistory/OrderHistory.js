import PageBreadcrumb from "../../components/PageBreadcrumb/PageBreadcrumb";
import OrderTable from "./OrderTable";

function OrderHistory() {
  return (
    <div className="max-w-[1240px] mx-auto mt-8">
      <PageBreadcrumb items={[{ title: "Lịch sử mua hàng" }]} />
      <div className="max-w-[1240px] mx-auto mt-8">
        <OrderTable />
      </div>
    </div>
  );
}

export default OrderHistory;
