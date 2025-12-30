import { NavLink } from "react-router-dom";
import { useI18n } from "../../../hooks/i18n/useI18n";
import type {
  Notification,
  NotificationType,
} from "../../../types/notifications/notification.type";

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
    <NavLink to={notificationTextMap[notification.type].linkTo}>
      <div>{notificationTextMap[notification.type].title}</div>
    </NavLink>
  );
};
