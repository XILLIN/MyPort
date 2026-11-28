import { ref } from 'vue'

let audioCtx = null
const soundEnabled = ref(true)

export function isReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function playTactileSound(kind = 'click') {
  if (!soundEnabled.value || typeof window === 'undefined') return
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    if (!audioCtx) audioCtx = new Ctx()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const now = audioCtx.currentTime

    if (kind === 'folder' || kind === 'paper') {
      const duration = kind === 'folder' ? 0.14 : 0.08
      const sampleRate = audioCtx.sampleRate
      const length = Math.floor(sampleRate * duration)
      const buffer = audioCtx.createBuffer(1, length, sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < length; i++) {
        const env = Math.sin((i / length) * Math.PI)
        data[i] = (Math.random() * 2 - 1) * env * 0.26
      }

      const src = audioCtx.createBufferSource()
      src.buffer = buffer

      const filter = audioCtx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.frequency.setValueAtTime(kind === 'folder' ? 1400 : 2100, now)
      filter.Q.setValueAtTime(1.1, now)

      const gain = audioCtx.createGain()
      gain.gain.setValueAtTime(kind === 'folder' ? 0.055 : 0.038, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

      src.connect(filter)
      filter.connect(gain)
      gain.connect(audioCtx.destination)
      src.start(now)
    } else if (kind === 'success') {
      const notes = [523.25, 659.25]
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator()
        const gain = audioCtx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, now + idx * 0.07)
        gain.gain.setValueAtTime(0.03, now + idx * 0.07)
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.16)
        osc.connect(gain)
        gain.connect(audioCtx.destination)
        osc.start(now + idx * 0.07)
        osc.stop(now + idx * 0.07 + 0.17)
      })
    } else {
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(520, now)
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.04)
      gain.gain.setValueAtTime(0.03, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start(now)
      osc.stop(now + 0.045)
    }
  } catch {
    // Ignore cleanly
  }
}

export function onTiltMove(e, maxDeg = 10) {
  if (isReducedMotion()) return
  const wrapper = e.currentTarget
  const card = wrapper.querySelector('.tilt-surface') || wrapper
  const r = wrapper.getBoundingClientRect()
  const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
  const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))
  wrapper.classList.add('is-hover')
  card.classList.add('is-tilting')
  card.style.setProperty('--tilt-ry', `${((px - 0.5) * maxDeg).toFixed(2)}deg`)
  card.style.setProperty('--tilt-rx', `${((0.5 - py) * maxDeg).toFixed(2)}deg`)
  card.style.setProperty('--tilt-gx', `${(px * 100).toFixed(1)}%`)
  card.style.setProperty('--tilt-gy', `${(py * 100).toFixed(1)}%`)
}

export function onTiltLeave(e) {
  const wrapper = e.currentTarget
  const card = wrapper.querySelector('.tilt-surface') || wrapper
  wrapper.classList.remove('is-hover')
  card.classList.remove('is-tilting')
  card.style.setProperty('--tilt-rx', '0deg')
  card.style.setProperty('--tilt-ry', '0deg')
}

export function onSpotlightMove(e) {
  if (isReducedMotion()) return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--spot-x', `${(e.clientX - r.left).toFixed(1)}px`)
  el.style.setProperty('--spot-y', `${(e.clientY - r.top).toFixed(1)}px`)
}

export function onMagneticMove(e, strength = 0.24) {
  if (isReducedMotion()) return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const dx = (e.clientX - (r.left + r.width / 2)) * strength
  const dy = (e.clientY - (r.top + r.height / 2)) * strength
  el.style.setProperty('--mag-x', `${dx.toFixed(1)}px`)
  el.style.setProperty('--mag-y', `${dy.toFixed(1)}px`)
}

export function onMagneticLeave(e) {
  const el = e.currentTarget
  el.style.setProperty('--mag-x', '0px')
  el.style.setProperty('--mag-y', '0px')
}

export function useTactile() {
  return {
    soundEnabled,
    playTactileSound,
    onTiltMove,
    onTiltLeave,
    onSpotlightMove,
    onMagneticMove,
    onMagneticLeave,
  }
}

