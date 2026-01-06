import { EditUserModal } from "./EditUserModal";
import { SetUserRatingModal } from "./SetUserRatingModal";
import { SetUserRoleModal } from "./SetUserRoleModal";

import type { User } from "../../../types/user/user.type";
import { InfoField } from "../../atoms/InfoField";
import { EditableInfoField } from "../../molecules/EditableInfoField";
import { InfoContainer } from "../../molecules/InfoContainer";
import { OpenChatModal } from "../chat/OpenChatModal";
import { EditPasswordModal } from "./EditPasswordModal";
import { useI18n } from "../../../hooks/i18n/useI18n";
import { LogoutAllModal } from "../auth/LogoutAllModal";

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
  const { t } = useI18n();

  const title = isProfilePage
    ? t("users.myProfile")
    : t("users.userProfile", { name: user.login });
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
      <div className="flex flex-col gap-4">
        <InfoField label={t("common.name")} value={user.login} />

        {(isAdmin || isProfilePage) && (
          <InfoField label={t("users.form.email")} value={user.email} />
        )}

        <EditableInfoField
          label={t("users.form.rating")}
          value={user.rating}
          ActionComponent={
            isAdmin && (
              <SetUserRatingModal userId={user.id} rating={user.rating} />
            )
          }
        />

        <EditableInfoField
          label={t("users.form.role")}
          value={user.role}
          ActionComponent={
            isAdmin && <SetUserRoleModal userId={user.id} role={user.role} />
          }
        />

        <InfoField
          label={t("users.lastVisit")}
          value={`${new Date(
            user.last_visit_date
          ).toLocaleTimeString()}, ${new Date(
            user.last_visit_date
          ).toLocaleDateString()}`}
        />

        <InfoField
          label={t("common.createdAt")}
          value={new Date(user.created_at).toLocaleDateString()}
        />

        {isProfilePage && <LogoutAllModal />}
      </div>
    </InfoContainer>
  );
};
