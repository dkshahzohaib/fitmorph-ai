import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, ChevronUp, CheckCircle, Circle } from 'lucide-react'
import NavBar from '../components/NavBar'

const schedule = [
  {
    day: 'Monday', label: 'Chest & Triceps', exercises: [
      { name: 'Bench Press', sets: '4 × 8-10', rest: '90s' },
      { name: 'Incline Dumbbell Press', sets: '3 × 10-12', rest: '75s' },
      { name: 'Cable Flyes', sets: '3 × 12-15', rest: '60s' },
      { name: 'Tricep Dips', sets: '3 × 12', rest: '60s' },
      { name: 'Overhead Tricep Extension', sets: '3 × 12-15', rest: '60s' },
    ],
  },
  {
    day: 'Tuesday', label: 'Back & Biceps', exercises: [
      { name: 'Pull-Ups', sets: '4 × 8-10', rest: '90s' },
      { name: 'Barbell Rows', sets: '4 × 8-10', rest: '90s' },
      { name: 'Lat Pulldown', sets: '3 × 12', rest: '75s' },
      { name: 'Dumbbell Curls', sets: '3 × 12-15', rest: '60s' },
      { name: 'Hammer Curls', sets: '3 × 12', rest: '60s' },
    ],
  },
  {
    day: 'Wednesday', label: 'Rest & Recovery', exercises: [],
  },
  {
    day: 'Thursday', label: 'Legs', exercises: [
      { name: 'Barbell Squats', sets: '4 × 8-10', rest: '120s' },
      { name: 'Romanian Deadlifts', sets: '3 × 10', rest: '90s' },
      { name: 'Leg Press', sets: '3 × 12-15', rest: '75s' },
      { name: 'Leg Curls', sets: '3 × 12-15', rest: '60s' },
      { name: 'Calf Raises', sets: '4 × 20', rest: '45s' },
    ],
  },
  {
    day: 'Friday', label: 'Shoulders & Abs', exercises: [
      { name: 'Overhead Press', sets: '4 × 8-10', rest: '90s' },
      { name: 'Lateral Raises', sets: '4 × 12-15', rest: '60s' },
      { name: 'Face Pulls', sets: '3 × 15', rest: '60s' },
      { name: 'Plank', sets: '3 × 60s', rest: '45s' },
      { name: 'Hanging Leg Raises', sets: '3 × 12', rest: '60s' },
    ],
  },
  {
    day: 'Saturday', label: 'Cardio + HIIT', exercises: [
      { name: '10 min warm-up walk', sets: '1 × 10 min', rest: '-' },
      { name: 'Sprint intervals', sets: '8 × 30s sprint, 30s walk', rest: '-' },
      { name: 'Jump rope', sets: '3 × 3 min', rest: '60s' },
      { name: 'Cool-down stretch', sets: '1 × 10 min', rest: '-' },
    ],
  },
  {
    day: 'Sunday', label: 'Active Recovery', exercises: [
      { name: 'Light walk / swim', sets: '30-40 min', rest: '-' },
      { name: 'Full-body stretch', sets: '15 min', rest: '-' },
    ],
  },
]

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const todayIdx = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1

export default function Workout() {
  const [activeDay, setActiveDay] = useState(todayIdx)
  const [expanded, setExpanded] = useState(true)
  const [checked, setChecked] = useState({})

  const current = schedule[activeDay]
  const isRest = current.exercises.length === 0

  function toggle(name) {
    setChecked(p => ({ ...p, [name]: !p[name] }))
  }

  const done = current.exercises.filter(e => checked[e.name]).length

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', paddingBottom: 90 }}>
      <div style={{ padding: '48px 16px 0',
        background: 'linear-gradient(180deg, rgba(168,85,247,0.1) 0%, transparent 100%)' }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>Workout Plan</h1>
        <p style={{ fontSize: 14, color: '#64748b', marginBottom: 20 }}>Progressive 7-day split</p>

        {/* Day selector */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
          {days.map((d, i) => {
            const active = i === activeDay
            return (
              <button key={d} onClick={() => setActiveDay(i)}
                style={{ flexShrink: 0, padding: '8px 14px', borderRadius: 10, border: 'none',
                  background: active ? '#a855f7' : 'rgba(255,255,255,0.06)',
                  color: active ? 'white' : '#64748b',
                  fontWeight: 700, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s' }}>
                {d}
                {i === todayIdx && (
                  <div style={{ width: 4, height: 4, borderRadius: '50%', background: active ? 'white' : '#a855f7',
                    margin: '3px auto 0' }} />
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div style={{ padding: '20px 16px', maxWidth: 600, margin: '0 auto' }}>
        <div className="glass" style={{ borderRadius: 20, overflow: 'hidden' }}>
          {/* Header */}
          <div onClick={() => !isRest && setExpanded(e => !e)}
            style={{ padding: '18px 20px', display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', cursor: isRest ? 'default' : 'pointer' }}>
            <div>
              <div style={{ fontSize: 11, color: '#64748b', fontWeight: 600, letterSpacing: '0.06em',
                textTransform: 'uppercase', marginBottom: 4 }}>{current.day}</div>
              <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>{current.label}</h2>
              {!isRest && (
                <p style={{ fontSize: 13, color: '#94a3b8', margin: '4px 0 0' }}>
                  {done}/{current.exercises.length} exercises completed
                </p>
              )}
            </div>
            {!isRest && (expanded ? <ChevronUp size={20} color="#64748b" /> : <ChevronDown size={20} color="#64748b" />)}
          </div>

          {/* Progress bar */}
          {!isRest && (
            <div style={{ height: 3, background: 'rgba(255,255,255,0.06)', margin: '0 20px' }}>
              <motion.div animate={{ width: `${(done / current.exercises.length) * 100}%` }}
                style={{ height: '100%', background: 'linear-gradient(90deg, #a855f7, #06b6d4)', borderRadius: 2 }} />
            </div>
          )}

          {/* Exercises */}
          {isRest ? (
            <div style={{ padding: '24px 20px', textAlign: 'center' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>😴</div>
              <p style={{ color: '#94a3b8', fontSize: 15, lineHeight: 1.6 }}>
                Rest is where the growth happens. Recover, hydrate, and sleep 7-8 hours tonight.
              </p>
            </div>
          ) : expanded && (
            <div style={{ padding: '4px 0 8px' }}>
              {current.exercises.map((ex, i) => {
                const isDone = checked[ex.name]
                return (
                  <motion.div key={ex.name} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => toggle(ex.name)}
                    style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 20px',
                      cursor: 'pointer', borderBottom: '1px solid rgba(255,255,255,0.04)',
                      background: isDone ? 'rgba(34,197,94,0.05)' : 'transparent', transition: 'background 0.2s' }}>
                    {isDone
                      ? <CheckCircle size={22} color="#22c55e" />
                      : <Circle size={22} color="#475569" />
                    }
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 15, fontWeight: 600,
                        color: isDone ? '#64748b' : '#f1f5f9',
                        textDecoration: isDone ? 'line-through' : 'none' }}>{ex.name}</div>
                      <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
                        {ex.sets} · Rest: {ex.rest}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      <NavBar />
    </div>
  )
}
