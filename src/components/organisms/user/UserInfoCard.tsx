import { EditUserModal } from "../../organisms/user/EditUserModal";
import { SetUserRatingModal } from "../../organisms/user/SetUserRatingModal";
import { SetUserRoleModal } from "../../organisms/user/SetUserRoleModal";

import type { User } from "../../../types/user/user.type";
import { InfoField } from "../../atoms/InfoField";
import { EditableInfoField } from "../../molecules/EditableInfoField";

interface UserInfoCardProps {
  user: User;
  isAdmin: boolean;
  isProfilePage: boolean;
}

export const UserInfoCard = ({
  user,
  isAdmin,
  isProfilePage,
}: UserInfoCardProps) => (
  <div className="max-w-xl w-full mx-auto bg-gray-800 rounded-lg shadow-lg p-6">
    <div className="relative">
      <h1 className="text-2xl font-semibold mb-6 text-center">
        {user.login} Profile
      </h1>
      {isProfilePage && (
        <span className="absolute right-0 top-0">
          <EditUserModal user={user} />
        </span>
      )}
    </div>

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
        value={new Date(user.created_at).toLocaleDateString("ru-RU")}
      />
    </div>
  </div>
);
