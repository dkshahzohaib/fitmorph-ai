import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Upload, Camera, ChevronRight, ChevronLeft, CheckCircle } from 'lucide-react'
import { useApp } from '../contexts/AppContext'

const tips = [
  'Face clearly visible',
  'Good lighting',
  'Neutral background',
  'Front-facing photo',
]

export default function UploadPhoto() {
  const navigate = useNavigate()
  const { updateProfile } = useApp()
  const inputRef = useRef(null)
  const [preview, setPreview] = useState(null)
  const [dragging, setDragging] = useState(false)

  function handleFile(file) {
    if (!file || !file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    setPreview(url)
    updateProfile({ photo: file, photoUrl: url })
  }

  function onDrop(e) {
    e.preventDefault()
    setDragging(false)
    handleFile(e.dataTransfer.files[0])
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', padding: '24px' }}>

      <div style={{ position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: 600, height: 400, background: 'radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)',
        pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 440, position: 'relative', zIndex: 1 }}>
        <button onClick={() => navigate('/onboarding')}
          style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 4, fontSize: 14, marginBottom: 24, padding: 0 }}>
          <ChevronLeft size={18} /> Back
        </button>

        <h2 style={{ fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Upload Your Photo</h2>
        <p style={{ fontSize: 15, color: '#94a3b8', marginBottom: 28 }}>
          Our AI will analyse your physique and generate your transformation preview.
        </p>

        {/* Drop zone */}
        <motion.div
          className="glass"
          onClick={() => inputRef.current?.click()}
          onDragOver={e => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          animate={{ borderColor: dragging ? '#a855f7' : 'rgba(255,255,255,0.08)' }}
          style={{ borderRadius: 20, padding: 0, cursor: 'pointer', overflow: 'hidden',
            minHeight: 260, display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative', border: dragging ? '2px solid #a855f7' : '2px dashed rgba(168,85,247,0.3)',
            background: dragging ? 'rgba(168,85,247,0.08)' : 'rgba(255,255,255,0.02)' }}>
          {preview ? (
            <>
              <img src={preview} alt="Preview" style={{ width: '100%', height: 280, objectFit: 'cover' }} />
              <div style={{ position: 'absolute', top: 12, right: 12, background: '#22c55e',
                borderRadius: '50%', padding: 4 }}>
                <CheckCircle size={20} color="white" />
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '40px 24px' }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', margin: '0 auto 16px',
                background: 'rgba(168,85,247,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Upload size={28} color="#a855f7" />
              </div>
              <p style={{ fontWeight: 600, fontSize: 16, marginBottom: 6 }}>Drag & drop or tap to upload</p>
              <p style={{ fontSize: 13, color: '#64748b' }}>JPG, PNG, WEBP supported</p>
            </div>
          )}
          <input ref={inputRef} type="file" accept="image/*" capture="user"
            style={{ display: 'none' }} onChange={e => handleFile(e.target.files[0])} />
        </motion.div>

        {/* Tips */}
        <div style={{ marginTop: 20, marginBottom: 28 }}>
          <p style={{ fontSize: 13, color: '#64748b', marginBottom: 10 }}>Photo tips for best results:</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {tips.map(t => (
              <div key={t} style={{ background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.2)',
                borderRadius: 8, padding: '4px 10px', fontSize: 12, color: '#c084fc' }}>{t}</div>
            ))}
          </div>
        </div>

        <button className="btn-primary" disabled={!preview} onClick={() => navigate('/goals')}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          {preview ? 'Choose My Goal' : 'Upload a photo to continue'}
          {preview && <ChevronRight size={18} />}
        </button>

        <button onClick={() => navigate('/goals')}
          style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer',
            width: '100%', marginTop: 14, fontSize: 14, textDecoration: 'underline' }}>
          Skip for now
        </button>
      </div>
    </div>
  )
}
