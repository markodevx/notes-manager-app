import { useState } from 'react';
import NoteEditorForm, { type NoteFormValues } from './NoteEditorForm';
import type { NoteCreateRequest, NoteResponse } from '../../types/note';
import { notesStore } from '../../store/notesStore';

type CreateNoteModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (note: NoteResponse) => void;
};

const initialValues: NoteFormValues = {
  title: '',
  description: '',
  color: 'default',
  priority: null,
  dateFrom: '',
  dateTo: '',
};

function CreateNoteModal({ isOpen, onClose, onCreated }: CreateNoteModalProps) {
  const [values, setValues] = useState<NoteFormValues>(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) {
    return null;
  }

  const handleCreate = async () => {
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const payload: NoteCreateRequest = {
        title: values.title,
        description: values.description,
        color: values.color,
        priority: values.priority,
        dateFrom: values.dateFrom || null,
        dateTo: values.dateTo || null,
      };

      const createdNote = await notesStore.create(payload);
      onCreated(createdNote);
      setValues(initialValues);
      onClose();
    } catch (error) {
      console.error(error);
      setErrorMessage('Failed to create note.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal__header">
          <h2>Create note</h2>
          <button type="button" className="icon-button" onClick={onClose}>
            ×
          </button>
        </div>

        {errorMessage && <p className="form-error">{errorMessage}</p>}

        <NoteEditorForm
          values={values}
          onChange={setValues}
          onSubmit={handleCreate}
          submitLabel="Create note"
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  );
}

export default CreateNoteModal;