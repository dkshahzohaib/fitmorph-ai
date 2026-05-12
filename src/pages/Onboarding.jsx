import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useApp } from '../contexts/AppContext'

const steps = [
  {
    id: 'basics',
    title: 'The Basics',
    subtitle: "Let's start with some basic info",
    fields: [
      { key: 'name', label: 'Your Name', type: 'text', placeholder: 'e.g. Alex' },
      { key: 'age', label: 'Age', type: 'number', placeholder: 'e.g. 27' },
      {
        key: 'gender', label: 'Gender', type: 'select',
        options: ['Male', 'Female', 'Other'],
      },
    ],
  },
  {
    id: 'body',
    title: 'Your Body',
    subtitle: 'Help us understand your starting point',
    fields: [
      { key: 'weight', label: 'Current Weight (kg)', type: 'number', placeholder: 'e.g. 85' },
      { key: 'height', label: 'Height (cm)', type: 'number', placeholder: 'e.g. 178' },
      {
        key: 'bodyType', label: 'Body Type', type: 'select',
        options: ['Ectomorph (naturally slim)', 'Mesomorph (naturally muscular)', 'Endomorph (naturally stocky)'],
      },
    ],
  },
  {
    id: 'lifestyle',
    title: 'Your Lifestyle',
    subtitle: 'This helps us tailor your plan',
    fields: [
      {
        key: 'fitnessLevel', label: 'Fitness Level', type: 'select',
        options: ['Beginner', 'Intermediate', 'Advanced'],
      },
      {
        key: 'activityLevel', label: 'Daily Activity Level', type: 'select',
        options: ['Sedentary (desk job)', 'Lightly active', 'Moderately active', 'Very active', 'Athlete'],
      },
      {
        key: 'dietPreference', label: 'Diet Preference', type: 'select',
        options: ['No preference', 'Vegetarian', 'Vegan', 'Keto', 'Paleo', 'Halal', 'Gluten-free'],
      },
    ],
  },
  {
    id: 'target',
    title: 'Your Target',
    subtitle: "Where do you want to be?",
    fields: [
      { key: 'targetWeight', label: 'Target Weight (kg)', type: 'number', placeholder: 'e.g. 75' },
      {
        key: 'targetTimeframe', label: 'Target Timeframe', type: 'select',
        options: ['4 weeks', '8 weeks', '12 weeks', '6 months', '1 year'],
      },
      { key: 'injuries', label: 'Injuries or Limitations (optional)', type: 'text', placeholder: 'e.g. bad knee, lower back pain' },
    ],
  },
]

export default function Onboarding() {
  const navigate = useNavigate()
  const { profile, updateProfile } = useApp()
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)

  const current = steps[step]
  const isLast = step === steps.length - 1

  function handleChange(key, value) {
    updateProfile({ [key]: value })
  }

  function next() {
    if (isLast) {
      navigate('/upload')
    } else {
      setDirection(1)
      setStep(s => s + 1)
    }
  }

  function back() {
    if (step === 0) {
      navigate('/')
    } else {
      setDirection(-1)
      setStep(s => s - 1)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', padding: '24px' }}>

      {/* Background glow */}
      <div style={{ position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: 600, height: 400, background: 'radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)',
        pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 440, position: 'relative', zIndex: 1 }}>
        {/* Progress bar */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <button onClick={back} style={{ background: 'none', border: 'none', color: '#94a3b8',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 14, padding: 0 }}>
              <ChevronLeft size={18} /> Back
            </button>
            <span style={{ fontSize: 13, color: '#64748b' }}>Step {step + 1} of {steps.length}</span>
          </div>
          <div style={{ height: 4, background: 'rgba(255,255,255,0.08)', borderRadius: 2 }}>
            <motion.div animate={{ width: `${((step + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.4 }}
              style={{ height: '100%', background: 'linear-gradient(90deg, #a855f7, #06b6d4)', borderRadius: 2 }} />
          </div>
        </div>

        {/* Step card */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div key={step}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -direction * 40 }}
            transition={{ duration: 0.3 }}
            className="glass"
            style={{ borderRadius: 20, padding: '32px 28px' }}>

            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 6 }}>{current.title}</h2>
            <p style={{ fontSize: 15, color: '#94a3b8', marginBottom: 28 }}>{current.subtitle}</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {current.fields.map(field => (
                <div key={field.key}>
                  <label>{field.label}</label>
                  {field.type === 'select' ? (
                    <select value={profile[field.key] || ''} onChange={e => handleChange(field.key, e.target.value)}>
                      <option value="">Select…</option>
                      {field.options.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input type={field.type} placeholder={field.placeholder}
                      value={profile[field.key] || ''}
                      onChange={e => handleChange(field.key, e.target.value)} />
                  )}
                </div>
              ))}
            </div>

            <button className="btn-primary" onClick={next} style={{ marginTop: 32 }}>
              {isLast ? 'Continue to Photo Upload' : 'Next'}
              <ChevronRight size={18} style={{ display: 'inline', marginLeft: 6, verticalAlign: 'middle' }} />
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
