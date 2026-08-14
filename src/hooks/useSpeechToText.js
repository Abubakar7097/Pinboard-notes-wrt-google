import { useEffect, useRef, useState } from 'react'

/**
 * Wraps the browser's SpeechRecognition API (Web Speech API).
 * Returns live transcript text plus start/stop controls.
 * Chrome/Edge only ship this prefixed as webkitSpeechRecognition;
 * Firefox and Safari currently have no support, so we report that too.
 */
export default function useSpeechToText() {
  const [isSupported, setIsSupported] = useState(true)
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [error, setError] = useState('')
  const recognitionRef = useRef(null)

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setIsSupported(false)
      return
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = 'en-US'

    recognition.onresult = (event) => {
      let finalChunk = ''
      let interimChunk = ''

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const chunk = event.results[i][0].transcript
        if (event.results[i].isFinal) {
          finalChunk += chunk
        } else {
          interimChunk += chunk
        }
      }

      if (finalChunk) {
        setTranscript((prev) => `${prev}${prev ? ' ' : ''}${finalChunk.trim()}`)
      }
      // Interim results aren't stored, only shown live via isListening state
      // in the consuming component if desired.
    }

    recognition.onerror = (event) => {
      setError(
        event.error === 'not-allowed'
          ? 'Microphone access was blocked. Allow it in your browser settings.'
          : `Speech recognition error: ${event.error}`
      )
      setIsListening(false)
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognitionRef.current = recognition

    return () => {
      recognition.stop()
    }
  }, [])

  const start = () => {
    if (!recognitionRef.current || isListening) return
    setError('')
    setTranscript('')
    try {
      recognitionRef.current.start()
      setIsListening(true)
    } catch (err) {
      setError('Could not start the microphone.')
    }
  }

  const stop = () => {
    if (!recognitionRef.current) return
    recognitionRef.current.stop()
    setIsListening(false)
  }

  const reset = () => setTranscript('')

  return { isSupported, isListening, transcript, error, start, stop, reset }
}
