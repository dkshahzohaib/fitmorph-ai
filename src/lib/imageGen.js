/**
 * FitMorph AI — Image Generation Pipeline
 *
 * Priority order:
 *  1. fal.ai InstantID  — face-preserving, ultra-realistic  (needs VITE_FAL_KEY)
 *  2. HuggingFace FLUX  — great quality, no face preserve   (needs VITE_HF_TOKEN)
 *  3. Pollinations Flux — always free, img src, no auth
 */

// ─── BMI → accurate body description ────────────────────────────────────────

function bmiDescription(weight, height) {
  const w = parseFloat(weight)
  const h = parseFloat(height) || 175
  if (!w) return null
  const bmi = w / ((h / 100) ** 2)

  if (bmi < 17)   return 'extremely underweight, very skinny, bony, no muscle mass, very thin arms and legs'
  if (bmi < 18.5) return 'underweight, slim skinny body, thin arms, flat stomach'
  if (bmi < 22)   return 'slim lean body, healthy weight, flat stomach'
  if (bmi < 25)   return 'average normal weight body, slightly muscular build'
  if (bmi < 28)   return 'slightly overweight, soft body, small visible belly, chubby'
  if (bmi < 32)   return 'overweight body, chubby, round soft belly, fat arms and thighs, heavyset'
  if (bmi < 37)   return 'obese body, large round belly, fat arms, thick thighs, double chin, very heavy'
  if (bmi < 42)   return 'severely obese, enormous belly, very fat body, very thick arms and legs, multiple chins'
  return 'morbidly obese, extremely large body, massive belly hanging down, extremely fat, very heavy set'
}

function bmiNegative(weight, height) {
  const w = parseFloat(weight)
  const h = parseFloat(height) || 175
  if (!w) return ''
  const bmi = w / ((h / 100) ** 2)
  if (bmi >= 28) return 'muscular, athletic, lean, fit, toned, abs, six pack, slim, skinny, ripped'
  if (bmi < 22)  return 'fat, obese, overweight, chubby, belly, muscular, bulky'
  return ''
}

const GOAL_NEGATIVE = 'fat, obese, overweight, chubby, belly fat, flabby, heavyset, double chin'

const GOAL_MAP = {
  lean:          'lean athletic physique, visible muscle definition, low body fat, toned body, flat stomach',
  muscular:      'very muscular bodybuilder physique, large defined muscles, wide chest, big arms',
  'weight-loss': 'slim transformed body, dramatic weight loss result, flat stomach, confident posture',
  abs:           'shredded six pack abs, ripped core, very low body fat, defined abdominals',
  bulk:          'massive powerful frame, thick muscular build, huge arms, broad shoulders',
  model:         'aesthetic model physique, perfect symmetry, lean muscular GQ fitness model body',
}

// ─── Prompt builders ─────────────────────────────────────────────────────────

const GW = g => g === 'Male' ? 'man' : g === 'Female' ? 'woman' : 'person'

export function buildBeforePrompt(profile, appearance) {
  const { age = 25, gender, weight, height } = profile
  const physique = bmiDescription(weight, height)
  return [
    'realistic full body fitness photo',
    `${age} year old ${GW(gender)}`,
    physique || '',
    appearance || '',
    'standing in gym, athletic wear, mirror selfie',
    'natural gym lighting, photorealistic, DSLR',
  ].filter(Boolean).join(', ')
}

export function buildBeforeNegative(profile) {
  const base = 'cartoon, anime, drawing, blurry, distorted, nsfw, watermark, text'
  const bmiNeg = bmiNegative(profile.weight, profile.height)
  return bmiNeg ? `${base}, ${bmiNeg}` : base
}

