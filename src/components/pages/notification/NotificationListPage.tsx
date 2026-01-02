import { useState } from "react";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { useI18n } from "../../../hooks/i18n/useI18n";
import {
  useGetAllUserNotificationsQuery,
  useMarkAllAsReadMutation,
} from "../../../services/api/notification/notification.api";
import { NotificationList } from "../../organisms/notification/NotificationList";
import { Button } from "../../atoms/Button";

export const NotificationListPage = () => {
  const { t } = useI18n();

  const [page, setPage] = useState(1);
  const limit = 10;
  const { data, isLoading, isError, isFetching } =
    useGetAllUserNotificationsQuery({
      page,
      limit,
    });

  const [markAllAsRead] = useMarkAllAsReadMutation();

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity={t("notifications.title")} />;
  }

  const handleLoadMore = () => {
    if (!isFetching && page < (data.pagination.totalPages ?? 1)) {
      setPage((p) => p + 1);
    }
  };

  const handleReadAll = async () => {
    await markAllAsRead();
  };

  const notifications = data.data;
  const totalPages = data.pagination.totalPages;

  return (
    <Layout>
      <SectionHeader title={t("notifications.allNotifications")}>
        <div>
          <Button onClick={handleReadAll}>Mark All As Read</Button>
        </div>
      </SectionHeader>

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
