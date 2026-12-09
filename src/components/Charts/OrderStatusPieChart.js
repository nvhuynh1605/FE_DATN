import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import useFetch from "../../hooks/useFetch";
import { getOrderStatusStats } from "../../api/statisticsApi";

// Key là nhãn trạng thái backend trả về (BE-DATN/constants/status.js)
const STATUS_COLORS = {
  "Đã hủy": "#FF8042",
  "Đang xử lý": "#FFBB28",
  "Đã thanh toán": "#0088FE",
  "Đã giao hàng": "#00C49F",
};

/** Biểu đồ tròn: số đơn hàng theo trạng thái. */
export function OrderStatusPieChart() {
  const { data } = useFetch(getOrderStatusStats, [], []);

  return (
    <ResponsiveContainer width="100%" height={400}>
      <PieChart>
        <Pie data={data} dataKey="count" nameKey="status" cx="50%" cy="50%" outerRadius={150} label>
          {data.map(({ status }) => (
            <Cell key={status} fill={STATUS_COLORS[status] || "#CCCCCC"} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