export function buildAfterPrompt(profile, appearance) {
  const { age = 25, gender, goal = 'lean', targetWeight } = profile
  const goalPhrase = GOAL_MAP[goal] ?? `${goal} transformation physique`
  return [
    'professional fitness photoshoot, dramatic transformation result',
    `${age} year old ${GW(gender)}`,
    goalPhrase,
    targetWeight ? `${targetWeight}kg` : '',
    appearance ? `same person — ${appearance}` : '',
    'cinematic studio lighting, fitness magazine, photorealistic, 8k',
  ].filter(Boolean).join(', ')
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Resize + convert any image File → JPEG Blob for API compatibility */
async function toJpeg(file, maxPx = 512) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const src = URL.createObjectURL(file)
    img.onload = () => {
      URL.revokeObjectURL(src)
      let { naturalWidth: w, naturalHeight: h } = img
      if (w > maxPx || h > maxPx) {
        if (w > h) { h = Math.round(h * maxPx / w); w = maxPx }
        else       { w = Math.round(w * maxPx / h); h = maxPx }
      }
      const c = document.createElement('canvas')
      c.width = w; c.height = h
      c.getContext('2d').drawImage(img, 0, 0, w, h)
      c.toBlob(b => b ? resolve(b) : reject(new Error('toBlob failed')), 'image/jpeg', 0.92)
    }
    img.onerror = reject
    img.src = src
  })
}

async function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(r.result) // data:image/jpeg;base64,...
    r.onerror = reject
    r.readAsDataURL(blob)
  })
}

// ─── BLIP selfie analysis (HuggingFace, free) ────────────────────────────────

export async function analysePhoto(imageFile, hfToken) {
  if (!hfToken || !imageFile) return null
  console.log('[FitMorph] 🔍 BLIP: analysing selfie…')
  try {
    const jpeg = await toJpeg(imageFile, 512)
    const res  = await fetch(
      'https://router.huggingface.co/hf-inference/models/Salesforce/blip-image-captioning-large',
      { method: 'POST', headers: { Authorization: `Bearer ${hfToken}` }, body: jpeg }
    )
    if (!res.ok) { console.warn('[FitMorph] BLIP error', res.status); return null }
    const data    = await res.json()
    const caption = (data[0]?.generated_text || '').replace(/^a photo of /i, '').trim()
    console.log('[FitMorph] ✅ BLIP:', caption)
    return caption || null
  } catch (e) {
    console.warn('[FitMorph] BLIP failed (non-fatal):', e.message)
    return null
  }
}

// ─── fal.ai InstantID — face-preserving realistic generation ─────────────────

async function falUploadImage(jpeg, falKey) {
  const res = await fetch('https://fal.run/files/upload?file_name=selfie.jpg', {
    method:  'POST',
    headers: { Authorization: `Key ${falKey}`, 'Content-Type': 'image/jpeg' },
    body:    jpeg,
  })
  if (!res.ok) throw new Error(`fal upload ${res.status}: ${await res.text()}`)
  const { url } = await res.json()
  console.log('[FitMorph] ✅ fal.ai: selfie uploaded →', url)
  return url
}

async function falPoll(endpoint, requestId, falKey, maxWaitMs = 120_000) {
  const start = Date.now()
  while (Date.now() - start < maxWaitMs) {
    await new Promise(r => setTimeout(r, 3000))
    const res    = await fetch(`https://queue.fal.run/${endpoint}/requests/${requestId}/status`, {
      headers: { Authorization: `Key ${falKey}` },
    })
    const status = await res.json()
    console.log('[FitMorph] fal.ai status:', status.status)
    if (status.status === 'COMPLETED') {
      const out = await fetch(`https://queue.fal.run/${endpoint}/requests/${requestId}`, {
        headers: { Authorization: `Key ${falKey}` },
      })
      return await out.json()
    }
    if (status.status === 'FAILED') throw new Error('fal.ai job failed: ' + JSON.stringify(status))
  }
  throw new Error('fal.ai timed out after 120s')
}

