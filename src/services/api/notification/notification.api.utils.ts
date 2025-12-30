import { notificationApi } from "./notification.api";
import type { Notification } from "../../../types/notifications/notification.type";
import type { AppDispatch } from "../../../store/store";

export const addIncomingNotification = (
  dispatch: AppDispatch,
  notification: Notification
) => {
  dispatch(
    notificationApi.util.updateQueryData(
      "getAllUserNotifications",
      { page: 1, limit: 20 },
      (draft) => {
        if (!draft?.data) return;

        draft.data = [notification, ...draft.data];
        draft.pagination.total += 1;
      }
    )
  );
};
