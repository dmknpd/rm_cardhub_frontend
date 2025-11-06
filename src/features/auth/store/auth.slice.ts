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
}

const initialState: AuthState = {
  accessToken: null,
  login: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
      state.login = decodeLogin(action.payload);
    },
    clearAuth: (state) => {
      state.accessToken = null;
      state.login = null;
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

export const { setAccessToken, clearAuth } = authSlice.actions;
export default authSlice.reducer;
