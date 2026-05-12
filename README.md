<div align="center">

# 🏋️ FitMorph AI

### *See Your Transformation Before It Happens*

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![fal.ai](https://img.shields.io/badge/fal.ai-InstantID-a855f7?style=for-the-badge)](https://fal.ai)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<br/>

> Upload your selfie → enter your stats → watch AI generate your **before & after** fitness transformation with your actual face preserved.

<br/>

![FitMorph AI Banner](https://image.pollinations.ai/prompt/dark%20glassmorphism%20fitness%20app%20UI%20before%20after%20transformation%20purple%20neon%20glow%20cinematic?width=900&height=400&seed=42&model=flux&nologo=true)

</div>

---

## ✨ What Makes FitMorph Special

| Feature | Description |
|---|---|
| 🤳 **Face Preservation** | Uses fal.ai InstantID to keep *your actual face* in both generated images |
| 📊 **BMI-Accurate Bodies** | Your current weight generates a realistic body — 130 kg looks 130 kg |
| 🧠 **Smart Selfie Analysis** | BLIP AI reads your photo for skin tone, hair colour, clothing style |
| 🎯 **Goal-Specific Results** | Lean / Muscular / Weight Loss / Abs / Bulk / Model physiques |
| 🆓 **Always Generates** | 3-tier fallback: fal.ai → HuggingFace → Pollinations (no keys needed) |
| 🌙 **Premium Dark UI** | Glassmorphism + purple accent, 10 fully animated pages |
| 📱 **Mobile First** | Designed for phones, works beautifully on desktop |

---

## 🤖 AI Generation Pipeline

```
Your Selfie
    │
    ▼
┌─────────────────────────────────────────────────┐
│  BLIP Image Captioning (HuggingFace)            │
│  "25 year old man, brown hair, white t-shirt"   │
└─────────────────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────────────────┐
│  BMI Calculator                                 │
│  130 kg / 178 cm → BMI 41 →                    │
│  "severely obese, enormous belly, very fat"     │
└─────────────────────────────────────────────────┘
    │
    ├──── TIER 1: fal.ai InstantID ──────────────────┐
    │     Face-preserving, ultra-realistic            │
    │     Polls queue until complete                  │
    │                                                 │
    ├──── TIER 2: HuggingFace FLUX ─────────────────┤
    │     FLUX.1-schnell → SDXL fallback             │
    │                                                 │
    └──── TIER 3: Pollinations (always free) ────────┘
                  <img src> bypasses Turnstile

          ✅ BEFORE image       ✅ AFTER image
         (current physique)   (your goal physique)
```

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/dkshahzohaib/fitmorph-ai.git
cd fitmorph-ai
npm install
```

### 2. Add Your API Keys

```bash
cp .env.example .env
```

Edit `.env`:

```env
VITE_HF_TOKEN=hf_your_token_here
VITE_FAL_KEY=your-fal-key-here
```

### 3. Run

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 🔑 Getting Free API Keys

### HuggingFace Token — Required for BLIP + FLUX
1. Sign up free at [huggingface.co](https://huggingface.co)
2. Go to **Settings → Access Tokens**
3. Create a token with **Read** permission
4. Paste as `VITE_HF_TOKEN`

> Free tier includes FLUX.1-schnell and BLIP captioning

### fal.ai Key — Best Quality (Face Preservation)
1. Sign up free at [fal.ai](https://fal.ai)
2. Go to **Dashboard → API Keys**
3. Create a key and paste as `VITE_FAL_KEY`
4. Add $5 credits for ~50 generations

> Without fal.ai key the app still works — it falls back to HuggingFace or Pollinations

---

## 🎨 Pages & Flow

```
Landing Page → Onboarding (age/gender/height/weight) → Upload Selfie
     → Goal Selection → ⚡ AI Generation → Results (Before/After)
          → Dashboard → Workouts → Nutrition → Coach Chat → Progress
```

---

## 🛠 Tech Stack

| Category | Technology |
|---|---|
| **Framework** | React 19 + Vite 8 |
| **Styling** | Tailwind CSS v4 + custom glassmorphism |
| **Animations** | Framer Motion |
| **Routing** | React Router v7 |
| **AI — Face Preserve** | fal.ai InstantID |
| **AI — Image Gen** | HuggingFace FLUX.1-schnell / SDXL |
| **AI — Vision** | Salesforce BLIP (image captioning) |
| **Fallback** | Pollinations.ai (zero auth) |
| **State** | React Context API |

---

## 📁 Project Structure

```
fitmorph-ai/
├── src/
│   ├── pages/
│   │   ├── Landing.jsx          # Hero page
│   │   ├── Onboarding.jsx       # Stats collection
│   │   ├── UploadPhoto.jsx      # Selfie capture
│   │   ├── GoalSelection.jsx    # Transformation goal
│   │   ├── TransformationResult.jsx  # ⚡ AI generation
│   │   ├── Dashboard.jsx        # Overview + stats
│   │   ├── Workout.jsx          # Training plans
│   │   ├── Nutrition.jsx        # Meal guidance
│   │   ├── CoachChat.jsx        # AI coach
│   │   └── Progress.jsx         # Track results
│   ├── lib/
│   │   └── imageGen.js          # 🧠 Core AI pipeline
│   ├── contexts/
│   │   └── AppContext.jsx       # Global state
│   └── components/
│       └── NavBar.jsx           # Bottom navigation
├── .env.example                 # Safe key template
├── .env                         # 🔒 GITIGNORED — your keys
└── README.md
```

---

## 🔒 Security & Privacy

- ✅ **API keys are never committed** — `.env` is in `.gitignore`
- ✅ **No backend server** — all API calls from the browser
- ✅ **No data stored** — your selfie stays in memory only, never uploaded to any server except the AI API during generation
- ✅ **Use `.env.example`** as a template — never share your `.env` file

---

## 🗺 Roadmap

- [ ] Save transformation history to localStorage
- [ ] Share results as downloadable image card
- [ ] Multiple transformation goals simultaneously
- [ ] Video transformation animation
- [ ] PWA support (install on home screen)
- [ ] Dark / light mode toggle

---

## ⚠️ Disclaimer

FitMorph AI generates **AI-visualised** body transformations for motivation purposes only. Results are simulated and do not represent guaranteed fitness outcomes. Always consult a healthcare professional before starting any fitness programme.

---

<div align="center">

Built with 💜 using React, fal.ai, and HuggingFace

**[⭐ Star this repo](https://github.com/dkshahzohaib/fitmorph-ai)** if you found it useful!

</div>
