import NoteCard from './NoteCard.jsx'

export default function NoteBoard({ notes, onDelete }) {
  if (notes.length === 0) {
    return (
      <div className="empty-board">
        <p>The board's empty. Pin your first note above.</p>
      </div>
    )
  }

  return (
    <div className="board">
      {notes.map((note) => (
        <NoteCard note={note} onDelete={onDelete} key={note.id} />
      ))}
    </div>
  )
}
