export default function NoteCard({ note, onDelete }) {
  const createdLabel = new Date(note.createdAt).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric'
  })

  return (
    <article className={`note note--${note.color} note--enter`}>
      <span className="note__pin" aria-hidden="true" />
      <p className="note__text">{note.text}</p>
      <div className="note__footer">
        <span className="note__date">{createdLabel}</span>
        <button
          type="button"
          className="note__delete"
          onClick={() => onDelete(note.id)}
          aria-label="Delete note"
        >
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 4.5h10M6.5 4.5V3a1 1 0 011-1h1a1 1 0 011 1v1.5M4.5 4.5l.6 8.2a1 1 0 001 .9h3.8a1 1 0 001-.9l.6-8.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </article>
  )
}
