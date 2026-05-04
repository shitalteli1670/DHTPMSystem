import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8080/api",
});

export const getBatches = () => API.get("/batch");
export const getDashboardData = () => API.get("/batch/dashboard");
export const createBatch = (batch) => API.post("/batch", batch);
export const updateBatch = (id, batch) => API.put(`/batch/${id}`, batch);
export const deleteBatch = (id) => API.delete(`/batch/${id}`);