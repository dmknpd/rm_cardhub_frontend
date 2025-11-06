import axios from "axios";

import { BACKEND_HOST } from "../config/config";
import { store } from "../store/store";

const Api = axios.create({
  baseURL: `${BACKEND_HOST}`,
  withCredentials: true,
});

Api.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// --- Utils ---

function getAccessToken(): string | null {
  return store.getState().auth.accessToken;
}

export default Api;
