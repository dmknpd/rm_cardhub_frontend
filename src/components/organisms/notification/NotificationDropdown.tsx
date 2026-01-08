import { Button } from "../../atoms/Button";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "../../../hooks/i18n/useI18n";
import {
  useGetAllUserNotificationsQuery,
  useMarkAllAsReadMutation,
} from "../../../services/api/notification/notification.api";
import { Loader } from "../../atoms/Loader";
import { NotificationList } from "./NotificationList";
import { SectionHeader } from "../../atoms/SectionHeader";
import { NotificationButton } from "../../molecules/notification/NotificationButton";

export const NotificationDropdown = () => {
  const { t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);

  const [page, setPage] = useState(1);
  const limit = 10;
  const { data, isLoading, isFetching } = useGetAllUserNotificationsQuery({
    page,
    limit,
  });

  const [markAllAsRead] = useMarkAllAsReadMutation();

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        dropdownRef.current?.contains(target) ||
        buttonRef.current?.contains(target)
      ) {
        return;
      }

      setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center">
        <Loader variant="button" />
      </div>
    );
  }

  const handleLoadMore = () => {
    if (!isFetching && page < (totalPages ?? 1)) {
      setPage((p) => p + 1);
    }
  };

  const handleReadAll = async () => {
    await markAllAsRead();
  };

  const notifications = data?.data ?? [];
  const unRead = notifications.filter((n) => !n.isRead).length;
  const totalPages = data?.pagination.totalPages;

  return (
    <div className="relative">
      <div ref={buttonRef}>
        <NotificationButton
          unRead={unRead}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />
      </div>

      {isOpen && (
        <div
          ref={dropdownRef}
          className="w-100 max-h-100 p-4 pr-2 top-10 -right-48 bg-gray-900 border-gray-800 light:bg-neutral-100 light:border-neutral-300 shadow-lg border rounded-md overflow-y-auto overflow-x-hidden absolute"
        >
          <SectionHeader
            className="sm:text-xl"
            title={t("notifications.title")}
          >
            <div>
              <Button className="px-2 text-sm" onClick={handleReadAll}>
                Mark All As Read
              </Button>
            </div>
          </SectionHeader>

          <NotificationList
            notifications={notifications}
            currentPage={page}
            totalPages={totalPages}
            onLoadMore={handleLoadMore}
            isFetching={isFetching}
          />
        </div>
      )}
    </div>
  );
};
