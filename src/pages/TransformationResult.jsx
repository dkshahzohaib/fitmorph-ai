import { useEffect, useState, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, ChevronRight, Share2, Download, RefreshCw, AlertCircle, Info } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import { runTransformationPipeline } from '../lib/imageGen'

// ─── Timeline data ────────────────────────────────────────────────────────────

const TIMELINE = [
  { label: '30 Days', pct: 25, desc: 'Visible tone, increased energy, -2 to -4 kg' },
  { label: '60 Days', pct: 55, desc: 'Clear muscle definition, -5 to -8 kg, improved posture' },
  { label: '90 Days', pct: 80, desc: 'Major transformation visible, -10 to -15 kg, 6-pack emerging' },
]

// ─── Sub-components ───────────────────────────────────────────────────────────

function LoadingScreen({ step, progress }) {
  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', display: 'flex',
      flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24 }}>

      {/* Spinning ring */}
      <div style={{ position: 'relative', width: 80, height: 80, marginBottom: 32 }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'linear' }}
          style={{ width: 80, height: 80, borderRadius: '50%',
            background: 'conic-gradient(from 0deg, #a855f7, #06b6d4, transparent)',
            position: 'absolute' }}
        />
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#0a0a0f',
          position: 'absolute', top: 8, left: 8 }} />
        <Sparkles size={22} color="#a855f7"
          style={{ position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)' }} />
      </div>

      <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10, textAlign: 'center' }}>
        Generating Your Transformation
      </h2>

      <AnimatePresence mode="wait">
        <motion.p key={step}
          initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}
          style={{ fontSize: 14, color: '#a855f7', marginBottom: 28, textAlign: 'center' }}>
          {step}
        </motion.p>
      </AnimatePresence>

      {/* Progress bar */}
      <div style={{ width: '100%', maxWidth: 300, height: 5,
        background: 'rgba(255,255,255,0.08)', borderRadius: 3 }}>
        <motion.div
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
          style={{ height: '100%', borderRadius: 3,
            background: 'linear-gradient(90deg, #a855f7, #06b6d4)' }} />
      </div>

      <p style={{ marginTop: 20, fontSize: 12, color: '#475569', textAlign: 'center', maxWidth: 280, lineHeight: 1.7 }}>
        AI is generating full-body fitness images based on your profile.<br />
        <strong style={{ color: '#64748b' }}>This takes 30–90 seconds — please don't close the page.</strong>
      </p>
    </div>
  )
}