async function generateWithFal(label, prompt, negativePrompt, faceImageUrl, falKey) {
  console.log(`[FitMorph] 🎭 fal.ai InstantID — ${label}`)
  const endpoint = 'fal-ai/instantid'
  const res = await fetch(`https://queue.fal.run/${endpoint}`, {
    method:  'POST',
    headers: { Authorization: `Key ${falKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      face_image_url:               faceImageUrl,
      prompt:                       prompt,
      negative_prompt:              negativePrompt,
      guidance_scale:               6,
      ip_adapter_scale:             0.8,
      controlnet_conditioning_scale: 0.8,
      num_inference_steps:          30,
      image_size:                   { width: 512, height: 768 },
      enable_safety_checker:        false,
    }),
  })
  if (!res.ok) throw new Error(`fal queue ${res.status}: ${await res.text()}`)
  const { request_id } = await res.json()
  console.log('[FitMorph] fal.ai request_id:', request_id)
  const result = await falPoll(endpoint, request_id, falKey)
  const imageUrl = result?.images?.[0]?.url
  if (!imageUrl) throw new Error('fal.ai: no image in response')
  console.log('[FitMorph] ✅ fal.ai image ready:', imageUrl.slice(0, 60))
  return { url: imageUrl, source: 'fal.ai InstantID' }
}

// ─── HuggingFace FLUX fallback ───────────────────────────────────────────────

const HF_MODELS = [
  {
    endpoint: 'https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell',
    body: p => ({ inputs: p, parameters: { num_inference_steps: 4 } }),
  },
  {
    endpoint: 'https://router.huggingface.co/hf-inference/models/stabilityai/stable-diffusion-xl-base-1.0',
    body: (p, neg) => ({
      inputs: p,
      parameters: { negative_prompt: neg, num_inference_steps: 25, guidance_scale: 7 },
    }),
  },
]

async function generateWithHF(label, prompt, negativePrompt, hfToken) {
  for (const [i, model] of HF_MODELS.entries()) {
    const name = model.endpoint.split('/').pop()
    console.log(`[FitMorph] 🤖 HF model ${i + 1}/${HF_MODELS.length}: ${name} — ${label}`)
    try {
      const res = await fetch(model.endpoint, {
        method:  'POST',
        headers: { Authorization: `Bearer ${hfToken}`, 'Content-Type': 'application/json' },
        body:    JSON.stringify(model.body(prompt, negativePrompt)),
      })
      if (res.status === 503) {
        const json = await res.json().catch(() => ({}))
        const wait = Math.min((json.estimated_time ?? 30) * 1000, 40_000)
        console.log(`[FitMorph] ⏳ ${name} loading, waiting ${Math.round(wait / 1000)}s…`)
        await new Promise(r => setTimeout(r, wait))
        // retry same model once
        const res2 = await fetch(model.endpoint, {
          method:  'POST',
          headers: { Authorization: `Bearer ${hfToken}`, 'Content-Type': 'application/json' },
          body:    JSON.stringify(model.body(prompt, negativePrompt)),
        })
        if (!res2.ok) throw new Error(`HF retry ${res2.status}`)
        const blob = await res2.blob()
        if (blob.size < 500) throw new Error('Empty blob on retry')
        console.log(`[FitMorph] ✅ HF ${name} ready (${(blob.size/1024).toFixed(0)}KB)`)
        return { url: URL.createObjectURL(blob), source: `HuggingFace (${name})` }
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text().catch(() => '')}`)
      const blob = await res.blob()
      if (blob.size < 500) throw new Error('Empty blob')
      console.log(`[FitMorph] ✅ HF ${name} ready (${(blob.size/1024).toFixed(0)}KB)`)
      return { url: URL.createObjectURL(blob), source: `HuggingFace (${name})` }
    } catch (e) {
      console.warn(`[FitMorph] HF ${name} failed:`, e.message)
    }
  }
  throw new Error('All HF models failed')
}

// ─── Pollinations last-resort fallback ───────────────────────────────────────
// NOTE: Pollinations blocks fetch() — must use as <img src> in the component

