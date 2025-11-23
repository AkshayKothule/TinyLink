import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3333/api",
});

// Get all links
export const getLinks = () => api.get("/links");

// Create link
export const createLink = (data) => api.post("/links", data);

// Get stats for one code
export const getLinkStats = (code) => api.get(`/links/${code}`);

// Delete a link
export const deleteLink = (code) => api.delete(`/links/${code}`);
