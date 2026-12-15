import api from "../API/api";

export const fetchStories = async () => {
  const response = await api.get("/stories");
  return response.data.data;
};

export const createStory = async (payload) => {
  const response = await api.post("/stories", payload);
  return response.data.data;
};

export const updateStory = async (id, payload) => {
  const response = await api.put(`/stories/${id}`, payload);
  return response.data.data;
};

export const deleteStory = async (id) => {
  const response = await api.delete(`/stories/${id}`);
  return response.data.data;
};
