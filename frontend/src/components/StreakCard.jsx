import React, { useRef, useState } from 'react'

/* small confetti burst implementation */
function burstConfetti(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const w = (canvas.width = canvas.clientWidth);
  const h = (canvas.height = canvas.clientHeight);

  const particleCount = 220; // ⭐ Increase for bigger celebration
  const particles = [];

  const colors = [
    "#ff4d6d",
    "#ffb703",
    "#8ecae6",
    "#06d6a0",
    "#ffd166",
    "#8338ec",
    "#ff006e",
  ];

  // Create particles
  for (let i = 0; i < particleCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 8 + Math.random() * 10; // bigger explosion

    particles.push({
      x: w / 2,
      y: h / 2,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: Math.random() * 14 + 6, // ⭐ Bigger size
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 0.3,
      shape: Math.random() > 0.5 ? "square" : "circle",
      life: 80 + Math.random() * 40, // hangs around longer
    });
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);

    particles.forEach((p) => {
      if (p.life <= 0) return;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / 120);
      ctx.fillStyle = p.color;

      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);

      if (p.shape === "square") {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      // Movement
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.25; // gravity
      p.vx *= 0.985; // friction
      p.vy *= 0.985;
      p.rotation += p.rotationSpeed;
      p.life--;
    });

    requestAnimationFrame(draw);
  }

  draw();
}


export default function StreakCard({ streak, onUpdate, onDelete, showToast }) {
  const { id, title, count, message, lastIncrement } = streak
  const canvasRef = useRef(null)
  const [localMsg, setLocalMsg] = useState(message || '')
  const [busy, setBusy] = useState(false)

  async function handleTap() {
    const today = new Date().toISOString().slice(0, 10)
    // enforce one increment per day
    if (streak.lastIncrement === today) {
      const alreadyMsg = "You've already logged this streak today — great job! Come back tomorrow."
      setLocalMsg(alreadyMsg)
      if (showToast) showToast(alreadyMsg)
      return
    }

    // optimistic update
    const newCount = count + 1
    onUpdate(id, { count: newCount, lastIncrement: today, lastUpdated: Date.now() })
    burstConfetti(canvasRef.current)
    setBusy(true)

    // caching: message per-streak-per-day
    const cacheKey = `msg:${id}:${today}`
    const cached = localStorage.getItem(cacheKey)
    if (cached) {
      setLocalMsg(cached)
      setBusy(false)
      return
    }

    // call backend for Gemini message
    try {
      const res = await fetch('/api/motivate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ days: newCount, title })
      })
      if (!res.ok) throw new Error('LLM provider error')
      const json = await res.json()
      const msg = json.message || `Nice — ${newCount} days!`
      localStorage.setItem(cacheKey, msg)
      setLocalMsg(msg)
      onUpdate(id, { message: msg })
      if (showToast) showToast('Nice! Motivation updated.')
    } catch (err) {
      console.error('motivate error', err)
      const fallback = 'Nice one — keep going!'
      setLocalMsg(fallback)
      if (showToast) showToast(fallback)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card" role="article" aria-label={title}>
      <canvas ref={canvasRef} className="confetti-canvas" />
      <div className="streak-circle" onClick={handleTap} aria-hidden={false}>
        {busy ? '...' : count}
      </div>

      <div className="card-title">{title}</div>
      <div className="message">{localMsg || 'Tap the circle — get a small win.'}</div>

      <div className="controls">
        <button
          className="icon-btn"
          onClick={() => {
            const newTitle = prompt('Rename streak', title)
            if (newTitle) onUpdate(id, { title: newTitle })
          }}
        >
          Rename
        </button>
        <button
          className="icon-btn"
          onClick={() => {
            if (confirm('Delete this streak?')) onDelete(id)
          }}
        >
          Delete
        </button>
      </div>
    </div>
  )
}
