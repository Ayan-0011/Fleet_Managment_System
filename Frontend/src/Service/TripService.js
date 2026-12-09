import api from "./api";

export const getTrips = async () => {
  const res = await api.get("/api/trip");
  return res.data;
};

export const getSingleTrip = async (id) => {
  const res = await api.get(`/api/trip/${id}`);
  return res.data;
};

export const createTrip = async (data) => {
  const res = await api.post("/api/trip/created", data);
  return res.data;
};

export const getMyTrips = async () => {
  const res = await api.get("/api/trip/my-trips", {
    headers: { "Cache-Control": "no-cache" },
    params: { _t: Date.now() },
  });
  return res.data;
};

export const updateTripStatus = async (id, tripStatus) => {
  const res = await api.patch(`/api/trip/${id}/status`, { tripStatus });
  return res.data;
};
