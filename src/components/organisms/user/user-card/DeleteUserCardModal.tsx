import { ActionModal } from "../../ActionModal";
import type { UserCard } from "../../../../types/user/user-card/user-card.type";
import { DeleteUserCardAction } from "../../../molecules/user/user-card/DeleteUserCardForm";
import { XMarkIcon } from "@heroicons/react/24/outline";
import type { User } from "../../../../types/user/user.type";

interface DeleteUserCardModalProps {
  user: User;
  userCard: UserCard;
}

export const DeleteUserCardModal = ({
  user,
  userCard,
}: DeleteUserCardModalProps) => (
  <ActionModal
    title={
      <div className="rounded-full bg-gray-800 p-1">
        <XMarkIcon className="size-6" />
      </div>
    }
    ActionComponent={DeleteUserCardAction}
    actionProps={{ user, userCard }}
  />
);
