import apiClient from './client';
import type {
  ActivityLogsPageResponse,
  AdminNoteDetailsResponse,
  AdminNotesPageResponse,
  AdminNoteSortBy,
  SettingResponse,
  UpdateSettingRequest,
} from '../types/admin';
import type { NoteUpdateRequest } from '../types/note';

export const getAdminSettings = async (): Promise<SettingResponse[]> => {
  const response = await apiClient.get<SettingResponse[]>('/admin/settings');
  return response.data;
};

export const updateAdminSetting = async (
  id: number,
  payload: UpdateSettingRequest,
): Promise<SettingResponse> => {
  const response = await apiClient.put<SettingResponse>(`/admin/settings/${id}`, payload);
  return response.data;
};

export const getAdminNotes = async (params: {
  page: number;
  size: number;
  sortBy: AdminNoteSortBy;
  search: string;
}): Promise<AdminNotesPageResponse> => {
  const response = await apiClient.get<AdminNotesPageResponse>('/admin/notes', { params });
  return response.data;
};

export const getAdminNoteById = async (id: number): Promise<AdminNoteDetailsResponse> => {
  const response = await apiClient.get<AdminNoteDetailsResponse>(`/admin/notes/${id}`);
  return response.data;
};

export const updateAdminNote = async (
  id: number,
  payload: NoteUpdateRequest,
): Promise<AdminNoteDetailsResponse> => {
  const response = await apiClient.put<AdminNoteDetailsResponse>(`/admin/notes/${id}`, payload);
  return response.data;
};

export const deleteAdminNote = async (id: number): Promise<void> => {
  await apiClient.delete(`/admin/notes/${id}`);
};

export const getAdminLogs = async (params: {
  page: number;
  size: number;
}): Promise<ActivityLogsPageResponse> => {
  const response = await apiClient.get<ActivityLogsPageResponse>('/admin/logs', { params });
  return response.data;
};