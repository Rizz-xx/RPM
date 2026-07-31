import api from "./api";

export interface ProdukPayload {
  name: string;
  description?: string;
  price?: number;
  image?: string;
}

export const getProduk = async (params?: { page?: number; limit?: number; search?: string }) => {
  const res = await api.get("/produk", { params });
  const innerData = res.data?.data;
  if (Array.isArray(innerData)) return innerData;
  return innerData?.data || [];
};

export const getProdukById = async (id: string | number) => {
  const res = await api.get(`/produk/${id}`);
  return res.data?.data;
};

export const uploadProdukImage = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await api.post("/produk/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data?.data; // returns { filename, url }
};

export const createProduk = async (data: ProdukPayload) => {
  const res = await api.post("/produk", data);
  return res.data;
};

export const updateProduk = async (id: number, data: Partial<ProdukPayload>) => {
  const res = await api.patch(`/produk/${id}`, data);
  return res.data;
};

export const deleteProduk = async (id: number) => {
  const res = await api.delete(`/produk/${id}`);
  return res.data;
};
