import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useApp } from '../contexts/AppContext'

const goals = [
  { id: 'lean', emoji: '⚡', title: 'Lean Athletic', desc: 'Toned, defined muscles with low body fat' },
  { id: 'muscular', emoji: '💪', title: 'Muscular', desc: 'Build significant size and strength' },
  { id: 'weight-loss', emoji: '🔥', title: 'Weight Loss', desc: 'Burn fat and drop the kilos' },
  { id: 'abs', emoji: '🎯', title: 'Abs Transformation', desc: 'Visible six-pack and core definition' },
  { id: 'bulk', emoji: '🏋️', title: 'Bulking', desc: 'Mass gain phase for serious size' },
  { id: 'model', emoji: '✨', title: 'Model Physique', desc: 'Aesthetic, camera-ready body' },
  { id: 'custom', emoji: '🛠️', title: 'Custom Goal', desc: 'Define your own transformation target' },
]

export default function GoalSelection() {
  const navigate = useNavigate()
  const { updateProfile } = useApp()
  const [selected, setSelected] = useState(null)
  const [customGoal, setCustomGoal] = useState('')

  function handleContinue() {
    if (!selected) return
    updateProfile({ goal: selected === 'custom' ? customGoal : selected })
    navigate('/result')
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', padding: '24px 24px 40px' }}>
      <div style={{ maxWidth: 500, margin: '0 auto' }}>
        <button onClick={() => navigate('/upload')}
          style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 4, fontSize: 14, marginBottom: 24, padding: 0 }}>
          <ChevronLeft size={18} /> Back
        </button>

        <h2 style={{ fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Your Dream Body</h2>
        <p style={{ fontSize: 15, color: '#94a3b8', marginBottom: 28 }}>
          Select the transformation goal that excites you most.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
          {goals.map((goal, i) => {
            const isSelected = selected === goal.id
            return (
              <motion.div key={goal.id}
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelected(goal.id)}
                style={{ cursor: 'pointer', borderRadius: 16, padding: '16px 14px',
                  border: isSelected ? '2px solid #a855f7' : '1px solid rgba(255,255,255,0.08)',
                  background: isSelected ? 'rgba(168,85,247,0.15)' : 'rgba(255,255,255,0.03)',
                  transition: 'all 0.2s',
                  gridColumn: goal.id === 'custom' ? 'span 2' : 'span 1' }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{goal.emoji}</div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4,
                  color: isSelected ? '#c084fc' : '#f1f5f9' }}>{goal.title}</div>
                <div style={{ fontSize: 12, color: '#64748b', lineHeight: 1.4 }}>{goal.desc}</div>
              </motion.div>
            )
          })}
        </div>

        {selected === 'custom' && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 20 }}>
            <label>Describe your goal</label>
            <textarea rows={3} placeholder="e.g. I want to look like an MMA fighter — lean, muscular and athletic..."
              value={customGoal} onChange={e => setCustomGoal(e.target.value)}
              style={{ resize: 'none' }} />
          </motion.div>
        )}

        <button className="btn-primary" disabled={!selected || (selected === 'custom' && !customGoal.trim())}
          onClick={handleContinue}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          Generate My Transformation <ChevronRight size={18} />
        </button>
      </div>
    </div>
  )
}
