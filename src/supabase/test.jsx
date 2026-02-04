import { useState, useEffect } from 'react'
import { supabase } from './client'

export default function NotesTest() {
  const [notes, setNotes] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchNotes() {
      const { data, error: err } = await supabase.from('notes').select()
      if (err) setError(err.message)
      else setNotes(data)
    }
    fetchNotes()
  }, [])

  if (error) return <pre>Error: {error}</pre>
  if (notes === null) return <pre>Loading...</pre>
  return <pre>{JSON.stringify(notes, null, 2)}</pre>
}
