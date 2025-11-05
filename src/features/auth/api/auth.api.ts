import Api from "../../../api/api";

interface LoginData {
  email: string;
  password: string;
}

export const login = async (data: LoginData) => {
  const response = await Api.post("/auth/login", data);
  return response.data;
};
