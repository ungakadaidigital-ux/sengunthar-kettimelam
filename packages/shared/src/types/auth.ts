export interface AuthUser {
  id: string;
  phone: string | null;
  role: 'MEMBER' | 'ADMIN';
}

export interface AuthResponse {
  user: AuthUser;
  tokens: {
    accessToken: string;
    refreshToken: string;
  };
}
