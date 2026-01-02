import { StarIcon as StarIconOutline } from "@heroicons/react/24/outline";
import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid";

import {
  useTrackCardMutation,
  useUnTrackCardMutation,
} from "../../../services/api/card/card.api";
import { Button } from "../../atoms/Button";
import toast from "react-hot-toast";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface TrackButtonProps {
  cardId: number;
  isTracked: boolean;
}

export const TrackButton = ({ cardId, isTracked }: TrackButtonProps) => {
  const { t } = useI18n();

  const [trackCard, { isLoading: isTracking }] = useTrackCardMutation();

  const [unTrackCard, { isLoading: isUnTracking }] = useUnTrackCardMutation();

  const isDisabled = isTracking || isUnTracking;

  const handleClick = async () => {
    if (isDisabled) return;

    try {
      if (isTracked) {
        await unTrackCard(cardId).unwrap();
        toast.success(t("cards.unTrack"));
      } else {
        await trackCard(cardId).unwrap();
        toast.success(t("cards.track"));
      }
    } catch (e) {
      console.error("Failed to toggle track", e);
    }
  };

  const Icon = isTracked ? StarIconSolid : StarIconOutline;

  return (
    <Button
      variant="ghost"
      className="p-2 rounded-full"
      onClick={handleClick}
      disabled={isDisabled}
    >
      <Icon className="size-8" />
    </Button>
  );
};
