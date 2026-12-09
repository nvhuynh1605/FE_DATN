import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import useFetch from "../../hooks/useFetch";
import { getIncomeStats } from "../../api/statisticsApi";

/** Biểu đồ cột: doanh thu theo tháng. */
export function IncomeBarChart() {
  const { data } = useFetch(getIncomeStats, [], []);

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="totalIncome" fill="#8884d8" />
      </BarChart>
    </ResponsiveContainer>
  );
}
