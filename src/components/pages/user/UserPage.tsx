import { Navigate, useLocation, useParams } from "react-router-dom";
import { Layout } from "../../templates/Layout";
import { useAuth } from "../../../hooks/auth/useAuth";
import { useGetUserQuery } from "../../../services/api/user/user.api";
import { EditUserModal } from "../../organisms/users/EditUserModal";
import { SetUserRatingModal } from "../../organisms/users/SetUserRatingModal";
import { SetUserRoleModal } from "../../organisms/users/SetUserRoleModal";

export const UserPage = () => {
  const { id } = useParams();
  const { userId, role } = useAuth();
  const { pathname } = useLocation();

  const isAdmin = role === "admin";
  const isProfilePage = pathname === "/profile";
  const numId = Number(id);

  const targetId = isProfilePage ? userId : numId;
  const isValidTargetId = targetId && !isNaN(targetId);

  const { data, isError } = useGetUserQuery(targetId!, {
    skip: !isValidTargetId,
  });

  if (numId === userId) {
    return <Navigate to="/profile" replace />;
  }

  if (isError || !data?.data)
    return (
      <Layout center>
        <h1 className="text-2xl font-semibold text-center">User not found</h1>
      </Layout>
    );

  const user = data.data;

  return (
    <Layout>
      <div className="max-w-xl w-full mx-auto bg-gray-800 rounded-lg shadow-lg p-6">
        <div className="relative">
          <h1 className="text-2xl font-semibold mb-6 text-center">
            {user.login} Profile{" "}
          </h1>
          {isProfilePage && (
            <span className="absolute right-0 top-0">
              <EditUserModal user={user} />
            </span>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-400">Username:</span>
            <span className="font-medium">{user.login}</span>
          </div>

          {(isAdmin || isProfilePage) && (
            <div className="flex justify-between items-center border-b border-gray-700 pb-2">
              <span className="text-gray-400">Email:</span>
              <span className="font-medium">{user.email}</span>
            </div>
          )}

          <div className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-400">Rating:</span>
            <span className="flex items-center gap-1">
              {isAdmin && (
                <SetUserRatingModal userId={user.id} rating={user.rating} />
              )}
              <span className="font-medium">{user.rating}</span>
            </span>
          </div>

          <div className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-400">Role:</span>
            <span className="flex items-center gap-1">
              {isAdmin && (
                <SetUserRoleModal userId={user.id} role={user.role} />
              )}
              <span className="font-medium">{user.role}</span>
            </span>
          </div>

          <div className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-400">Last Visit:</span>
            <span className="font-medium">
              {new Date(user.last_visit_date).toLocaleTimeString()}
              {", "}
              {new Date(user.last_visit_date).toLocaleDateString()}
            </span>
          </div>

          <div className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-400">Created At:</span>
            <span className="font-medium">
              {new Date(user.created_at).toLocaleDateString("ru-RU")}
            </span>
          </div>
        </div>
      </div>
    </Layout>
  );
};
