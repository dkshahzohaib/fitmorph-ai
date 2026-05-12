import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, TrendingUp, Brain, ChevronRight, Star } from 'lucide-react'

const features = [
  { icon: Brain, title: 'AI Body Analysis', desc: 'Upload your photo and let AI analyse your physique and build a plan.' },
  { icon: TrendingUp, title: 'Transformation Preview', desc: 'See your future body before you start — realistic AI-generated results.' },
  { icon: Zap, title: 'Personalised Coach', desc: 'A 24/7 AI coach that adapts workouts and meals to your progress.' },
]

const stats = [
  { value: '50K+', label: 'Transformations' },
  { value: '4.9★', label: 'App Rating' },
  { value: '92%', label: 'Success Rate' },
]

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', overflowX: 'hidden' }}>
      {/* Hero */}
      <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', padding: '40px 24px 120px', textAlign: 'center' }}>

        {/* Background glow */}
        <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
          width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)',
          pointerEvents: 'none' }} />

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(168,85,247,0.15)',
            border: '1px solid rgba(168,85,247,0.3)', borderRadius: 100, padding: '6px 16px',
            marginBottom: 24, fontSize: 13, color: '#c084fc', fontWeight: 600 }}>
            <Star size={13} fill="#c084fc" /> AI-Powered Fitness
          </div>

          <h1 style={{ fontSize: 'clamp(36px, 8vw, 72px)', fontWeight: 800, lineHeight: 1.1,
            margin: '0 0 20px', letterSpacing: '-2px' }}>
            Transform Your Body<br />
            <span className="gradient-text">With AI Precision</span>
          </h1>

          <p style={{ fontSize: 18, color: '#94a3b8', maxWidth: 480, margin: '0 auto 40px', lineHeight: 1.7 }}>
            Upload your photo, set your goal, and watch AI generate your transformation — plus a complete workout and meal plan tailored just for you.
          </p>

          <motion.button className="btn-primary" whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/onboarding')}
            style={{ width: 'auto', padding: '16px 40px', fontSize: 16, borderRadius: 14,
              display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            Start My Transformation <ChevronRight size={18} />
          </motion.button>

          <p style={{ marginTop: 12, fontSize: 13, color: '#475569' }}>Free to start · No credit card required</p>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }}
          style={{ display: 'flex', gap: 32, marginTop: 60, flexWrap: 'wrap', justifyContent: 'center' }}>
          {stats.map(({ value, label }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: '#a855f7' }}>{value}</div>
              <div style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Features */}
      <div style={{ padding: '60px 24px', maxWidth: 680, margin: '0 auto' }}>
        <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          style={{ fontSize: 28, fontWeight: 700, textAlign: 'center', marginBottom: 40, letterSpacing: '-0.5px' }}>
          Everything you need to <span className="gradient-text">succeed</span>
        </motion.h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div key={title} className="glass" initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              style={{ borderRadius: 16, padding: '20px 24px', display: 'flex', gap: 18, alignItems: 'flex-start' }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                background: 'linear-gradient(135deg, rgba(168,85,247,0.3), rgba(6,182,212,0.3))',
                display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={20} color="#a855f7" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{title}</div>
                <div style={{ fontSize: 14, color: '#94a3b8', lineHeight: 1.6 }}>{desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: '40px 24px 80px', textAlign: 'center' }}>
        <motion.div className="glass" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} style={{ borderRadius: 24, padding: '40px 24px', maxWidth: 480, margin: '0 auto',
            background: 'linear-gradient(135deg, rgba(168,85,247,0.1), rgba(6,182,212,0.1))' }}>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>Ready to transform?</h2>
          <p style={{ color: '#94a3b8', fontSize: 15, marginBottom: 28 }}>
            Join 50,000+ people who already changed their lives with FitMorph AI.
          </p>
          <button className="btn-primary" onClick={() => navigate('/onboarding')}
            style={{ borderRadius: 12 }}>
            Get Started Free
          </button>
        </motion.div>
      </div>

      {/* Disclaimer */}
      <p style={{ textAlign: 'center', fontSize: 12, color: '#475569', padding: '0 24px 32px' }}>
        Results vary based on consistency, genetics, nutrition, and lifestyle.
      </p>
    </div>
  )
}
