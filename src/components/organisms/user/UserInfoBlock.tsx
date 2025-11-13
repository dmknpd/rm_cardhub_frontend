import { EditUserModal } from "./EditUserModal";
import { SetUserRatingModal } from "./SetUserRatingModal";
import { SetUserRoleModal } from "./SetUserRoleModal";

import type { User } from "../../../types/user/user.type";
import { InfoField } from "../../atoms/InfoField";
import { EditableInfoField } from "../../molecules/EditableInfoField";

interface UserInfoBlockProps {
  user: User;
  isAdmin: boolean;
  isProfilePage: boolean;
}

export const UserInfoBlock = ({
  user,
  isAdmin,
  isProfilePage,
}: UserInfoBlockProps) => (
  <div className="max-w-xl w-full mx-auto bg-gray-800 rounded-lg shadow-lg p-6">
    <div className="flex justify-between">
      <h1 className="text-2xl font-semibold mb-6 text-center">
        {isProfilePage ? "My Profile" : `${user.login} Profile`}
      </h1>
      {isProfilePage && (
        <span className="">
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
        value={new Date(user.created_at).toLocaleDateString()}
      />
    </div>
  </div>
);
