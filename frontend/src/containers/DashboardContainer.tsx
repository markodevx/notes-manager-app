import { useEffect, useState } from 'react';
import AppShell from '../components/layout/AppShell';
import CreateNoteModal from '../components/notes/CreateNoteModal';
import NoteCard from '../components/notes/NoteCard';
import NoteModal from '../components/notes/NoteModal';
import PaginationControls from '../components/notes/PaginationControls';
import { authStore } from '../store/authStore';
import { notesStore } from '../store/notesStore';
import { uiStore } from '../store/uiStore';
import type { CurrentUserResponse } from '../types/auth';
import type { NoteResponse, NotesSortBy } from '../types/note';
import { useDebouncedValue } from '../utils/debounce';
import { Link } from 'react-router-dom';

type DashboardContainerProps = {
  currentUser: CurrentUserResponse | null;
  onLogout: (user: CurrentUserResponse | null) => void;
};

function DashboardContainer({ currentUser, onLogout }: DashboardContainerProps) {
  const [notes, setNotes] = useState<NoteResponse[]>([]);
  const [selectedNote, setSelectedNote] = useState<NoteResponse | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<NotesSortBy>(uiStore.getNotesSort());
  const [pageSize, setPageSize] = useState<number>(uiStore.getNotesPageSize());
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const debouncedSearch = useDebouncedValue(search, 300);

  useEffect(() => {
    const loadNotes = async () => {
      setIsLoading(true);

      try {
        const response = await notesStore.loadNotes({
          page,
          size: pageSize,
          sortBy,
          search: debouncedSearch,
        });

        setNotes(response.content);
        setTotalPages(response.totalPages);
      } catch (error) {
        console.error('Failed to load notes', error);
      } finally {
        setIsLoading(false);
      }
    };

    void loadNotes();
  }, [debouncedSearch, page, pageSize, sortBy]);

  const handleLogout = async () => {
    try {
      await authStore.logout();
      onLogout(null);
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

    const handleSortChange = (value: NotesSortBy) => {
    setSortBy(value);
    setPage(0);
    uiStore.setNotesSort(value);
    };

    const handlePageSizeChange = (value: number) => {
    setPageSize(value);
    setPage(0);
    uiStore.setNotesPageSize(value);
    };

    const handleCreated = () => {
    setPage(0);
    void refreshNotes();
    };

  const handleUpdated = (updatedNote: NoteResponse) => {
    setNotes((previous) => previous.map((note) => (note.id === updatedNote.id ? updatedNote : note)));
    setSelectedNote(updatedNote);
    void refreshNotes();
  };

  const handleDeleted = (deletedId: number) => {
    setNotes((previous) => previous.filter((note) => note.id !== deletedId));
    setSelectedNote(null);
    void refreshNotes();
  };

  const refreshNotes = async () => {
    try {
      const response = await notesStore.loadNotes({
        page,
        size: pageSize,
        sortBy,
        search: debouncedSearch,
      });

      setNotes(response.content);
      setTotalPages(response.totalPages);
    } catch (error) {
      console.error('Failed to refresh notes', error);
    }
  };

  return (
    <AppShell>
      <main className="dashboard">
        <header className="dashboard__header">
          <div>
            <p className="dashboard__eyebrow">Your workspace</p>
            <h1 className="dashboard__title">
              {currentUser ? `${currentUser.username}'s Notes` : 'Dashboard'}
            </h1>
          </div>

            <div className="dashboard__header-actions">
            {currentUser?.role === 'ADMIN' && (
                <Link to="/admin" className="button button--secondary">
                Admin Panel
                </Link>
            )}

            <button type="button" className="button button--primary" onClick={() => setIsCreateOpen(true)}>
                Create note
            </button>
            <button type="button" className="button button--secondary" onClick={handleLogout}>
                Logout
            </button>
            </div>
            </header>

        <section className="dashboard__toolbar">
          <input
            className="input"
            placeholder="Search notes..."
            value={search}
            onChange={(event) => {
            setSearch(event.target.value);
            setPage(0);
            }}
          />

          <select
            className="select"
            value={sortBy}
            onChange={(event) => handleSortChange(event.target.value as NotesSortBy)}
          >
            <option value="updated">Sort by updated</option>
            <option value="created">Sort by created</option>
            <option value="priority">Sort by priority</option>
            <option value="date">Sort by date</option>
            <option value="size">Sort by size</option>
          </select>

          <select
            className="select"
            value={pageSize}
            onChange={(event) => handlePageSizeChange(Number(event.target.value))}
          >
            <option value={9}>9 per page</option>
            <option value={18}>18 per page</option>
            <option value={36}>36 per page</option>
            <option value={100}>Show all</option>
          </select>
        </section>

        {isLoading ? (
          <p className="dashboard__empty">Loading notes...</p>
        ) : notes.length === 0 ? (
          <p className="dashboard__empty">No notes yet. Create your first one.</p>
        ) : (
          <>
            <section className="notes-grid">
              {notes.map((note) => (
                <NoteCard key={note.id} note={note} onOpen={setSelectedNote} />
              ))}
            </section>

            <PaginationControls page={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}

        <CreateNoteModal
          isOpen={isCreateOpen}
          onClose={() => setIsCreateOpen(false)}
          onCreated={handleCreated}
        />

        <NoteModal
          note={selectedNote}
          onClose={() => setSelectedNote(null)}
          onUpdated={handleUpdated}
          onDeleted={handleDeleted}
        />
      </main>
    </AppShell>
  );
}

export default DashboardContainer;