import type { NoteResponse, Priority } from './note';

export type SettingResponse = {
  id: number;
  settingKey: string;
  settingValue: string;
  description: string | null;
};

export type UpdateSettingRequest = {
  settingValue: string;
};

export type AdminNoteRowResponse = {
  id: number;
  userId: number;
  username: string;
  title: string;
  color: string;
  priority: Priority;
  dateFrom: string | null;
  dateTo: string | null;
  createdAt: string;
  updatedAt: string;
};

export type AdminNotesPageResponse = {
  content: AdminNoteRowResponse[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
};

export type ActivityLogResponse = {
  id: number;
  userId: number;
  username: string;
  noteId: number | null;
  action: string;
  details: string | null;
  createdAt: string;
};

export type ActivityLogsPageResponse = {
  content: ActivityLogResponse[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
};

export type AdminNoteSortBy = 'updated' | 'created' | 'priority' | 'size';

export type AdminNoteDetailsResponse = NoteResponse;