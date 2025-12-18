import { useEffect } from "react";
import { useAppDispatch } from "../../store/hooks";
import {
  setAccessToken,
  clearAuth,
  setAuthLoading,
} from "../../store/auth/auth.slice";
import { useRefreshTokenMutation } from "../../services/api/auth/auth.api";

export const useInitAuth = () => {
  const dispatch = useAppDispatch();
  const [refreshToken] = useRefreshTokenMutation();

  useEffect(() => {
    const init = async () => {
      dispatch(setAuthLoading(true));
      try {
        const { data } = await refreshToken().unwrap();
        if (data?.accessToken) {
          dispatch(setAccessToken(data.accessToken));
        } else {
          dispatch(clearAuth());
        }
      } catch {
        dispatch(clearAuth());
      } finally {
        dispatch(setAuthLoading(false));
      }
    };

    init();
  }, [dispatch, refreshToken]);
};
