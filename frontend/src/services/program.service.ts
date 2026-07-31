import api from "./api";

export interface ProgramPayload {
  title: string;
  description?: string;
  start_date?: string;
  end_date?: string;
  price?: number;
}

export const getPrograms = async (params?: { page?: number; limit?: number; search?: string }) => {
  const res = await api.get("/programs", { params });
  const innerData = res.data?.data;
  if (Array.isArray(innerData)) return innerData;
  return innerData?.data || [];
};

export const getProgramById = async (id: string | number) => {
  const res = await api.get(`/programs/${id}`);
  return res.data?.data;
};

export const createProgram = async (data: ProgramPayload) => {
  const res = await api.post("/programs", data);
  return res.data;
};

export const updateProgram = async (id: number, data: Partial<ProgramPayload>) => {
  const res = await api.patch(`/programs/${id}`, data);
  return res.data;
};

export const deleteProgram = async (id: number) => {
  const res = await api.delete(`/programs/${id}`);
  return res.data;
};
