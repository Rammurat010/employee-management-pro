export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'employee';
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}
