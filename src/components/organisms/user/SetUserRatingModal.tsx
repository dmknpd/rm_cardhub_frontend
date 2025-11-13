import { PlusIcon } from "@heroicons/react/24/outline";

import { SetUserRatingForm } from "../../molecules/user/SetUserRatingForm";
import { ActionModal } from "../ActionModal";

interface SetUserRatingModalProps {
  userId: number;
  rating: number;
}

export const SetUserRatingModal = ({
  userId,
  rating,
}: SetUserRatingModalProps) => (
  <ActionModal
    title={<PlusIcon className="h-4" />}
    ActionComponent={SetUserRatingForm}
    actionProps={{ userId, rating }}
  />
);
