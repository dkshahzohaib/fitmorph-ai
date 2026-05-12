import { useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, TrendingDown, Dumbbell, Flame } from 'lucide-react'
import NavBar from '../components/NavBar'
import { useApp } from '../contexts/AppContext'

const weeklyData = [
  { week: 'Wk 1', weight: 88 },
  { week: 'Wk 2', weight: 87.1 },
  { week: 'Wk 3', weight: 86.4 },
  { week: 'Wk 4', weight: 85.5 },
  { week: 'Wk 5', weight: 84.8 },
  { week: 'Now',  weight: 84.2 },
]

const milestones = [
  { label: 'First workout logged', done: true, emoji: '🏋️' },
  { label: '7-day streak', done: true, emoji: '🔥' },
  { label: 'Lost first 3kg', done: true, emoji: '⚡' },
  { label: '20 workouts completed', done: false, emoji: '💪' },
  { label: 'Reach target weight', done: false, emoji: '🎯' },
  { label: '90-day transformation', done: false, emoji: '🏆' },
]

const photos = [
  { week: 'Week 1', emoji: '📸', label: 'Starting point' },
  { week: 'Week 2', emoji: '📸', label: 'Building habit' },
  { week: 'Week 3', emoji: '📸', label: 'Progress showing' },
  { week: 'Week 4', emoji: '📸', label: 'Momentum building' },
]

