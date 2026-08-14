import { useEffect, useRef, useState } from 'react'
import useSpeechToText from '../hooks/useSpeechToText.js'

export default function NoteForm({ onAdd }) {
  const [text, setText] = useState('')
  const textareaRef = useRef(null)
  const {
    isSupported,
    isListening,
    transcript,
    error,
    start,
    stop,
    reset
  } = useSpeechToText()

  // Stream the live transcript into the textarea as the user speaks.
  useEffect(() => {
    if (transcript) setText(transcript)
  }, [transcript])

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
    reset()
    textareaRef.current?.focus()
  }

  function toggleMic() {
    if (isListening) {
      stop()
    } else {
      setText('')
      start()
    }
  }

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <textarea
        ref={textareaRef}
        className="composer__input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Jot something down, or hit the mic and just talk..."
        rows={3}
      />
      <div className="composer__row">
        {isSupported && (
          <button
            type="button"
            className={`composer__mic ${isListening ? 'composer__mic--live' : ''}`}
            onClick={toggleMic}
            aria-pressed={isListening}
            aria-label={isListening ? 'Stop recording' : 'Start voice note'}
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <rect x="7" y="2.5" width="6" height="10" rx="3" stroke="currentColor" strokeWidth="1.4" />
              <path d="M4 9.5a6 6 0 0012 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M10 15.5v2.2M7 17.7h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            {isListening ? 'Listening…' : 'Speak'}
          </button>
        )}
        <button type="submit" className="composer__add" disabled={!text.trim()}>
          Pin note
        </button>
      </div>
      {!isSupported && (
        <p className="composer__hint">
          Voice input isn't supported in this browser — try Chrome or Edge.
        </p>
      )}
      {error && <p className="composer__hint composer__hint--error">{error}</p>}
    </form>
  )
}
