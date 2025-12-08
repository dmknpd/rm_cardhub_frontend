export interface User {
  id: number;
  login: string;
  email?: string;
  role: UserRole;
  rating: number;
  last_visit_date: Date;
  created_at: Date;
}

export type UserRole = "user" | "admin";

export const UserRoleEnum: UserRole[] = ["user", "admin"];
