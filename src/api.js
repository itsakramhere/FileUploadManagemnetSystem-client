import axios from "axios";

const API = "https://localhost:7267"; // change if different port

export const register = (username, password) =>
  axios.post(`${API}/auth/register`, { username, password });

export const login = (username, password) =>
  axios.post(`${API}/auth/login`, { username, password });

export const listFiles = (token) =>
  axios.get(`${API}/files`, {
    headers: { Authorization: `Bearer ${token}` }
  });

export const uploadFile = (token, formData, onProgress) =>
  axios.post(`${API}/files/upload`, formData, {
    headers: { Authorization: `Bearer ${token}` },
    onUploadProgress: onProgress
  });

export const downloadFile = (token, id) =>
  axios.get(`${API}/files/${id}/download`, {
    headers: { Authorization: `Bearer ${token}` },
    responseType: "blob"
  });

export const deleteFile = (token, id) =>
  axios.delete(`${API}/files/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
