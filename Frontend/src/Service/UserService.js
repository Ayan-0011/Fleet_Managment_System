import api from "./api";

export const createUser = async (data) => {
  const res = await api.post("/api/auth/register", data);
  return res.data;
};

export const getMe = async () => {
  const res = await api.get("/api/auth/me");
  return res.data;
};

export const getUser = async () => {
  const res = await api.get("/api/auth/users");
  return res.data;
};

export const editUser = async (id, data) => {
  const res = await api.patch(`/api/auth/users/${id}`, data);
  return res.data;
};

export const deletUser = async (id) => {
  const res = await api.delete(`/api/auth/users/${id}`);
  return res.data;
};
