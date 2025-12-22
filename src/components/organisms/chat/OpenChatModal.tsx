import { EnvelopeIcon } from "@heroicons/react/24/outline";
import { CreateChatAction } from "../../molecules/chat/CreateChatAction";
import { ActionModal } from "../ActionModal";
import type { User } from "../../../types/user/user.type";

interface OpenChatModalProps {
  user: User;
}

export const OpenChatModal = ({ user }: OpenChatModalProps) => {
  return (
    <ActionModal
      title={<EnvelopeIcon className="w-6 h-6" />}
      ActionComponent={CreateChatAction}
      actionProps={{ user }}
    />
  );
};
