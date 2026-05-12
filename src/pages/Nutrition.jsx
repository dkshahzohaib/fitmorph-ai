import { useState } from 'react'
import { motion } from 'framer-motion'
import NavBar from '../components/NavBar'

const macros = { calories: 2400, protein: 180, carbs: 240, fat: 75 }
const consumed = { calories: 1640, protein: 122, carbs: 168, fat: 48 }

const meals = [
  {
    time: '7:00 AM', label: 'Breakfast', calories: 480,
    items: ['3 whole eggs + 2 egg whites', '80g oats with berries', '1 banana', 'Black coffee'],
    macros: { p: 36, c: 58, f: 14 },
  },
  {
    time: '10:00 AM', label: 'Snack', calories: 220,
    items: ['Greek yogurt (200g)', '1 tbsp honey', '10 almonds'],
    macros: { p: 22, c: 20, f: 8 },
  },
  {
    time: '1:00 PM', label: 'Lunch', calories: 590,
    items: ['150g grilled chicken breast', '150g brown rice', 'Mixed salad + olive oil dressing', '1 apple'],
    macros: { p: 42, c: 68, f: 12 },
  },
  {
    time: '4:00 PM', label: 'Pre-Workout', calories: 350,
    items: ['1 scoop whey protein', '1 large banana', '200ml oat milk'],
    macros: { p: 32, c: 42, f: 5 },
  },
  {
    time: '7:30 PM', label: 'Dinner', calories: 620,
    items: ['180g salmon fillet', '200g sweet potato', 'Steamed broccoli + asparagus', 'Lemon & herb seasoning'],
    macros: { p: 44, c: 52, f: 22 },
  },
  {
    time: '9:30 PM', label: 'Evening Snack', calories: 140,
    items: ['200g cottage cheese', '1 tsp peanut butter'],
    macros: { p: 24, c: 6, f: 4 },
  },
]

function MacroBar({ label, consumed, total, color }) {
  const pct = Math.min((consumed / total) * 100, 100)
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color }}>{label}</span>
        <span style={{ fontSize: 12, color: '#64748b' }}>{consumed}g / {total}g</span>
      </div>
      <div style={{ height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 3 }}>
        <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }}
          transition={{ duration: 1 }}
          style={{ height: '100%', background: color, borderRadius: 3 }} />
      </div>
    </div>
  )
}

export default function Nutrition() {
  const [expanded, setExpanded] = useState(null)
  const remaining = macros.calories - consumed.calories
  const waterGlasses = 5
  const waterTarget = 8

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', paddingBottom: 90 }}>
      <div style={{ padding: '48px 16px 20px',
        background: 'linear-gradient(180deg, rgba(6,182,212,0.1) 0%, transparent 100%)' }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>Nutrition Planner</h1>
        <p style={{ fontSize: 14, color: '#64748b' }}>Personalised daily meal plan</p>
      </div>

      <div style={{ padding: '0 16px', maxWidth: 600, margin: '0 auto' }}>
        {/* Calories ring */}
        <div className="glass" style={{ borderRadius: 20, padding: '20px', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ position: 'relative', width: 80, height: 80, flexShrink: 0 }}>
              <svg width="80" height="80" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                <motion.circle cx="40" cy="40" r="34" fill="none" stroke="#a855f7" strokeWidth="8"
                  strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 34}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 34 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 34 * (1 - consumed.calories / macros.calories) }}
                  transition={{ duration: 1.2 }}
                  style={{ transformOrigin: 'center', transform: 'rotate(-90deg)' }} />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 16, fontWeight: 800 }}>{consumed.calories}</span>
                <span style={{ fontSize: 9, color: '#64748b' }}>kcal</span>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Calories Today</div>
              <div style={{ display: 'flex', gap: 16 }}>
                <div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>Goal</div>
                  <div style={{ fontWeight: 700, color: '#a855f7' }}>{macros.calories}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>Eaten</div>
                  <div style={{ fontWeight: 700 }}>{consumed.calories}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>Left</div>
                  <div style={{ fontWeight: 700, color: '#06b6d4' }}>{remaining}</div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <MacroBar label="Protein" consumed={consumed.protein} total={macros.protein} color="#a855f7" />
            <MacroBar label="Carbs" consumed={consumed.carbs} total={macros.carbs} color="#06b6d4" />
            <MacroBar label="Fat" consumed={consumed.fat} total={macros.fat} color="#f59e0b" />
          </div>
        </div>

        {/* Water tracker */}
        <div className="glass" style={{ borderRadius: 16, padding: '16px 20px', marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ fontWeight: 700, fontSize: 15 }}>💧 Water Intake</div>
            <span style={{ fontSize: 13, color: '#06b6d4' }}>{waterGlasses}/{waterTarget} glasses</span>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {Array.from({ length: waterTarget }).map((_, i) => (
              <div key={i} style={{ flex: 1, height: 28, borderRadius: 6,
                background: i < waterGlasses ? '#06b6d4' : 'rgba(255,255,255,0.06)',
                transition: 'background 0.2s' }} />
            ))}
          </div>
        </div>

        {/* Meals */}
        <h3 style={{ fontSize: 13, fontWeight: 700, color: '#64748b', marginBottom: 12, letterSpacing: '0.06em' }}>
          MEAL PLAN
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {meals.map((meal, i) => {
            const open = expanded === i
            return (
              <motion.div key={meal.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }} className="glass"
                style={{ borderRadius: 14, overflow: 'hidden' }}>
                <div onClick={() => setExpanded(open ? null : i)}
                  style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between',
                    alignItems: 'center', cursor: 'pointer' }}>
                  <div>
                    <div style={{ fontSize: 11, color: '#64748b', marginBottom: 2 }}>{meal.time}</div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{meal.label}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, color: '#a855f7', fontSize: 16 }}>{meal.calories}</div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>kcal</div>
                  </div>
                </div>
                {open && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }}
                    style={{ padding: '0 16px 14px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {meal.items.map(item => (
                        <div key={item} style={{ fontSize: 14, color: '#94a3b8', display: 'flex', gap: 8 }}>
                          <span style={{ color: '#a855f7' }}>•</span> {item}
                        </div>
                      ))}
                    </div>
                    <div style={{ marginTop: 12, display: 'flex', gap: 12 }}>
                      {[['P', meal.macros.p, '#a855f7'], ['C', meal.macros.c, '#06b6d4'], ['F', meal.macros.f, '#f59e0b']].map(([k, v, c]) => (
                        <div key={k} style={{ fontSize: 12, color: '#64748b' }}>
                          <span style={{ color: c, fontWeight: 700 }}>{k}:</span> {v}g
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>

      <NavBar />
    </div>
  )
}
