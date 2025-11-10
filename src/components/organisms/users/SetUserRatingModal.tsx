import { PlusIcon } from "@heroicons/react/24/outline";

import { SetUserRatingForm } from "../../molecules/user/SetUserRatingForm";
import { EditEntityModal } from "../EditEntityModal";

interface SetUserRatingModalProps {
  userId: number;
  rating: number;
}

export const SetUserRatingModal = ({
  userId,
  rating,
}: SetUserRatingModalProps) => (
  <EditEntityModal
    title={<PlusIcon className="h-3" />}
    FormComponent={SetUserRatingForm}
    formProps={{ userId, rating }}
  />
);
