import type { NotesSortBy } from '../types/note';

const NOTES_SORT_KEY = 'notes_sort_by';
const NOTES_PAGE_SIZE_KEY = 'notes_page_size';

export const uiStore = {
  getNotesSort(): NotesSortBy {
    const value = localStorage.getItem(NOTES_SORT_KEY);
    if (
      value === 'updated' ||
      value === 'created' ||
      value === 'priority' ||
      value === 'date' ||
      value === 'size'
    ) {
      return value;
    }
    return 'updated';
  },

  setNotesSort(value: NotesSortBy): void {
    localStorage.setItem(NOTES_SORT_KEY, value);
  },

  getNotesPageSize(): number {
    const value = Number(localStorage.getItem(NOTES_PAGE_SIZE_KEY));
    if ([9, 18, 36, 100].includes(value)) {
      return value;
    }
    return 9;
  },

  setNotesPageSize(value: number): void {
    localStorage.setItem(NOTES_PAGE_SIZE_KEY, String(value));
  },
};