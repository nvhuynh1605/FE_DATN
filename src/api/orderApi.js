import client from "./client";

export const getOrders = () => client.get("/order");
export const getOrdersByUser = (userId) => client.get(`/order/user/${userId}`);
/** userId không bắt buộc: có thì chỉ tìm trong đơn của user đó. */
export const searchOrders = (query, userId) =>
  client.get("/order/search", { params: { query, userId } });
export const createOrder = (data) => client.post("/order", data);
export const updateOrder = (id, data) => client.put(`/order/${id}`, data);
export const deleteOrder = (id) => client.delete(`/order/${id}`);

/** Bán chạy toàn thời gian: `[{ _id: productId, name, totalQuantity }]`. */
export const getBestSelling = () => client.get("/top-selling-products");
/** Top 5 tuần này: `[{ _id: productId, productName, totalQuantity }]`. */
export const getTopWeek = () => client.get("/top-week");

// ----- PayPal -----
/** products: giá tính bằng USD. Trả về `{ approvalUrl }`. */
export const createPaypalPayment = (products) => client.post("/create-payment", { products });
export const executePaypalPayment = (params) => client.get("/execute-payment", { params });
