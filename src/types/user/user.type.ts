export interface User {
  id: number;
  login: string;
  email?: string;
  rating: number;
  last_visit_date: Date;
  created_at: Date;
}
