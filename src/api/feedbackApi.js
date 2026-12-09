import client from "./client";

export const getFeedbacks = () => client.get("/feedback");
export const getFeedbacksByUser = (userId) => client.get(`/feedback/user/${userId}`);
export const searchFeedbacks = (query) => client.get("/feedback/search", { params: { query } });
/** data: `{ userId, email, phoneNum, content }` */
export const createFeedback = (data) => client.post("/feedback", data);
