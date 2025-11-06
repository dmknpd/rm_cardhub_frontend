import Api from "../../../api/api";
import type { LoginFormData } from "../validation/login.schema";
import type { RegisterFormData } from "../validation/register.schema";

export const login = async (data: LoginFormData) => {
  const response = await Api.post("/auth/login", data);
  return response.data;
};

export const register = async (data: RegisterFormData) => {
  const response = await Api.post("/auth/register", data);
  return response.data;
};

export const refreshToken = async () => {
  const response = await Api.post("/auth/refresh");
  return response.data;
};

export const logout = async () => {
  const response = await Api.post("/auth/logout");
  return response.data;
};
