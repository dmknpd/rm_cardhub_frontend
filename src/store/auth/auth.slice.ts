import { jwtDecode } from "jwt-decode";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface JwtPayload {
  userId: string;
  login: string;
  role: string;
  exp: number;
  iat: number;
}

interface AuthState {
  accessToken: string | null;
  login: string | null;
  isAuthLoading: boolean;
}

const initialState: AuthState = {
  accessToken: null,
  login: null,
  isAuthLoading: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
      state.login = decodeLogin(action.payload);
      state.isAuthLoading = false;
    },
    clearAuth: (state) => {
      state.accessToken = null;
      state.login = null;
      state.isAuthLoading = false;
    },
    setAuthLoading: (state, action: PayloadAction<boolean>) => {
      state.isAuthLoading = action.payload;
    },
  },
});

// --- Utils ---
const decodeLogin = (token: string): string | null => {
  try {
    const payload = jwtDecode<JwtPayload>(token);

    return payload.login;
  } catch {
    return null;
  }
};

export const { setAccessToken, clearAuth, setAuthLoading } = authSlice.actions;
export default authSlice.reducer;
