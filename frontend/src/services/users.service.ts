import api from "./api";

export interface UserPayload {
  username: string;
  password?: string;
  name?: string;
  role?: string;
}

export const getUsers = async (params?: { page?: number; limit?: number; search?: string }) => {
  const res = await api.get("/users", { params });
  const innerData = res.data?.data;
  if (Array.isArray(innerData)) return innerData;
  return innerData?.data || [];
};

export const getUserById = async (id: string | number) => {
  const res = await api.get(`/users/${id}`);
  return res.data?.data;
};

export const createUser = async (data: UserPayload) => {
  const res = await api.post("/users", data);
  return res.data;
};

export const updateUser = async (id: number, data: Partial<UserPayload>) => {
  const res = await api.patch(`/users/${id}`, data);
  return res.data;
};

export const deleteUser = async (id: number) => {
  const res = await api.delete(`/users/${id}`);
  return res.data;
};
