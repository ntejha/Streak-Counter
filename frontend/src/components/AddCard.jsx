import React from 'react'
import { nanoid } from 'nanoid'

export default function AddCard({ onAdd }) {
  function handleAdd() {
    const title = prompt('New streak name', 'New Streak')
    if (!title) return
    onAdd({
      id: nanoid(),
      title,
      count: 0,
      message: '',
      lastIncrement: null,
      createdAt: Date.now()
    })
  }

  return (
    <div className="add-card" onClick={handleAdd} role="button" aria-label="Add streak">
      + Add streak
    </div>
  )
}
