import {
  getCurrentUser,
  getPublicConfig,
  loginUser,
  logoutUser,
  registerUser,
} from '../api/auth';
import type {
  CurrentUserResponse,
  LoginRequest,
  PublicAppConfigResponse,
  RegisterRequest,
} from '../types/auth';

export const authStore = {
  async loadPublicConfig(): Promise<PublicAppConfigResponse> {
    return getPublicConfig();
  },

  async loadCurrentUser(): Promise<CurrentUserResponse | null> {
    try {
      return await getCurrentUser();
    } catch {
      return null;
    }
  },

  async login(payload: LoginRequest): Promise<CurrentUserResponse> {
    await loginUser(payload);
    return getCurrentUser();
  },

  async register(payload: RegisterRequest): Promise<CurrentUserResponse> {
    await registerUser(payload);
    return getCurrentUser();
  },

  async logout(): Promise<void> {
    await logoutUser();
  },
};