export function pollinationsUrl(prompt, seed) {
  const s    = seed ?? (Math.random() * 99999 | 0)
  const safe = prompt.length > 380 ? prompt.slice(0, 380) : prompt
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(safe)}?width=512&height=768&seed=${s}&model=flux&nologo=true`
}

// ─── Main orchestrator ────────────────────────────────────────────────────────

export async function runTransformationPipeline(profile, { onStep } = {}) {
  const falKey  = import.meta.env.VITE_FAL_KEY  || null
  const hfToken = import.meta.env.VITE_HF_TOKEN || null

  console.log('[FitMorph] 🚀 Pipeline start')
  console.log('[FitMorph]   fal.ai:', falKey  ? '✅' : '❌ (not set)')
  console.log('[FitMorph]   HF:    ', hfToken ? '✅' : '❌ (not set)')

  // Step 1 — analyse selfie
  onStep?.('Analysing your selfie…')
  const appearance = await analysePhoto(profile.photo, hfToken)

  // Step 2 — build prompts with accurate BMI-based descriptions
  onStep?.('Building personalised prompts…')
  const beforePrompt = buildBeforePrompt(profile, appearance)
  const afterPrompt  = buildAfterPrompt(profile, appearance)
  const beforeNeg    = buildBeforeNegative(profile)

  const bmi = profile.weight && profile.height
    ? (parseFloat(profile.weight) / ((parseFloat(profile.height) / 100) ** 2)).toFixed(1)
    : null

  console.log('[FitMorph] BMI:', bmi)
  console.log('[FitMorph] BEFORE prompt:', beforePrompt)
  console.log('[FitMorph] BEFORE negative:', beforeNeg)
  console.log('[FitMorph] AFTER prompt:', afterPrompt)

  // Step 3 — generate images
  onStep?.('Generating your before & after images…')

  // fal.ai path — uploads selfie, preserves your face in both images
  if (falKey && profile.photo) {
    try {
      onStep?.('Uploading selfie to fal.ai…')
      const jpeg       = await toJpeg(profile.photo, 512)
      const faceImgUrl = await falUploadImage(jpeg, falKey)

      onStep?.('Generating with face preservation…')
      const [beforeResult, afterResult] = await Promise.all([
        generateWithFal('BEFORE', beforePrompt, beforeNeg, faceImgUrl, falKey),
        generateWithFal('AFTER',  afterPrompt,  GOAL_NEGATIVE, faceImgUrl, falKey),
      ])
      console.log('[FitMorph] 🎉 fal.ai complete!')
      return { beforeUrl: beforeResult.url, afterUrl: afterResult.url,
               beforePrompt, afterPrompt, appearance, source: 'fal.ai InstantID' }
    } catch (e) {
      console.warn('[FitMorph] fal.ai failed, trying HF:', e.message)
    }
  }

  // HuggingFace path
  if (hfToken) {
    try {
      const [beforeResult, afterResult] = await Promise.all([
        generateWithHF('BEFORE', beforePrompt, beforeNeg,       hfToken),
        generateWithHF('AFTER',  afterPrompt,  GOAL_NEGATIVE,   hfToken),
      ])
      console.log('[FitMorph] 🎉 HuggingFace complete!')
      return { beforeUrl: beforeResult.url, afterUrl: afterResult.url,
               beforePrompt, afterPrompt, appearance, source: beforeResult.source }
    } catch (e) {
      console.warn('[FitMorph] HF failed, using Pollinations:', e.message)
    }
  }

  // Pollinations fallback — URL only, <img src> loads it
  console.log('[FitMorph] 🌸 Using Pollinations (img src fallback)')
  return {
    beforeUrl:    pollinationsUrl(beforePrompt, 1001),
    afterUrl:     pollinationsUrl(afterPrompt,  2002),
    beforePrompt,
    afterPrompt,
    appearance,
    source:       'Pollinations (Flux)',
  }
}
