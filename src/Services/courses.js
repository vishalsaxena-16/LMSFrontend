import api from "../API/api";

export const fetchCourses = async (params = {}) => {
  const response = await api.get("/courses", { params });
  return response.data.data;
};

export const fetchCourseByIdOrSlug = async (idOrSlug) => {
  const response = await api.get(`/courses/${idOrSlug}`);
  return response.data.data;
};

export const createCourse = async (payload) => {
  const response = await api.post("/courses", payload);
  return response.data.data;
};

export const updateCourse = async (id, payload) => {
  const response = await api.put(`/courses/${id}`, payload);
  return response.data.data;
};

export const deleteCourse = async (id) => {
  const response = await api.delete(`/courses/${id}`);
  return response.data.data;
};
