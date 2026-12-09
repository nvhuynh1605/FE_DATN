import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import useFetch from "../../hooks/useFetch";
import { getOrderCountByDay } from "../../api/statisticsApi";

/** Biểu đồ đường: số đơn hàng mỗi ngày trong 10 ngày gần nhất. */
export function OrderCountLineChart() {
  const { data } = useFetch(getOrderCountByDay, [], []);

  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <Line type="monotone" dataKey="count" stroke="#8884d8" />
        <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
      </LineChart>
    </ResponsiveContainer>
  );
}
