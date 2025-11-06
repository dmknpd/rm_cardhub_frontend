import { jwtDecode } from "jwt-decode";
import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { LoginFormData } from "../validation/login.schema";
import { login, logout, refreshToken, register } from "../api/auth.api";
import type { RegisterFormData } from "../validation/register.schema";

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
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  accessToken: null,
  login: null,
  loading: false,
  error: null,
};

export const loginThunk = createAsyncThunk(
  "auth/login",
  async (data: LoginFormData, { rejectWithValue }) => {
    try {
      const res = await login(data);
      return res.data.accessToken;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Login failed");
    }
  }
);

export const registerThunk = createAsyncThunk(
  "auth/register",
  async (data: RegisterFormData, { rejectWithValue }) => {
    try {
      const res = await register(data);
      return res.data.accessToken;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Registration failed"
      );
    }
  }
);

export const refreshThunk = createAsyncThunk(
  "auth/refresh",
  async (_, { rejectWithValue }) => {
    try {
      const res = await refreshToken();
      return res.data.accessToken;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Refresh failed");
    }
  }
);

export const logoutThunk = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await logout();
      return null;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Logout failed");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuth: (state) => {
      state.accessToken = null;
      state.login = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // login
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action: PayloadAction<string>) => {
        state.loading = false;
        state.accessToken = action.payload;
        state.login = decodeLogin(action.payload);
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // register
      .addCase(registerThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        registerThunk.fulfilled,
        (state, action: PayloadAction<string>) => {
          state.loading = false;
          state.accessToken = action.payload;
          state.login = decodeLogin(action.payload);
        }
      )
      .addCase(registerThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // refresh
      .addCase(
        refreshThunk.fulfilled,
        (state, action: PayloadAction<string>) => {
          state.accessToken = action.payload;
          state.login = decodeLogin(action.payload);
        }
      )
      .addCase(refreshThunk.rejected, (state) => {
        state.accessToken = null;
        state.login = null;
      })

      // logout
      .addCase(logoutThunk.fulfilled, (state) => {
        state.accessToken = null;
        state.login = null;
      });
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

export default authSlice.reducer;
