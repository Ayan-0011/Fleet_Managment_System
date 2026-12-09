import api from "./api";

export const getAllmaintenance = async () => {
  const res = await api.get("/api/maintenance");
  return res.data;
};

export const getSinglemaintenance = async (id) => {
  const res = await api.get(`/api/maintenance/${id}`);
  return res.data;
};

export const AddMaintenancerecord = async (data) => {
  const res = await api.post("/api/maintenance/create", data);
  return res.data;
};
