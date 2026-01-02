import { useEffect, useRef } from "react";
import { useI18n } from "../../../hooks/i18n/useI18n";
import type { Notification } from "../../../types/notifications/notification.type";
import { NotificationListItem } from "./NotificationListItem";
import { Loader } from "../../atoms/Loader";

interface NotificationListProps {
  notifications: Notification[];
  currentPage?: number;
  totalPages?: number;
  onLoadMore?: () => void;
  isFetching?: boolean;
}

export const NotificationList = ({
  notifications,
  currentPage,
  totalPages,
  onLoadMore,
  isFetching,
}: NotificationListProps) => {
  const { t } = useI18n();
  const loaderRef = useRef<HTMLDivElement | null>(null);

  const isEmpty = notifications.length === 0;
  const hasMore = currentPage && totalPages && currentPage < totalPages;

  useEffect(() => {
    if (!loaderRef.current || !hasMore || isFetching) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isFetching) {
          onLoadMore?.();
        }
      },
      {
        rootMargin: "200px",
      }
    );

    observer.observe(loaderRef.current);

    return () => observer.disconnect();
  }, [hasMore, onLoadMore, isFetching]);

  if (isEmpty) {
    return (
      <div className="text-center text-gray-400 py-12">
        {t("errors.nothingFound")}
      </div>
    );
  }

  return (
    <div className="space-y-6 w-full">
      <ul className="flex flex-col gap-4">
        {notifications.map((notification) => (
          <NotificationListItem
            key={notification.id}
            notification={notification}
          />
        ))}
      </ul>

      {hasMore ? (
        <div
          ref={loaderRef}
          className="h-10 flex justify-center items-center text-gray-400"
        >
          {isFetching ? <Loader variant="button" /> : t("common.scrollToLoad")}
        </div>
      ) : (
        <p className="text-center text-gray-400 light:text-black/50 text-sm">
          {t("notifications.allLoaded")}
        </p>
      )}
    </div>
  );
};
