import api from "./api";

export const getGaleri = async () => {
  const res = await api.get("/galeri");
  return res.data.data.data;
};

export const getGaleriById = async (id: string | number) => {
  const res = await api.get(`/galeri/${id}`);
  return res.data.data;
};
