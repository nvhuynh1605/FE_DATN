import client from "./client";

/** `{ totalProducts, totalOrders, totalAmount, currentMonthTotalAmount }` */
export const getStatistics = () => client.get("/statistics");
/** Doanh thu theo tháng: `[{ month, totalIncome }]` */
export const getIncomeStats = () => client.get("/income-stats");
/** Số đơn mỗi ngày trong 10 ngày gần nhất: `[{ date, count }]` */
export const getOrderCountByDay = () => client.get("/orders/statistics");
/** Số đơn theo trạng thái: `[{ status, count }]` */
export const getOrderStatusStats = () => client.get("/orders/status-statistics");