export default function Progress() {
  const { profile } = useApp()
  const [activeTab, setActiveTab] = useState('stats')

  const startWeight = parseFloat(profile.weight) || 88
  const currentWeight = 84.2
  const targetWeight  = parseFloat(profile.targetWeight) || 75
  const lost = (startWeight - currentWeight).toFixed(1)
  const toGo = (currentWeight - targetWeight).toFixed(1)
  const pct  = Math.min(Math.round(((startWeight - currentWeight) / (startWeight - targetWeight)) * 100), 100)

  // Simple SVG line chart
  const max = Math.max(...weeklyData.map(d => d.weight))
  const min = Math.min(...weeklyData.map(d => d.weight))
  const W = 300, H = 80, pad = 10
  const pts = weeklyData.map((d, i) => {
    const x = pad + (i / (weeklyData.length - 1)) * (W - pad * 2)
    const y = pad + ((max - d.weight) / (max - min)) * (H - pad * 2)
    return [x, y]
  })
  const polyline = pts.map(([x, y]) => `${x},${y}`).join(' ')

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', paddingBottom: 90 }}>
      <div style={{ padding: '48px 16px 16px',
        background: 'linear-gradient(180deg, rgba(245,158,11,0.1) 0%, transparent 100%)' }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>Your Progress</h1>
        <p style={{ fontSize: 14, color: '#64748b' }}>Keep going — you're crushing it 🔥</p>
      </div>

      <div style={{ padding: '0 16px', maxWidth: 600, margin: '0 auto' }}>

        {/* Overall progress */}
        <div className="glass" style={{ borderRadius: 20, padding: '20px', marginBottom: 16,
          background: 'linear-gradient(135deg, rgba(168,85,247,0.12), rgba(6,182,212,0.08))' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div style={{ fontSize: 15, fontWeight: 700 }}>Goal Progress</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#a855f7' }}>{pct}%</div>
          </div>
          <div style={{ height: 10, background: 'rgba(255,255,255,0.06)', borderRadius: 5, marginBottom: 16 }}>
            <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1.2 }}
              style={{ height: '100%', background: 'linear-gradient(90deg, #a855f7, #06b6d4)', borderRadius: 5 }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-around' }}>
            {[
              { icon: TrendingDown, label: 'Lost', value: `${lost} kg`, color: '#22c55e' },
              { icon: Dumbbell, label: 'Workouts', value: '12', color: '#a855f7' },
              { icon: Flame, label: 'Streak', value: '7 days', color: '#f97316' },
            ].map(({ icon: Icon, label, value, color }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <Icon size={18} color={color} style={{ marginBottom: 4 }} />
                <div style={{ fontSize: 16, fontWeight: 800, color }}>{value}</div>
                <div style={{ fontSize: 11, color: '#64748b' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {['stats', 'photos', 'milestones'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              style={{ flex: 1, padding: '10px', borderRadius: 10, border: 'none', cursor: 'pointer',
                background: activeTab === tab ? '#a855f7' : 'rgba(255,255,255,0.06)',
                color: activeTab === tab ? 'white' : '#64748b',
                fontWeight: 700, fontSize: 13, textTransform: 'capitalize', transition: 'all 0.2s' }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Stats tab */}
        {activeTab === 'stats' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="glass" style={{ borderRadius: 16, padding: '20px', marginBottom: 14 }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Weight Over Time</div>
              <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', overflow: 'visible' }}>
                <defs>
                  <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
                {/* Grid lines */}
                {[0, 1, 2, 3].map(i => (
                  <line key={i} x1={pad} x2={W - pad}
                    y1={pad + (i / 3) * (H - pad * 2)} y2={pad + (i / 3) * (H - pad * 2)}
                    stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                ))}
                <polyline points={polyline} fill="none" stroke="url(#lineGrad)" strokeWidth="2.5"
                  strokeLinecap="round" strokeLinejoin="round" />
                {pts.map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r={i === pts.length - 1 ? 5 : 3}
                    fill={i === pts.length - 1 ? '#a855f7' : '#06b6d4'} />
                ))}
              </svg>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                {weeklyData.map(d => (
                  <div key={d.week} style={{ fontSize: 10, color: '#475569', textAlign: 'center' }}>{d.week}</div>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { label: 'Start Weight', value: `${startWeight} kg`, color: '#64748b' },
                { label: 'Current Weight', value: `${currentWeight} kg`, color: '#f1f5f9' },
                { label: 'Target Weight', value: `${targetWeight} kg`, color: '#06b6d4' },
                { label: 'Still to lose', value: `${toGo} kg`, color: '#a855f7' },
              ].map(({ label, value, color }) => (
                <div key={label} className="glass" style={{ borderRadius: 14, padding: '14px 16px' }}>
                  <div style={{ fontSize: 11, color: '#64748b', marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color }}>{value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Photos tab */}
        {activeTab === 'photos' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
              {photos.map(({ week, emoji, label }) => (
                <div key={week} className="glass" style={{ borderRadius: 14, overflow: 'hidden' }}>
                  <div style={{ height: 140, background: 'linear-gradient(135deg, #1a0a2e, #0d1f3a)',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                    <span style={{ fontSize: 36 }}>{emoji}</span>
                    <span style={{ fontSize: 11, color: '#64748b' }}>{label}</span>
                  </div>
                  <div style={{ padding: '8px 12px', fontSize: 12, fontWeight: 600, color: '#94a3b8' }}>{week}</div>
                </div>
              ))}

              {/* Add new photo */}
              <div className="glass" style={{ borderRadius: 14, overflow: 'hidden', cursor: 'pointer',
                border: '2px dashed rgba(168,85,247,0.3)' }}>
                <div style={{ height: 140, display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  <Camera size={28} color="#a855f7" />
                  <span style={{ fontSize: 12, color: '#a855f7', fontWeight: 600 }}>Add Photo</span>
                </div>
              </div>
            </div>
            <p style={{ fontSize: 12, color: '#475569', textAlign: 'center' }}>
              Weekly check-in photos track your visual transformation
            </p>
          </motion.div>
        )}

        {/* Milestones tab */}
        {activeTab === 'milestones' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {milestones.map(({ label, done, emoji }, i) => (
              <motion.div key={label} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }} className="glass"
                style={{ borderRadius: 14, padding: '14px 16px', display: 'flex',
                  alignItems: 'center', gap: 14,
                  background: done ? 'rgba(34,197,94,0.06)' : 'rgba(255,255,255,0.02)',
                  borderColor: done ? 'rgba(34,197,94,0.2)' : 'rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: 26 }}>{emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600,
                    color: done ? '#22c55e' : '#f1f5f9',
                    textDecoration: done ? 'none' : 'none' }}>{label}</div>
                </div>
                <div style={{ width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
                  background: done ? '#22c55e' : 'rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, color: 'white' }}>
                  {done ? '✓' : ''}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      <NavBar />
    </div>
  )
}
