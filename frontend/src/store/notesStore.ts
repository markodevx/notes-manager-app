import { createNote, deleteNote, getNoteById, getNotes, updateNote } from '../api/notes';
import type {
  NoteCreateRequest,
  NoteResponse,
  NotesPageResponse,
  NotesSortBy,
  NoteUpdateRequest,
} from '../types/note';

type LoadNotesParams = {
  page: number;
  size: number;
  sortBy: NotesSortBy;
  search: string;
};

export const notesStore = {
  async loadNotes(params: LoadNotesParams): Promise<NotesPageResponse> {
    return getNotes(params);
  },

  async loadNoteById(id: number): Promise<NoteResponse> {
    return getNoteById(id);
  },

  async create(payload: NoteCreateRequest): Promise<NoteResponse> {
    return createNote(payload);
  },

  async update(id: number, payload: NoteUpdateRequest): Promise<NoteResponse> {
    return updateNote(id, payload);
  },

  async remove(id: number): Promise<void> {
    await deleteNote(id);
  },
};