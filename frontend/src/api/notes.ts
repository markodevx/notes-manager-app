import apiClient from './client';
import type {
  NoteCreateRequest,
  NoteResponse,
  NotesPageResponse,
  NotesSortBy,
  NoteUpdateRequest,
} from '../types/note';

type GetNotesParams = {
  page?: number;
  size?: number;
  sortBy?: NotesSortBy;
  search?: string;
};

export const getNotes = async (params: GetNotesParams): Promise<NotesPageResponse> => {
  const response = await apiClient.get<NotesPageResponse>('/notes', { params });
  return response.data;
};

export const getNoteById = async (id: number): Promise<NoteResponse> => {
  const response = await apiClient.get<NoteResponse>(`/notes/${id}`);
  return response.data;
};

export const createNote = async (payload: NoteCreateRequest): Promise<NoteResponse> => {
  const response = await apiClient.post<NoteResponse>('/notes', payload);
  return response.data;
};

export const updateNote = async (
  id: number,
  payload: NoteUpdateRequest,
): Promise<NoteResponse> => {
  const response = await apiClient.put<NoteResponse>(`/notes/${id}`, payload);
  return response.data;
};

export const deleteNote = async (id: number): Promise<void> => {
  await apiClient.delete(`/notes/${id}`);
};