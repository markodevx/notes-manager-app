import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import NoteEditorForm, { type NoteFormValues } from './NoteEditorForm';
import { notesStore } from '../../store/notesStore';
import type { NoteResponse, NoteUpdateRequest } from '../../types/note';

type NoteModalProps = {
  note: NoteResponse | null;
  onClose: () => void;
  onUpdated: (note: NoteResponse) => void;
  onDeleted: (id: number) => void;
};

function NoteModal({ note, onClose, onUpdated, onDeleted }: NoteModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [values, setValues] = useState<NoteFormValues>({
    title: '',
    description: '',
    color: 'default',
    priority: null,
    dateFrom: '',
    dateTo: '',
  });

  useEffect(() => {
    if (!note) {
      return;
    }

    setValues({
      title: note.title,
      description: note.description,
      color: note.color,
      priority: note.priority,
      dateFrom: note.dateFrom ?? '',
      dateTo: note.dateTo ?? '',
    });
    setIsEditing(false);
    setErrorMessage('');
  }, [note]);

  if (!note) {
    return null;
  }

  const handleSave = async () => {
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const payload: NoteUpdateRequest = {
        title: values.title,
        description: values.description,
        color: values.color,
        priority: values.priority,
        dateFrom: values.dateFrom || null,
        dateTo: values.dateTo || null,
      };

      const updated = await notesStore.update(note.id, payload);
      onUpdated(updated);
      setIsEditing(false);
    } catch (error) {
      console.error(error);
      setErrorMessage('Failed to save note.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm('Are you sure you want to delete this note?');
    if (!confirmed) {
      return;
    }

    setIsSubmitting(true);

    try {
      await notesStore.remove(note.id);
      onDeleted(note.id);
      onClose();
    } catch (error) {
      console.error(error);
      setErrorMessage('Failed to delete note.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal modal--large">
        <div className="modal__header">
          <h2>{isEditing ? 'Edit note' : note.title}</h2>
          <div className="modal__header-actions">
            {!isEditing && (
              <button type="button" className="button button--secondary" onClick={() => setIsEditing(true)}>
                Edit
              </button>
            )}
            <button type="button" className="icon-button" onClick={onClose}>
              ×
            </button>
          </div>
        </div>

        {errorMessage && <p className="form-error">{errorMessage}</p>}

        {isEditing ? (
          <NoteEditorForm
            values={values}
            onChange={setValues}
            onSubmit={handleSave}
            submitLabel="Save changes"
            isSubmitting={isSubmitting}
            showDelete
            onDelete={handleDelete}
          />
        ) : (
          <div className="note-view">
            <div className="note-view__meta">
              {note.priority && <span>{note.priority}</span>}
              {(note.dateFrom || note.dateTo) && (
                <span>
                  {note.dateFrom} {note.dateTo ? `— ${note.dateTo}` : ''}
                </span>
              )}
            </div>

            <div className="note-view__markdown">
              <ReactMarkdown>{note.description}</ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default NoteModal;