function ErrorScreen({ error, onRetry }) {
  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', display: 'flex',
      flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'rgba(239,68,68,0.15)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
        <AlertCircle size={28} color="#ef4444" />
      </div>
      <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>Generation Failed</h2>
      <p style={{ fontSize: 14, color: '#94a3b8', textAlign: 'center', maxWidth: 320, marginBottom: 28, lineHeight: 1.6 }}>
        {error}
      </p>
      <button className="btn-primary" onClick={onRetry}
        style={{ width: 'auto', padding: '12px 28px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <RefreshCw size={16} /> Try Again
      </button>
    </div>
  )
}

function AIImage({ url, label, isAfter }) {
  const [loaded, setLoaded]     = useState(false)
  const [imgError, setImgError] = useState(false)
  const [secs, setSecs]         = useState(0)

  useEffect(() => {
    if (loaded || imgError) return
    const iv = setInterval(() => setSecs(s => s + 1), 1000)
    return () => clearInterval(iv)
  }, [loaded, imgError])

  const slow = secs > 45

  return (
    <div style={{ position: 'relative', flex: 1, minWidth: 0 }}>
      {/* Skeleton while loading */}
      {!loaded && !imgError && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }}>
          <motion.div
            animate={{ opacity: [0.5, 0.9, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            style={{ width: '100%', height: '100%',
              background: isAfter
                ? 'linear-gradient(135deg, #1a0a2e, #0d1f3a)'
                : 'linear-gradient(135deg, #1e1e3a, #2d1f4a)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexDirection: 'column', gap: 8 }}>
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}>
              <Sparkles size={22} color={isAfter ? '#a855f7' : '#64748b'} />
            </motion.div>
            <span style={{ fontSize: 11, color: '#64748b', textAlign: 'center', padding: '0 8px' }}>
              {slow ? 'Almost there…' : isAfter ? 'Future physique' : 'Current physique'}
            </span>
            <span style={{ fontSize: 10, color: '#475569' }}>{secs}s</span>
          </motion.div>
        </div>
      )}

      {imgError ? (
        <div style={{ height: 260, background: 'linear-gradient(135deg, #1a1a2e, #0d1422)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <AlertCircle size={24} color="#64748b" />
          <span style={{ fontSize: 12, color: '#475569' }}>Image unavailable</span>
        </div>
      ) : (
        <img
          src={url}
          alt={label}
          onLoad={() => setLoaded(true)}
          onError={() => { setImgError(true); setLoaded(true) }}
          style={{ width: '100%', height: 260, objectFit: 'cover',
            display: 'block', opacity: loaded ? 1 : 0, transition: 'opacity 0.4s' }}
        />
      )}

      {/* Label badge */}
      <div style={{ position: 'absolute', bottom: 8,
        [isAfter ? 'right' : 'left']: 8,
        background: isAfter ? 'rgba(168,85,247,0.9)' : 'rgba(0,0,0,0.7)',
        borderRadius: 6, padding: '3px 9px', fontSize: 11, fontWeight: 700 }}>
        {label}
      </div>
    </div>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function TransformationResult() {
  const navigate = useNavigate()
  const { profile } = useApp()

  const [status, setStatus]   = useState('loading') // loading | done | error
  const [step, setStep]       = useState('Initialising AI…')
  const [progress, setProgress] = useState(0)
  const [result, setResult]   = useState(null)
  const [error, setError]     = useState('')
  const runRef = useRef(false) // prevent double-run in StrictMode

  const progressMap = {
    'Analysing your selfie…':              20,
    'Building your personalised prompts…': 40,
    'Generating your current physique…':   60,
  }

  async function run() {
    setStatus('loading')
    setProgress(5)
    try {
      const data = await runTransformationPipeline(profile, {
        onStep: s => {
          setStep(s)
          setProgress(progressMap[s] ?? 60)
        },
      })
      setProgress(100)
      setResult(data)
      setStatus('done')
    } catch (e) {
      setError(e.message || 'Unexpected error during image generation.')
      setStatus('error')
    }
  }

  useEffect(() => {
    if (runRef.current) return
    runRef.current = true
    run()
  }, []) // eslint-disable-line

  if (status === 'loading') return <LoadingScreen step={step} progress={progress} />
  if (status === 'error')   return <ErrorScreen error={error} onRetry={() => { runRef.current = false; run() }} />

  const { beforeUrl, afterUrl, source, appearance } = result

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      style={{ minHeight: '100vh', background: '#0a0a0f', padding: '24px 24px 48px' }}>
      <div style={{ maxWidth: 500, margin: '0 auto' }}>

        {/* Header badge */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 16 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 7,
              background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.3)',
              borderRadius: 100, padding: '6px 16px', marginBottom: 14,
              fontSize: 13, color: '#c084fc', fontWeight: 600 }}>
            <Sparkles size={13} /> Your AI Transformation is Ready!
          </motion.div>

          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>
            {profile.name ? `${profile.name}, meet your future self` : 'Meet your future self'}
          </h2>
          <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.6 }}>
            Goal: <strong style={{ color: '#c084fc' }}>{profile.goal || 'Lean Athletic'}</strong>
            {profile.targetWeight && (
              <> · Target: <strong style={{ color: '#06b6d4' }}>
                {profile.targetWeight}kg in {profile.targetTimeframe || '12 weeks'}
              </strong></>
            )}
          </p>
        </div>

        {/* Before / After images */}
        <motion.div className="glass" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15 }}
          style={{ borderRadius: 20, overflow: 'hidden', marginBottom: 16 }}>

          <div style={{ display: 'flex' }}>
            <AIImage url={beforeUrl} label="BEFORE" isAfter={false} />
            <AIImage url={afterUrl}  label="AFTER"  isAfter={true}  />
          </div>

          {/* Source badge + action row */}
          <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
              <Info size={12} color="#475569" />
              <span style={{ fontSize: 11, color: '#475569' }}>
                Generated by {source}
                {appearance ? ` · Face analysis: "${appearance.slice(0, 55)}…"` : ''}
              </span>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button style={{ flex: 1, background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, padding: '10px',
                color: '#94a3b8', cursor: 'pointer', fontSize: 13,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                <Share2 size={14} /> Share
              </button>
              <button onClick={() => { runRef.current = false; run() }}
                style={{ flex: 1, background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, padding: '10px',
                  color: '#94a3b8', cursor: 'pointer', fontSize: 13,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                <RefreshCw size={14} /> Regenerate
              </button>
            </div>
          </div>
        </motion.div>

        {/* Upsell card */}
        {!source?.includes('fal.ai') && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="glass"
            style={{ borderRadius: 14, padding: '14px 16px', marginBottom: 16,
              borderColor: 'rgba(168,85,247,0.25)',
              background: 'linear-gradient(135deg, rgba(168,85,247,0.08), rgba(6,182,212,0.05))' }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 20, flexShrink: 0 }}>🎭</span>
              <div>
                <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 4, color: '#c084fc' }}>
                  Want YOUR face in the transformation?
                </p>
                <p style={{ fontSize: 12, color: '#64748b', lineHeight: 1.7, margin: 0 }}>
                  Add a free <strong style={{ color: '#94a3b8' }}>fal.ai key</strong> to get
                  InstantID face-preserving generation — your actual face on the transformed body.<br />
                  <strong style={{ color: '#a855f7' }}>fal.ai/dashboard/keys</strong>
                  {' '}→ free account → $10 credit, no card needed.<br />
                  Paste the key as <code style={{ fontSize: 11, background: 'rgba(255,255,255,0.08)',
                    padding: '1px 5px', borderRadius: 4, color: '#c084fc' }}>VITE_FAL_KEY</code> in <code
                    style={{ fontSize: 11, background: 'rgba(255,255,255,0.08)',
                    padding: '1px 5px', borderRadius: 4, color: '#c084fc' }}>.env</code>
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Realistic Timeline */}
        <motion.div className="glass" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.25 }}
          style={{ borderRadius: 20, padding: '20px', marginBottom: 16 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Realistic Timeline</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {TIMELINE.map(({ label, pct, desc }) => (
              <div key={label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: '#c084fc' }}>{label}</span>
                  <span style={{ fontSize: 12, color: '#64748b' }}>{pct}% there</span>
                </div>
                <div style={{ height: 5, background: 'rgba(255,255,255,0.06)', borderRadius: 3, marginBottom: 5 }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }}
                    transition={{ duration: 1, delay: 0.4 }}
                    style={{ height: '100%', background: 'linear-gradient(90deg, #a855f7, #06b6d4)', borderRadius: 3 }} />
                </div>
                <p style={{ fontSize: 12, color: '#64748b', margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <p style={{ fontSize: 11, color: '#475569', textAlign: 'center', marginBottom: 20, lineHeight: 1.7 }}>
          Results vary based on consistency, genetics, nutrition, and lifestyle.
          AI-generated images are for motivation only and do not guarantee specific results.
        </p>

        <motion.button className="btn-primary" initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.35 }}
          onClick={() => navigate('/dashboard')}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          View My Full Plan <ChevronRight size={18} />
        </motion.button>

      </div>
    </motion.div>
  )
}
