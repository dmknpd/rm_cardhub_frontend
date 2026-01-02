import { NavLink } from "react-router-dom";
import { useI18n } from "../../../hooks/i18n/useI18n";
import type {
  Notification,
  NotificationType,
} from "../../../types/notifications/notification.type";
import clsx from "clsx";

export interface NotificationListItemProps {
  notification: Notification;
  className?: string;
}

type NotificationMapItem = {
  title: string;
  linkTo: string;
};

export const NotificationListItem = ({
  notification,
  className,
}: NotificationListItemProps) => {
  const { t } = useI18n();

  const linkId = Object.values(notification.payload)[0];

  const notificationTextMap: Record<NotificationType, NotificationMapItem> = {
    cardAcquired: {
      title: t("notifications.newCard"),
      linkTo: `/cards/${linkId}`,
    },
    cardRemoved: {
      title: t("notifications.cardRemoved"),
      linkTo: `/cards/${linkId}`,
    },
    cardSetCompleted: {
      title: t("notifications.cardSetCompleted"),
      linkTo: `/card-sets/${linkId}`,
    },
    cardSetBroken: {
      title: t("notifications.cardSetBroken"),
      linkTo: `/card-sets/${linkId}`,
    },
    auctionEnded: {
      title: t("notifications.auctionEnded.title"),
      linkTo: `/auctions/${linkId}`,
    },
    auctionStarted: {
      title: t("notifications.auctionStarted.title"),
      linkTo: `/auctions/${linkId}`,
    },
    auctionCanceled: {
      title: t("notifications.auctionCanceled.title"),
      linkTo: `/auctions/${linkId}`,
    },
    bidOutbid: {
      title: t("notifications.bidOutbid.title"),
      linkTo: `/auctions/${linkId}`,
    },
    bidRefund: {
      title: t("notifications.bidRefund.title"),
      linkTo: `/auctions/${linkId}`,
    },
  };

  return (
    <li
      className={clsx(
        "bg-gray-800 border border-gray-700 light:bg-neutral-50 light:border-neutral-200 rounded-md shadow-xl w-full p-6 transition-all duration-300 hover:scale-101",
        className
      )}
    >
      <NavLink to={notificationTextMap[notification.type].linkTo}>
        <div className="space-y-1">
          <h3 className="text-2xl font-semibold light:text-black">
            {notificationTextMap[notification.type].title}
          </h3>
          <p className="text-gray-400 light:text-black/50">
            {t("notifications.click")}
          </p>
        </div>
      </NavLink>
    </li>
  );
};
