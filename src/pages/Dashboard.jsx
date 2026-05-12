import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Dumbbell, Utensils, MessageCircle, BarChart2, Flame, Zap, Target, TrendingUp } from 'lucide-react'
import NavBar from '../components/NavBar'
import { useApp } from '../contexts/AppContext'

const quickActions = [
  { icon: Dumbbell, label: "Today's Workout", to: '/workout', color: '#a855f7' },
  { icon: Utensils, label: 'Meal Plan', to: '/nutrition', color: '#06b6d4' },
  { icon: BarChart2, label: 'Progress', to: '/progress', color: '#f59e0b' },
  { icon: MessageCircle, label: 'AI Coach', to: '/coach', color: '#10b981' },
]

const stats = [
  { icon: Flame, label: 'Streak', value: '7 days', color: '#f97316' },
  { icon: Dumbbell, label: 'Workouts', value: '12 done', color: '#a855f7' },
  { icon: Target, label: 'Goal', value: '67%', color: '#06b6d4' },
  { icon: TrendingUp, label: 'Weight', value: '-3.2 kg', color: '#10b981' },
]

const motivations = [
  "Every rep is progress. Keep going!",
  "You didn't come this far to only come this far.",
  "Your future self is watching. Make it proud.",
  "The pain you feel today is the strength you feel tomorrow.",
]

export default function Dashboard() {
  const navigate = useNavigate()
  const { profile, streak } = useApp()
  const motivation = motivations[new Date().getDate() % motivations.length]

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', paddingBottom: 80 }}>
      {/* Header */}
      <div style={{ padding: '48px 24px 24px',
        background: 'linear-gradient(180deg, rgba(168,85,247,0.12) 0%, transparent 100%)' }}>
        <p style={{ fontSize: 13, color: '#64748b', margin: 0, marginBottom: 4 }}>Welcome back,</p>
        <h1 style={{ fontSize: 26, fontWeight: 800, margin: 0 }}>{profile.name || 'Champion'} 👋</h1>
      </div>

      <div style={{ padding: '0 16px', maxWidth: 600, margin: '0 auto' }}>
        {/* Motivation card */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="glass" style={{ borderRadius: 16, padding: '16px 20px', marginBottom: 20,
            background: 'linear-gradient(135deg, rgba(168,85,247,0.15), rgba(6,182,212,0.1))',
            borderColor: 'rgba(168,85,247,0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Zap size={20} color="#f59e0b" fill="#f59e0b" />
            <p style={{ margin: 0, fontSize: 14, fontStyle: 'italic', color: '#e2e8f0', lineHeight: 1.5 }}>
              "{motivation}"
            </p>
          </div>
        </motion.div>

        {/* Stats grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
          {stats.map(({ icon: Icon, label, value, color }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }} className="glass"
              style={{ borderRadius: 14, padding: '14px 16px' }}>
              <Icon size={20} color={color} style={{ marginBottom: 8 }} />
              <div style={{ fontSize: 18, fontWeight: 700, color }}>{value}</div>
              <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{label}</div>
            </motion.div>
          ))}
        </div>

        {/* Today's focus */}
        <div className="glass" style={{ borderRadius: 16, padding: '20px', marginBottom: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14, color: '#94a3b8' }}>TODAY'S FOCUS</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { label: 'Upper Body Strength', done: false, tag: 'Workout' },
              { label: '2,400 calories target', done: true, tag: 'Nutrition' },
              { label: '8 glasses of water', done: false, tag: 'Habit' },
            ].map(({ label, done, tag }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
                  background: done ? '#22c55e' : 'rgba(255,255,255,0.08)',
                  border: done ? 'none' : '2px solid rgba(255,255,255,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {done && <span style={{ fontSize: 12 }}>✓</span>}
                </div>
                <span style={{ flex: 1, fontSize: 14, color: done ? '#64748b' : '#f1f5f9',
                  textDecoration: done ? 'line-through' : 'none' }}>{label}</span>
                <span style={{ fontSize: 11, color: '#64748b', background: 'rgba(255,255,255,0.06)',
                  borderRadius: 6, padding: '2px 8px' }}>{tag}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <h3 style={{ fontSize: 13, fontWeight: 700, color: '#64748b', marginBottom: 12, letterSpacing: '0.06em' }}>
          QUICK ACTIONS
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {quickActions.map(({ icon: Icon, label, to, color }, i) => (
            <motion.div key={to} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.07 }} whileTap={{ scale: 0.96 }}
              onClick={() => navigate(to)} className="glass"
              style={{ borderRadius: 14, padding: '16px', cursor: 'pointer',
                display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10,
                background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={20} color={color} />
              </div>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <NavBar />
    </div>
  )
}
