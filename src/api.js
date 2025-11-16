import axios from "axios";

const API = "http://127.0.0.1:8000/api";

export const getTasks = () => axios.get(`${API}/tasks/`);

export const createTask = (data) =>
  axios.post(`${API}/create-task/`, data);

export const editTask = (id, data) =>
  axios.put(`${API}/task/${id}/edit/`, data);

export const deleteTask = (id) =>
  axios.delete(`${API}/task/${id}/delete/`);

export const pauseTask = (id) =>
  axios.post(`${API}/task/${id}/pause/`);

export const resumeTask = (id) =>
  axios.post(`${API}/task/${id}/resume/`);

export const runNow = (id) =>
  axios.post(`${API}/task/${id}/run-now/`);

export const cronPreview = (data) =>
  axios.post(`${API}/cron-preview/`, data);

export const getExecutionHistory = () =>
  axios.get(`${API}/execution-history/`);

export const getDashboardStats = () =>
  axios.get(`${API}/dashboard-stats/`);
