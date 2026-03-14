export type AuthResponse = {
  userId: number;
  username: string;
  message: string;
};

export type UserRole = 'USER' | 'ADMIN';

export type CurrentUserResponse = {
  userId: number;
  username: string;
  role: UserRole;
};

export type LoginRequest = {
  username: string;
  password: string;
};

export type RegisterRequest = {
  username: string;
  password: string;
};

export type PublicAppConfigResponse = {
  appName: string;
  welcomeHeading: string;
  welcomeSubheading: string;
  registrationEnabled: boolean;
  defaultNotesPageSize: number;
};