import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Sparkles } from 'lucide-react'
import NavBar from '../components/NavBar'
import { useApp } from '../contexts/AppContext'

const quickPrompts = [
  "What should I eat today?",
  "How do I fix my squat form?",
  "I missed my workout, what now?",
  "Give me a motivation boost!",
]

const coachResponses = {
  "What should I eat today?": `Great question! Based on your goal and today's macros:

🥗 **Breakfast:** 3 eggs + oats + berries
🍗 **Lunch:** Chicken breast + brown rice + salad
🐟 **Dinner:** Salmon + sweet potato + greens

Aim for **180g protein, 240g carbs, 75g fat** — and don't skip your pre-workout banana! 💪`,

  "How do I fix my squat form?": `Here are the 3 most common fixes:

1. **Knees caving in?** → Push knees out actively, keep them over toes
2. **Heels lifting?** → Work on ankle mobility, use a slight wedge
3. **Good morning squat?** → Bar placement may be too high, or hip flexors are tight

Film yourself from the side to spot depth and spine position. Want a mobility routine for it?`,

  "I missed my workout, what now?": `No stress — one missed session won't derail you! Here's what to do:

✅ **Don't double up** tomorrow — overtraining causes injury
✅ **Stay on schedule** — just skip it and continue normally
✅ **Identify the block** — was it time, energy, or motivation?

Consistency beats perfection. You're still in this! 💪`,

  "Give me a motivation boost!": `You started this journey for a reason — remember that feeling?

Every single workout, every clean meal, every glass of water compounds into something extraordinary. The person you're becoming isn't built in a single session — it's built in the quiet moments when you CHOOSE to show up.

You have what it takes. Now go earn it. 🔥`,
}

function getResponse(text) {
  const key = Object.keys(coachResponses).find(k => k.toLowerCase() === text.toLowerCase())
  if (key) return coachResponses[key]
  return `I'm your AI fitness coach! I can help with:

• **Workout advice** — form, programming, modifications
• **Nutrition guidance** — meal timing, macros, supplements
• **Motivation** — accountability, mindset, habit building
• **Recovery** — sleep, rest days, injury prevention

What would you like to work on today?`
}

export default function CoachChat() {
  const { profile } = useApp()
  const [messages, setMessages] = useState([
    {
      role: 'coach',
      text: `Hey ${profile.name || 'Champion'}! 👋 I'm your AI fitness coach. I'm here 24/7 to help you hit your goals. What's on your mind?`,
    },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  function send(text) {
    const msg = text || input.trim()
    if (!msg) return
    setInput('')
    setMessages(prev => [...prev, { role: 'user', text: msg }])
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages(prev => [...prev, { role: 'coach', text: getResponse(msg) }])
    }, 1200)
  }

  function renderText(text) {
    return text.split('\n').map((line, i) => {
      const formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      return <p key={i} style={{ margin: '2px 0', lineHeight: 1.6 }}
        dangerouslySetInnerHTML={{ __html: formatted }} />
    })
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ padding: '48px 16px 16px',
        background: 'linear-gradient(180deg, rgba(16,185,129,0.1) 0%, transparent 100%)',
        flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%',
            background: 'linear-gradient(135deg, #a855f7, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles size={20} color="white" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>AI Fitness Coach</div>
            <div style={{ fontSize: 12, color: '#22c55e', display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e',
                display: 'inline-block' }} />
              Always online
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px 16px' }}>
        <AnimatePresence>
          {messages.map((msg, i) => {
            const isCoach = msg.role === 'coach'
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', justifyContent: isCoach ? 'flex-start' : 'flex-end',
                  marginBottom: 12 }}>
                <div style={{
                  maxWidth: '82%',
                  background: isCoach ? 'rgba(255,255,255,0.06)' : 'linear-gradient(135deg, #a855f7, #7c3aed)',
                  borderRadius: isCoach ? '4px 16px 16px 16px' : '16px 4px 16px 16px',
                  padding: '12px 16px',
                  fontSize: 14,
                  color: '#f1f5f9',
                  border: isCoach ? '1px solid rgba(255,255,255,0.08)' : 'none',
                }}>
                  {renderText(msg.text)}
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>

        {typing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            style={{ display: 'flex', gap: 5, padding: '12px 16px',
              background: 'rgba(255,255,255,0.06)', borderRadius: '4px 16px 16px 16px',
              width: 'fit-content', marginBottom: 12 }}>
            {[0, 1, 2].map(i => (
              <motion.div key={i} animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, delay: i * 0.15, duration: 0.6 }}
                style={{ width: 7, height: 7, borderRadius: '50%', background: '#a855f7' }} />
            ))}
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      <div style={{ padding: '0 16px 8px', display: 'flex', gap: 8, overflowX: 'auto', flexShrink: 0 }}>
        {quickPrompts.map(p => (
          <button key={p} onClick={() => send(p)}
            style={{ flexShrink: 0, background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.25)',
              borderRadius: 20, padding: '6px 12px', fontSize: 12, color: '#c084fc', cursor: 'pointer',
              whiteSpace: 'nowrap' }}>
            {p}
          </button>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding: '8px 16px 90px', display: 'flex', gap: 10, flexShrink: 0,
        borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <input value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Ask your AI coach anything..."
          style={{ flex: 1, borderRadius: 12, padding: '12px 16px', fontSize: 14 }} />
        <button onClick={() => send()}
          style={{ width: 46, height: 46, borderRadius: 12, border: 'none', cursor: 'pointer',
            background: input.trim() ? 'linear-gradient(135deg, #a855f7, #7c3aed)' : 'rgba(255,255,255,0.06)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Send size={18} color={input.trim() ? 'white' : '#475569'} />
        </button>
      </div>

      <NavBar />
    </div>
  )
}
