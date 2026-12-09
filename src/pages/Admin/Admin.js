import { IncomeBarChart } from "../../components/Charts/IncomeBarChart";
import { OrderCountLineChart } from "../../components/Charts/OrderCountLineChart";
import { OrderStatusPieChart } from "../../components/Charts/OrderStatusPieChart";
import useFetch from "../../hooks/useFetch";
import { getStatistics } from "../../api/statisticsApi";
import { formatVND } from "../../utils/format";

function StatCard({ title, value }) {
  return (
    <div className="w-1/4 bg-white p-4 rounded-xl min-h-[120px]">
      <div className="text-xl font-semibold">{title}</div>
      <div className="text-lg mt-2">{value}</div>
    </div>
  );
}

function ChartCard({ title, className, children }) {
  return (
    <div className={`bg-white p-4 rounded-xl ${className}`}>
      {title && <div className="mb-4 underline">{title}</div>}
      {children}
    </div>
  );
}

/** Dashboard thống kê của admin. */
function Admin() {
  const { data: stats } = useFetch(getStatistics, [], {});

  return (
    <div className="flex flex-col gap-10 w-full">
      <div className="text-2xl font-bold">Thống kê</div>

      <div className="w-full flex flex-row gap-4">
        <StatCard title="Tổng Sản Phẩm" value={stats.totalProducts ?? 0} />
        <StatCard title="Tổng Đơn Hàng" value={stats.totalOrders ?? 0} />
        <StatCard title="Tổng Số Tiền" value={formatVND(stats.totalAmount)} />
        <StatCard title="Số Tiền Tháng" value={formatVND(stats.currentMonthTotalAmount)} />
      </div>

      <div className="flex flex-row gap-4 w-full">
        <ChartCard title="Thống kê đơn hàng" className="w-8/12">
          <OrderCountLineChart />
        </ChartCard>
        <ChartCard className="w-4/12">
          <OrderStatusPieChart />
        </ChartCard>
      </div>

      <div className="flex flex-row gap-4 w-full">
        <ChartCard title="Thống kê doanh thu tháng" className="w-8/12">
          <IncomeBarChart />
        </ChartCard>
      </div>
    </div>
  );
}

export default Admin;
