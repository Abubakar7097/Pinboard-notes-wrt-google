import NoteForm from './components/NoteForm.jsx'
import NoteBoard from './components/NoteBoard.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'

const COLORS = ['yellow', 'pink', 'mint', 'sky', 'peach']

function makeId() {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `note-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export default function App() {
  const [notes, setNotes] = useLocalStorage('pinboard:notes', [])

  function addNote(text) {
    const nextColor = COLORS[notes.length % COLORS.length]
    const newNote = {
      id: makeId(),
      text,
      color: nextColor,
      createdAt: Date.now()
    }
    setNotes((prev) => [newNote, ...prev])
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((note) => note.id !== id))
  }

  return (
    <div className="cork">
      <header className="cork__header">
        <p className="cork__eyebrow">Pinboard</p>
        <h1 className="cork__title">Say it, pin it, forget it</h1>
        <p className="cork__subtitle">
          Notes live in this browser's storage — close the tab, come back
          tomorrow, they're still here.
        </p>
        <NoteForm onAdd={addNote} />
      </header>

      <main className="cork__main">
        <NoteBoard notes={notes} onDelete={deleteNote} />
      </main>
    </div>
  )
}
