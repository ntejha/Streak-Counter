import React, { useEffect, useRef, useState } from 'react'
import { nanoid } from 'nanoid'
import StreakCard from './components/StreakCard'
import AddCard from './components/AddCard'

const STORAGE_KEY = 'streaks_v1'

function loadStreaks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const starter = [
        { id: nanoid(), title: 'Daily Habit', count: 0, message: '', lastIncrement: null, createdAt: Date.now() }
      ]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(starter))
      return starter
    }
    return JSON.parse(raw)
  } catch (e) {
    console.error('loadStreaks error', e)
    return []
  }
}

export default function App() {
  const [streaks, setStreaks] = useState(loadStreaks)
  const [toast, setToast] = useState(null)
  const stripRef = useRef(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(streaks))
  }, [streaks])

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 3500)
    return () => clearTimeout(id)
  }, [toast])

  const updateStreak = (id, patch) => {
    setStreaks(prev => prev.map(s => (s.id === id ? { ...s, ...patch } : s)))
  }

  const deleteStreak = id => {
    setStreaks(prev => prev.filter(s => s.id !== id))
  }

  const addStreak = newStreak => {
    setStreaks(prev => [...prev, newStreak])
    // scroll to the new card after a tick
    setTimeout(() => {
      const el = stripRef.current
      if (el) el.scrollLeft = el.scrollWidth
    }, 120)
    setToast('Added "' + newStreak.title + '"')
  }

  return (
    <div className="home" role="application" aria-label="Streak Home">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontWeight: 800 }}>Streaks</div>
        <div style={{ fontSize: 13, color: '#9aa4b2' }}>Swipe left/right — tap the circle</div>
      </div>

      <div className="card-strip" ref={stripRef}>
        {streaks.map(s => (
          <StreakCard key={s.id} streak={s} onUpdate={updateStreak} onDelete={deleteStreak} showToast={setToast} />
        ))}
        <AddCard onAdd={addStreak} />
      </div>

      <div style={{ textAlign: 'center', fontSize: 12, color: '#9aa4b2', marginTop: 8 }}>
        Your data is stored locally. Set up Gemini on Vercel to enable live messages.
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
