import { jwtDecode } from "jwt-decode";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface JwtPayload {
  sub: number;
  login: string;
  role: "admin" | "user";
  exp: number;
  iat: number;
}

interface AuthState {
  accessToken: string | null;
  userId: number | null;
  login: string | null;
  role: "admin" | "user" | null;
  isAdmin: boolean;
  isAuthLoading: boolean;
}

const initialState: AuthState = {
  accessToken: null,
  userId: null,
  login: null,
  role: null,
  isAdmin: false,
  isAuthLoading: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAccessToken: (state, { payload }: PayloadAction<string>) => {
      const decoded = decodeToken(payload);
      const role = decoded?.role ?? null;
      return {
        ...state,
        accessToken: payload,
        userId: decoded?.sub ?? null,
        login: decoded?.login ?? null,
        role,
        isAdmin: role === "admin",
        isAuthLoading: false,
      };
    },
    clearAuth: () => ({
      ...initialState,
      isAuthLoading: false,
    }),
    setAuthLoading: (state, action: PayloadAction<boolean>) => {
      state.isAuthLoading = action.payload;
    },
  },
});

// --- Utils ---
const decodeToken = (token: string): Partial<JwtPayload> | null => {
  try {
    return jwtDecode<JwtPayload>(token);
  } catch {
    return null;
  }
};

export const { setAccessToken, clearAuth, setAuthLoading } = authSlice.actions;
export default authSlice.reducer;
