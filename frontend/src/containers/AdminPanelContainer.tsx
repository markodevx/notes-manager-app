import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../components/layout/AppShell';
import AdminNoteModal from '../components/notes/AdminNoteModal';
import PaginationControls from '../components/notes/PaginationControls';
import { adminStore } from '../store/adminStore';
import type { CurrentUserResponse } from '../types/auth';
import type {
  ActivityLogResponse,
  AdminNoteRowResponse,
  AdminNoteSortBy,
  SettingResponse,
} from '../types/admin';
import type { NoteResponse } from '../types/note';
import { useDebouncedValue } from '../utils/debounce';

type AdminPanelContainerProps = {
  currentUser: CurrentUserResponse | null;
};

function AdminPanelContainer({ currentUser }: AdminPanelContainerProps) {
  const [settings, setSettings] = useState<SettingResponse[]>([]);
  const [editingSettingId, setEditingSettingId] = useState<number | null>(null);
  const [editingSettingValue, setEditingSettingValue] = useState('');

  const [notes, setNotes] = useState<AdminNoteRowResponse[]>([]);
  const [notesPage, setNotesPage] = useState(0);
  const [notesTotalPages, setNotesTotalPages] = useState(0);
  const [notesSearch, setNotesSearch] = useState('');
  const [notesSortBy, setNotesSortBy] = useState<AdminNoteSortBy>('updated');
  const debouncedNotesSearch = useDebouncedValue(notesSearch, 300);

  const [logs, setLogs] = useState<ActivityLogResponse[]>([]);
  const [logsPage, setLogsPage] = useState(0);
  const [logsTotalPages, setLogsTotalPages] = useState(0);

  const [selectedNote, setSelectedNote] = useState<NoteResponse | null>(null);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setSettings(await adminStore.loadSettings());
      } catch (error) {
        console.error('Failed to load settings', error);
      }
    };

    void loadSettings();
  }, []);

  useEffect(() => {
    const loadNotes = async () => {
      try {
        const response = await adminStore.loadNotes({
          page: notesPage,
          size: 10,
          sortBy: notesSortBy,
          search: debouncedNotesSearch,
        });

        setNotes(response.content);
        setNotesTotalPages(response.totalPages);
      } catch (error) {
        console.error('Failed to load admin notes', error);
      }
    };

    void loadNotes();
  }, [debouncedNotesSearch, notesPage, notesSortBy]);

  useEffect(() => {
    const loadLogs = async () => {
      try {
        const response = await adminStore.loadLogs({
          page: logsPage,
          size: 20,
        });

        setLogs(response.content);
        setLogsTotalPages(response.totalPages);
      } catch (error) {
        console.error('Failed to load logs', error);
      }
    };

    void loadLogs();
  }, [logsPage]);

  const startEditingSetting = (setting: SettingResponse) => {
    setEditingSettingId(setting.id);
    setEditingSettingValue(setting.settingValue);
  };

  const saveSetting = async () => {
    if (editingSettingId == null) {
      return;
    }

    try {
      const updated = await adminStore.saveSetting(editingSettingId, editingSettingValue);
      setSettings((previous) =>
        previous.map((setting) => (setting.id === updated.id ? updated : setting)),
      );
      setEditingSettingId(null);
      setEditingSettingValue('');
    } catch (error) {
      console.error('Failed to save setting', error);
    }
  };

  const openAdminNote = async (id: number) => {
    try {
      const note = await adminStore.loadNoteById(id);
      setSelectedNote(note);
    } catch (error) {
      console.error('Failed to load admin note', error);
    }
  };

  const handleAdminNoteUpdated = (updatedNote: NoteResponse) => {
    setSelectedNote(updatedNote);
    setNotes((previous) =>
      previous.map((note) =>
        note.id === updatedNote.id
          ? {
              ...note,
              title: updatedNote.title,
              color: updatedNote.color,
              priority: updatedNote.priority,
              dateFrom: updatedNote.dateFrom,
              dateTo: updatedNote.dateTo,
              updatedAt: updatedNote.updatedAt,
            }
          : note,
      ),
    );
  };

  const handleAdminNoteDeleted = (deletedId: number) => {
    setSelectedNote(null);
    setNotes((previous) => previous.filter((note) => note.id !== deletedId));
  };

  return (
    <AppShell>
      <main className="dashboard">
        <header className="dashboard__header">
          <div>
            <p className="dashboard__eyebrow">Admin workspace</p>
            <h1 className="dashboard__title">Admin Panel</h1>
            <p className="welcome__subtitle">Signed in as {currentUser?.username}</p>
          </div>

          <div className="dashboard__header-actions">
            <Link to="/dashboard" className="button button--secondary">
              Back to My Notes
            </Link>
          </div>
        </header>

        <section className="admin-section">
          <h2 className="admin-section__title">Settings</h2>
          <div className="admin-list">
            {settings.map((setting) => (
              <div key={setting.id} className="admin-row">
                <div className="admin-row__main">
                  <strong>{setting.settingKey}</strong>
                  <span>{setting.description ?? '—'}</span>
                </div>

                {editingSettingId === setting.id ? (
                  <div className="admin-row__actions">
                    <input
                      className="input"
                      value={editingSettingValue}
                      onChange={(event) => setEditingSettingValue(event.target.value)}
                    />
                    <button className="button button--primary" type="button" onClick={saveSetting}>
                      Save
                    </button>
                    <button
                      className="button button--secondary"
                      type="button"
                      onClick={() => setEditingSettingId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="admin-row__actions">
                    <span className="admin-row__value">{setting.settingValue}</span>
                    <button
                      className="button button--secondary"
                      type="button"
                      onClick={() => startEditingSetting(setting)}
                    >
                      Edit
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="admin-section">
          <div className="admin-section__header">
            <h2 className="admin-section__title">All Notes</h2>

            <div className="dashboard__toolbar">
                <input
                className="input"
                placeholder="Search notes or usernames..."
                value={notesSearch}
                onChange={(event) => {
                    setNotesSearch(event.target.value);
                    setNotesPage(0);
                }}
                />

                <select
                className="select"
                value={notesSortBy}
                onChange={(event) => {
                    setNotesSortBy(event.target.value as AdminNoteSortBy);
                    setNotesPage(0);
                }}
                >
                <option value="updated">Sort by updated</option>
                <option value="created">Sort by created</option>
                <option value="priority">Sort by priority</option>
                <option value="size">Sort by size</option>
              </select>
            </div>
          </div>

          <div className="admin-table">
            <div className="admin-table__head">
              <span>ID</span>
              <span>User</span>
              <span>Title</span>
              <span>Priority</span>
              <span>Updated</span>
              <span>Actions</span>
            </div>

            {notes.map((note) => (
              <div key={note.id} className="admin-table__row">
                <span>{note.id}</span>
                <span>{note.username}</span>
                <span>{note.title}</span>
                <span>{note.priority ?? '—'}</span>
                <span>{new Date(note.updatedAt).toLocaleString()}</span>
                <span>
                  <button
                    type="button"
                    className="button button--secondary"
                    onClick={() => void openAdminNote(note.id)}
                  >
                    Open
                  </button>
                </span>
              </div>
            ))}
          </div>

          <PaginationControls
            page={notesPage}
            totalPages={notesTotalPages}
            onPageChange={setNotesPage}
          />
        </section>

        <section className="admin-section">
          <h2 className="admin-section__title">Activity Logs</h2>

          <div className="admin-table">
            <div className="admin-table__head admin-table__head--logs">
              <span>ID</span>
              <span>User</span>
              <span>Note ID</span>
              <span>Action</span>
              <span>Details</span>
              <span>Created</span>
            </div>

            {logs.map((log) => (
              <div key={log.id} className="admin-table__row admin-table__row--logs">
                <span>{log.id}</span>
                <span>{log.username}</span>
                <span>{log.noteId ?? '—'}</span>
                <span>{log.action}</span>
                <span>{log.details ?? '—'}</span>
                <span>{new Date(log.createdAt).toLocaleString()}</span>
              </div>
            ))}
          </div>

          <PaginationControls page={logsPage} totalPages={logsTotalPages} onPageChange={setLogsPage} />
        </section>

        <AdminNoteModal
          note={selectedNote}
          onClose={() => setSelectedNote(null)}
          onUpdated={handleAdminNoteUpdated}
          onDeleted={handleAdminNoteDeleted}
        />
      </main>
    </AppShell>
  );
}

export default AdminPanelContainer;