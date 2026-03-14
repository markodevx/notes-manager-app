import { motion } from 'framer-motion';
import type { NoteResponse } from '../../types/note';

type NoteCardProps = {
  note: NoteResponse;
  onOpen: (note: NoteResponse) => void;
};

function NoteCard({ note, onOpen }: NoteCardProps) {
  const preview =
    note.description.length > 140 ? `${note.description.slice(0, 140)}...` : note.description;

  return (
    <motion.button
      type="button"
      className={`note-card note-card--${note.color}`}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.18 }}
      onClick={() => onOpen(note)}
    >
      <div className="note-card__top">
        <h3 className="note-card__title">{note.title}</h3>
        {note.priority && <span className="note-card__priority">{note.priority}</span>}
      </div>

      <p className="note-card__description">{preview}</p>

      {(note.dateFrom || note.dateTo) && (
        <div className="note-card__dates">
          {note.dateFrom} {note.dateTo ? `— ${note.dateTo}` : ''}
        </div>
      )}
    </motion.button>
  );
}

export default NoteCard;