import api from "./api";

export const getProduk = async () => {
  const res = await api.get("/produk");
  return res.data.data.data;
};

export const getProdukById = async (id: string | number) => {
  const res = await api.get(`/produk/${id}`);
  return res.data.data;
};
