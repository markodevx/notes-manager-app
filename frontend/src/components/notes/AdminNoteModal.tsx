import { useEffect, useState } from 'react';
import NoteEditorForm, { type NoteFormValues } from './NoteEditorForm';
import { adminStore } from '../../store/adminStore';
import type { NoteResponse, NoteUpdateRequest } from '../../types/note';

type AdminNoteModalProps = {
  note: NoteResponse | null;
  onClose: () => void;
  onUpdated: (note: NoteResponse) => void;
  onDeleted: (id: number) => void;
};

function AdminNoteModal({ note, onClose, onUpdated, onDeleted }: AdminNoteModalProps) {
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

        const updated = await adminStore.saveNote(note.id, payload);
        onUpdated(updated);
        onClose();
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
      await adminStore.removeNote(note.id);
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
          <h2>Admin Edit Note</h2>
          <button type="button" className="icon-button" onClick={onClose}>
            ×
          </button>
        </div>

        {errorMessage && <p className="form-error">{errorMessage}</p>}

        <NoteEditorForm
          values={values}
          onChange={setValues}
          onSubmit={handleSave}
          submitLabel="Save changes"
          isSubmitting={isSubmitting}
          showDelete
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default AdminNoteModal;