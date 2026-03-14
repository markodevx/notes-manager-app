import { NOTE_COLORS } from '../../utils/noteColors';
import type { Priority } from '../../types/note';

export type NoteFormValues = {
  title: string;
  description: string;
  color: string;
  priority: Priority;
  dateFrom: string;
  dateTo: string;
};

type NoteEditorFormProps = {
  values: NoteFormValues;
  onChange: (values: NoteFormValues) => void;
  onSubmit: () => void;
  submitLabel: string;
  isSubmitting: boolean;
  showDelete?: boolean;
  onDelete?: () => void;
};

function NoteEditorForm({
  values,
  onChange,
  onSubmit,
  submitLabel,
  isSubmitting,
  showDelete = false,
  onDelete,
}: NoteEditorFormProps) {
  const updateField = <K extends keyof NoteFormValues>(key: K, value: NoteFormValues[K]) => {
    onChange({
      ...values,
      [key]: value,
    });
  };

  return (
    <div className="note-editor">
      <div className="note-editor__field">
        <label htmlFor="note-title">Title</label>
        <input
          id="note-title"
          value={values.title}
          maxLength={120}
          onChange={(event) => updateField('title', event.target.value)}
        />
      </div>

      <div className="note-editor__field">
        <label htmlFor="note-description">Description</label>
        <textarea
          id="note-description"
          value={values.description}
          maxLength={5000}
          rows={12}
          onChange={(event) => updateField('description', event.target.value)}
        />
      </div>

      <div className="note-editor__row">
        <div className="note-editor__field">
          <label htmlFor="note-color">Color</label>
          <select
            id="note-color"
            value={values.color}
            onChange={(event) => updateField('color', event.target.value)}
          >
            {NOTE_COLORS.map((color) => (
              <option key={color.value} value={color.value}>
                {color.label}
              </option>
            ))}
          </select>
        </div>

        <div className="note-editor__field">
          <label htmlFor="note-priority">Priority</label>
          <select
            id="note-priority"
            value={values.priority ?? ''}
            onChange={(event) =>
              updateField(
                'priority',
                event.target.value ? (event.target.value as Priority) : null,
              )
            }
          >
            <option value="">None</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>
      </div>

      <div className="note-editor__row">
        <div className="note-editor__field">
          <label htmlFor="note-date-from">Date from</label>
          <input
            id="note-date-from"
            type="date"
            value={values.dateFrom}
            onChange={(event) => updateField('dateFrom', event.target.value)}
          />
        </div>

        <div className="note-editor__field">
          <label htmlFor="note-date-to">Date to</label>
          <input
            id="note-date-to"
            type="date"
            value={values.dateTo}
            onChange={(event) => updateField('dateTo', event.target.value)}
          />
        </div>
      </div>

      <div className="note-editor__actions">
        {showDelete && onDelete && (
          <button type="button" className="button button--danger" onClick={onDelete}>
            Delete
          </button>
        )}

        <button type="button" className="button button--primary" disabled={isSubmitting} onClick={onSubmit}>
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </div>
  );
}

export default NoteEditorForm;