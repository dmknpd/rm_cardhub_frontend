import { useEffect, useState } from "react";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { useI18n } from "../../../hooks/i18n/useI18n";
import { useGetAllUserNotificationsQuery } from "../../../services/api/notification/notification.api";
import { NotificationList } from "../../organisms/notification/NotificationList";
import type { Notification } from "../../../types/notifications/notification.type";

export const NotificationListPage = () => {
  const { t } = useI18n();

  const [page, setPage] = useState(1);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const limit = 20;

  const { data, isLoading, isError, isFetching } =
    useGetAllUserNotificationsQuery({
      page,
      limit,
    });

  useEffect(() => {
    const newItems = data?.data;
    if (!newItems) return;

    setNotifications((prev) =>
      page === 1 ? newItems : [...prev, ...newItems]
    );
  }, [data, page]);

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity={t("notifications.title")} />;
  }

  const handleLoadMore = () => {
    if (!isFetching && page < (data?.pagination.totalPages ?? 1)) {
      setPage((p) => p + 1);
    }
  };

  const totalPages = data.pagination.totalPages;

  return (
    <Layout>
      <SectionHeader title={t("notifications.allNotifications")} />

      <NotificationList
        notifications={notifications}
        currentPage={page}
        totalPages={totalPages}
        onLoadMore={handleLoadMore}
        isFetching={isFetching}
      />
    </Layout>
  );
};
