import {
  deleteAdminNote,
  getAdminLogs,
  getAdminNoteById,
  getAdminNotes,
  getAdminSettings,
  updateAdminNote,
  updateAdminSetting,
} from '../api/admin';
import type {
  ActivityLogsPageResponse,
  AdminNoteDetailsResponse,
  AdminNotesPageResponse,
  AdminNoteSortBy,
  SettingResponse,
} from '../types/admin';
import type { NoteUpdateRequest } from '../types/note';

export const adminStore = {
  async loadSettings(): Promise<SettingResponse[]> {
    return getAdminSettings();
  },

  async saveSetting(id: number, settingValue: string): Promise<SettingResponse> {
    return updateAdminSetting(id, { settingValue });
  },

  async loadNotes(params: {
    page: number;
    size: number;
    sortBy: AdminNoteSortBy;
    search: string;
  }): Promise<AdminNotesPageResponse> {
    return getAdminNotes(params);
  },

  async loadNoteById(id: number): Promise<AdminNoteDetailsResponse> {
    return getAdminNoteById(id);
  },

  async saveNote(id: number, payload: NoteUpdateRequest): Promise<AdminNoteDetailsResponse> {
    return updateAdminNote(id, payload);
  },

  async removeNote(id: number): Promise<void> {
    await deleteAdminNote(id);
  },

  async loadLogs(params: { page: number; size: number }): Promise<ActivityLogsPageResponse> {
    return getAdminLogs(params);
  },
};