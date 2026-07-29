import api from "./api";

export const getPrograms = async () => {
  const res = await api.get("/programs");
  return res.data.data.data;
};

export const getProgramById = async (id: string | number) => {
  const res = await api.get(`/programs/${id}`);
  return res.data.data;
};
