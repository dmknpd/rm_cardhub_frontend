import { EditUserModal } from "./EditUserModal";
import { SetUserRatingModal } from "./SetUserRatingModal";
import { SetUserRoleModal } from "./SetUserRoleModal";

import type { User } from "../../../types/user/user.type";
import { InfoField } from "../../atoms/InfoField";
import { EditableInfoField } from "../../molecules/EditableInfoField";
import { InfoContainer } from "../../molecules/InfoContainer";
import { OpenChatModal } from "../chat/OpenChatModal";
import { EditPasswordModal } from "./EditPasswordModal";

interface UserInfoBlockProps {
  user: User;
  isAdmin: boolean;
  isProfilePage: boolean;
}

export const UserInfoBlock = ({
  user,
  isAdmin,
  isProfilePage,
}: UserInfoBlockProps) => {
  const title = isProfilePage ? "My Profile" : `${user.login} Profile`;
  const actions = isProfilePage ? (
    <div className="flex gap-1" key={user.id}>
      <EditUserModal user={user} />
      <EditPasswordModal userId={user.id} />
    </div>
  ) : (
    <div>
      <OpenChatModal key={user.id} user={user} />
    </div>
  );

  return (
    <InfoContainer title={title} actions={actions} className="mx-auto">
      <div className="space-y-4">
        <InfoField label="Username" value={user.login} />

        {(isAdmin || isProfilePage) && (
          <InfoField label="Email" value={user.email} />
        )}

        <EditableInfoField
          label="Rating"
          value={user.rating}
          ActionComponent={
            isAdmin && (
              <SetUserRatingModal userId={user.id} rating={user.rating} />
            )
          }
        />

        <EditableInfoField
          label="Role"
          value={user.role}
          ActionComponent={
            isAdmin && <SetUserRoleModal userId={user.id} role={user.role} />
          }
        />

        <InfoField
          label="Last Visit"
          value={`${new Date(
            user.last_visit_date
          ).toLocaleTimeString()}, ${new Date(
            user.last_visit_date
          ).toLocaleDateString()}`}
        />

        <InfoField
          label="Created At"
          value={new Date(user.created_at).toLocaleDateString()}
        />
      </div>
    </InfoContainer>
  );
};
