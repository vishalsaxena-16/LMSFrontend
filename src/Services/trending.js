import api from "../API/api";

export const fetchTrendingPublic = async () => {
  const response = await api.get("/trending");
  return response.data.data;
};

export const updateTrendingHeader = async (payload) => {
  const response = await api.put("/trending/header", payload);
  return response.data.data;
};

export const fetchTrendingAdminSlides = async () => {
  const response = await api.get("/trending/admin/slides");
  return response.data.data;
};

export const createTrendingSlide = async (payload) => {
  const response = await api.post("/trending/slides", payload);
  return response.data.data;
};

export const updateTrendingSlide = async (id, payload) => {
  const response = await api.put(`/trending/slides/${id}`, payload);
  return response.data.data;
};

export const deleteTrendingSlide = async (id) => {
  const response = await api.delete(`/trending/slides/${id}`);
  return response.data.data;
};
