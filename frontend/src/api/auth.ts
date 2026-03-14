import apiClient from './client';
import type {
  AuthResponse,
  CurrentUserResponse,
  LoginRequest,
  PublicAppConfigResponse,
  RegisterRequest,
} from '../types/auth';

export const getPublicConfig = async (): Promise<PublicAppConfigResponse> => {
  const response = await apiClient.get<PublicAppConfigResponse>('/public/config');
  return response.data;
};

export const registerUser = async (payload: RegisterRequest): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>('/auth/register', payload);
  return response.data;
};

export const loginUser = async (payload: LoginRequest): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>('/auth/login', payload);
  return response.data;
};

export const logoutUser = async (): Promise<void> => {
  await apiClient.post('/auth/logout');
};

export const getCurrentUser = async (): Promise<CurrentUserResponse> => {
  const response = await apiClient.get<CurrentUserResponse>('/auth/me');
  return response.data;
};