import api from "./api";

export interface PesertaPayload {
  name: string;
  email?: string;
  phone?: string;
  program_id?: number;
}

export const getPeserta = async () => {
  const res = await api.get("/peserta");
  const innerData = res.data?.data;
  if (Array.isArray(innerData)) return innerData;
  return innerData?.data || [];
};

export const getPesertaById = async (id: string | number) => {
  const res = await api.get(`/peserta/${id}`);
  return res.data?.data;
};

export const createPeserta = async (data: PesertaPayload) => {
  const res = await api.post("/peserta", data);
  return res.data;
};

export const updatePeserta = async (id: number, data: Partial<PesertaPayload>) => {
  const res = await api.patch(`/peserta/${id}`, data);
  return res.data;
};

export const deletePeserta = async (id: number) => {
  const res = await api.delete(`/peserta/${id}`);
  return res.data;
};
