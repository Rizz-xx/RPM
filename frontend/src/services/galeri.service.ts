import api from "./api";

export interface GaleriPayload {
  title?: string;
  filename: string;
  caption?: string;
}

export const getGaleri = async (params?: { page?: number; limit?: number; search?: string }) => {
  const res = await api.get("/galeri", { params });
  const innerData = res.data?.data;
  if (Array.isArray(innerData)) return innerData;
  return innerData?.data || [];
};

export const getGaleriById = async (id: string | number) => {
  const res = await api.get(`/galeri/${id}`);
  return res.data?.data;
};

export const uploadGaleriImage = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await api.post("/galeri/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data?.data; // returns { filename, url }
};

export const createGaleri = async (data: GaleriPayload) => {
  const res = await api.post("/galeri", data);
  return res.data;
};

export const updateGaleri = async (id: number, data: Partial<GaleriPayload>) => {
  const res = await api.patch(`/galeri/${id}`, data);
  return res.data;
};

export const deleteGaleri = async (id: number) => {
  const res = await api.delete(`/galeri/${id}`);
  return res.data;
};
