import { NavLink } from "react-router-dom";
import { useI18n } from "../../../hooks/i18n/useI18n";
import type {
  Notification,
  NotificationType,
} from "../../../types/notifications/notification.type";
import clsx from "clsx";
import { useMarkAsReadMutation } from "../../../services/api/notification/notification.api";

export interface NotificationListItemProps {
  notification: Notification;
  className?: string;
}

type NotificationMapItem = {
  title: string;
  content?: string;
  linkTo: string;
};

export const NotificationListItem = ({
  notification,
  className,
}: NotificationListItemProps) => {
  const { t } = useI18n();
  const { referenceId, name, isRead, created_at } = notification;

  const [markAsRead] = useMarkAsReadMutation();

  const handleClick = async () => {
    if (!notification.isRead) {
      await markAsRead(notification.id);
      notification.isRead = true;
    }
  };

  const notificationTextMap: Record<NotificationType, NotificationMapItem> = {
    cardAcquired: {
      title: t("notifications.newCard.title"),
      content: t("notifications.newCard.content", { name }),
      linkTo: `/cards/${referenceId}`,
    },
    cardRemoved: {
      title: t("notifications.cardRemoved.title"),
      content: t("notifications.cardRemoved.content", { name }),
      linkTo: `/cards/${referenceId}`,
    },
    cardSetCompleted: {
      title: t("notifications.cardSetCompleted.title"),
      content: t("notifications.cardSetCompleted.content", { name }),
      linkTo: `/card-sets/${referenceId}`,
    },
    cardSetBroken: {
      title: t("notifications.cardSetBroken.title"),
      content: t("notifications.cardSetBroken.content", { name }),
      linkTo: `/card-sets/${referenceId}`,
    },
    auctionStarted: {
      title: t("notifications.auctionStarted.title"),
      content: t("notifications.auctionStarted.content", { name }),
      linkTo: `/auctions/${referenceId}`,
    },
    auctionEnded: {
      title: t("notifications.auctionEnded.title"),
      content: t("notifications.auctionEnded.content", { name }),
      linkTo: `/auctions/${referenceId}`,
    },
    auctionCanceled: {
      title: t("notifications.auctionCanceled.title"),
      content: t("notifications.auctionCanceled.content", { name }),
      linkTo: `/auctions/${referenceId}`,
    },
    bidOutbid: {
      title: t("notifications.bidOutbid.title"),
      content: t("notifications.bidOutbid.content", { name }),
      linkTo: `/auctions/${referenceId}`,
    },
    bidRefund: {
      title: t("notifications.bidRefund.title"),
      content: t("notifications.bidRefund.content", { name }),
      linkTo: `/auctions/${referenceId}`,
    },
  };

  return (
    <li
      onClick={handleClick}
      className={clsx(
        "bg-gray-800 border border-gray-700 light:bg-neutral-50 light:border-neutral-200 rounded-md shadow-xl w-full p-6 transition-all duration-300 hover:scale-101",
        className
      )}
    >
      <NavLink
        to={notificationTextMap[notification.type].linkTo}
        className="relative"
      >
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-semibold light:text-black">
            {notificationTextMap[notification.type].title}
          </h3>
          <h3 className="text-sm sm:text-lg light:text-black">
            {notificationTextMap[notification.type].content}
          </h3>
          <div className="flex justify-between text-sm sm:text-base text-gray-400 light:text-black/50">
            <p>{t("notifications.click")}</p>
            <p>
              {new Date(created_at).toLocaleTimeString()}{" "}
              {new Date(created_at).toLocaleDateString()}
            </p>
          </div>
        </div>
        {!isRead && (
          <div className="absolute top-0 right-0 size-3 bg-accent rounded-full"></div>
        )}
      </NavLink>
    </li>
  );
};
