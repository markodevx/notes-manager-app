export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | null;

export type NoteResponse = {
  id: number;
  title: string;
  description: string;
  color: string;
  priority: Priority;
  dateFrom: string | null;
  dateTo: string | null;
  createdAt: string;
  updatedAt: string;
};

export type NoteCreateRequest = {
  title: string;
  description: string;
  color: string;
  priority: Priority;
  dateFrom: string | null;
  dateTo: string | null;
};

export type NoteUpdateRequest = {
  title: string;
  description: string;
  color: string;
  priority: Priority;
  dateFrom: string | null;
  dateTo: string | null;
};

export type NotesPageResponse = {
  content: NoteResponse[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
};

export type NotesSortBy = 'updated' | 'created' | 'priority' | 'date' | 'size';