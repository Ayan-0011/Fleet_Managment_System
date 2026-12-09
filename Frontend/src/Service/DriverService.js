import api from "./api";

export const getDriver = async () => {
  const res = await api.get("/api/driver");
  return res.data;
};

export const createDriver = async (data) => {
  const res = await api.post("/api/driver/created", data);
  return res.data;
};

export const updateDriver = async (id, data) => {
  const res = await api.put(`/api/driver/${id}`, data);
  return res.data;
};

export const deleteDriver = async (id) => {
  const res = await api.delete(`/api/driver/${id}`);
  return res.data;
};

export const getProfile = async () => {
  const res = await api.get("/api/driver/profile");
  return res.data;
};

export const UpdateProfile = async (data) => {
  const res = await api.patch("/api/driver/Profile-update", data);
  return res.data;
};

export const UpdateAvailibilty = async (availability) => {
  const res = await api.patch("/api/driver/update-availability", { availability });
  return res.data;
};
