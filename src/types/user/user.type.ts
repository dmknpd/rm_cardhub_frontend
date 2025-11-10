export interface User {
  id: number;
  login: string;
  email?: string;
  role?: "admin" | "user";
  rating: number;
  last_visit_date: Date;
  created_at: Date;
}
