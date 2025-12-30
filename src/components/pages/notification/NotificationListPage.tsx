import { useState } from "react";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { useI18n } from "../../../hooks/i18n/useI18n";
import { useGetAllUserNotificationsQuery } from "../../../services/api/notification/notification.api";
import { NotificationList } from "../../organisms/notification/NotificationList";

export const NotificationListPage = () => {
  const { t } = useI18n();

  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetAllUserNotificationsQuery({
    page,
    limit,
  });

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity={t("notifications.title")} />;
  }

  const notifications = data.data;
  const totalPages = data.pagination.totalPages;

  return (
    <Layout>
      <SectionHeader title={t("notifications.allNotifications")} />

      <NotificationList
        notifications={notifications}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </Layout>
  );
};
