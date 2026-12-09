import api from "./api";

export const getAllFuelLogs = async () => {
  const res = await api.get("/api/fuel/", {
    headers: { "Cache-Control": "no-cache" },
    params: { _t: Date.now() },
  });
  return res.data;
};

export const getFuelByTrip = async (tripId) => {
  const res = await api.get(`/api/fuel/${tripId}`, {
    headers: { "Cache-Control": "no-cache" },
    params: { _t: Date.now() },
  });
  return res.data;
};

export const createFuelLog = async (data) => {
  const res = await api.post("/api/fuel/created", data);
  return res.data;
};
