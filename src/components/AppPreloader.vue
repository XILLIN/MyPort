<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from '../composables/useI18n'

const emit = defineEmits(['ready', 'done'])

const { isTh } = useI18n()

const visible = ref(true)
const targetProgress = ref(0)
const displayProgress = ref(0)
const statusKey = ref('assets')

const checks = ref({
  bundle: false,
  assets: false,
  fonts: false,
  window: false,
})

let rafId = null
let safetyTimer = null
let finished = false

const baseUrl = import.meta.env.BASE_URL

const criticalImages = [
  `${baseUrl}Removal-963_20261126_113519_0000.png`,
  `${baseUrl}fivem-ghost-left.jpg`,
  `${baseUrl}fivem-ghost-right.jpg`,
  `${baseUrl}profile.jpg`,
  `${baseUrl}certificates/cyber_cert.jpg`,
  `${baseUrl}sac-architecture-blueprint.svg`,
]

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image()
    img.decoding = 'async'
    img.src = src

    const finish = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(resolve)
      } else {
        resolve()
      }
    }

    if (img.complete) {
      finish()
      return
    }
    img.onload = finish
    img.onerror = () => resolve()
  })
}

function waitForWindowLoad() {
  return new Promise((resolve) => {
    if (document.readyState === 'complete') {
      resolve()
      return
    }
    window.addEventListener('load', () => resolve(), { once: true })
  })
}

function waitForFonts() {
  if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
    return document.fonts.ready.catch(() => {})
  }
  return Promise.resolve()
}

function animateProgress() {
  const diff = targetProgress.value - displayProgress.value
  if (Math.abs(diff) < 0.35) {
    displayProgress.value = targetProgress.value
  } else {
    displayProgress.value += diff * 0.16
  }

  if (finished && displayProgress.value >= 99.6) {
    displayProgress.value = 100
    statusKey.value = 'ready'
    rafId = null

    // Mount the app behind the curtain, wait 2 paint frames, then lift curtain
    emit('ready')
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTimeout(() => {
          visible.value = false
          if (typeof document !== 'undefined') {
            document.body.style.overflow = ''
          }
          setTimeout(() => emit('done'), 460)
        }, 160)
      })
    })
    return
  }

  rafId = requestAnimationFrame(animateProgress)
}

function statusText() {
  if (isTh.value) {
    switch (statusKey.value) {
      case 'bundle':
        return 'กำลังโหลดโครงสร้างระบบ...'
      case 'assets':
        return 'กำลังโหลดภาพและทรัพยากรทั้งหมด...'
      case 'fonts':
        return 'กำลังเตรียมฟอนต์และหน้าแสดงผล...'
      default:
        return 'พร้อมใช้งาน'
    }
  }
  switch (statusKey.value) {
    case 'bundle':
      return 'LOADING APPLICATION BUNDLE...'
    case 'assets':
      return 'PRELOADING & DECODING VISUAL ASSETS...'
    case 'fonts':
      return 'PREPARING TYPOGRAPHY & RENDER...'
    default:
      return 'SYSTEM READY'
  }
}

onMounted(() => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = 'hidden'
  }

  rafId = requestAnimationFrame(animateProgress)

  // Total weighted steps: 6 images + bundle + fonts + window.load = 9 tasks
  const totalTasks = criticalImages.length + 3
  let completedTasks = 0

  const bump = () => {
    completedTasks += 1
    targetProgress.value = Math.min(100, Math.round((completedTasks / totalTasks) * 100))
  }

  // Safety fallback so a blocked/slow external resource never traps the user
  safetyTimer = setTimeout(() => {
    targetProgress.value = 100
    checks.value = { bundle: true, assets: true, fonts: true, window: true }
    finished = true
  }, 8000)

  const bundleTask = import('../views/Home.vue')
    .catch(() => {})
    .finally(() => {
      checks.value.bundle = true
      bump()
    })

  const imagesTask = Promise.all(
    criticalImages.map((src) => preloadImage(src).finally(bump))
  ).then(() => {
    checks.value.assets = true
    statusKey.value = 'fonts'
  })

  const fontsTask = waitForFonts().finally(() => {
    checks.value.fonts = true
    bump()
  })

  const windowTask = waitForWindowLoad().finally(() => {
    checks.value.window = true
    bump()
  })

  Promise.all([bundleTask, imagesTask, fontsTask, windowTask]).then(() => {
    clearTimeout(safetyTimer)
    targetProgress.value = 100
    finished = true
  })
})

onUnmounted(() => {
  if (rafId) cancelAnimationFrame(rafId)
  clearTimeout(safetyTimer)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <Transition name="preloader-curtain">
    <div
      v-if="visible"
      role="status"
      aria-live="polite"
      class="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0a0a0a] text-cream font-hn select-none overflow-hidden"
    >
      <!-- Subtle architectural grid matching Hero -->
      <div aria-hidden="true" class="preloader-grid pointer-events-none absolute inset-0" />

      <!-- Top Header -->
      <div class="relative z-10 editorial-shell pt-6 sm:pt-8 lg:pt-9 flex items-center justify-between">
        <span class="text-lg sm:text-xl font-medium tracking-tight text-cream">
          SynOrigin
        </span>
        <span class="font-mono text-xs tracking-[0.16em] text-cream-muted uppercase">
          BOOT // 2026
        </span>
      </div>

      <!-- Center Progress Readout -->
      <div class="relative z-10 editorial-shell flex flex-col items-center justify-center gap-6">
        <div class="w-full max-w-md space-y-5">
          <div class="flex items-baseline justify-between gap-4">
            <span class="font-mono text-xs tracking-[0.14em] text-cream-soft">
              {{ statusText() }}
            </span>
            <span class="font-mono text-3xl sm:text-4xl font-medium tabular-nums tracking-tight text-cream">
              {{ String(Math.round(displayProgress)).padStart(2, '0') }}%
            </span>
          </div>

          <!-- Hairline Progress Bar -->
          <div class="relative h-[2px] w-full bg-cream/15 overflow-hidden">
            <div
              class="h-full bg-cream transition-[width] duration-100 ease-out"
              :style="{ width: `${displayProgress}%` }"
            />
          </div>

          <!-- Subsystem Readiness Checklist -->
          <div class="grid grid-cols-4 gap-2 pt-1 font-mono text-[11px] tracking-[0.1em] uppercase">
            <div class="flex items-center gap-1.5" :class="checks.bundle ? 'text-cream' : 'text-cream-muted/50'">
              <span class="h-1.5 w-1.5 rounded-full" :class="checks.bundle ? 'bg-cream' : 'bg-cream/25'" />
              <span>APP</span>
            </div>
            <div class="flex items-center gap-1.5" :class="checks.assets ? 'text-cream' : 'text-cream-muted/50'">
              <span class="h-1.5 w-1.5 rounded-full" :class="checks.assets ? 'bg-cream' : 'bg-cream/25'" />
              <span>ASSETS</span>
            </div>
            <div class="flex items-center gap-1.5" :class="checks.fonts ? 'text-cream' : 'text-cream-muted/50'">
              <span class="h-1.5 w-1.5 rounded-full" :class="checks.fonts ? 'bg-cream' : 'bg-cream/25'" />
              <span>FONTS</span>
            </div>
            <div class="flex items-center gap-1.5" :class="checks.window ? 'text-cream' : 'text-cream-muted/50'">
              <span class="h-1.5 w-1.5 rounded-full" :class="checks.window ? 'bg-cream' : 'bg-cream/25'" />
              <span>DOM</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Rule -->
      <div class="relative z-10 editorial-shell pb-6 sm:pb-8">
        <div class="h-px w-full bg-cream/15 mb-4" />
        <div class="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-cream-muted uppercase">
          <span>CFX.RE · RUST · FULL-STACK</span>
          <span>SYN — ORIGIN</span>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.preloader-grid {
  background-image:
    linear-gradient(to right, rgba(245, 244, 239, 0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(245, 244, 239, 0.03) 1px, transparent 1px);
  background-size: 72px 72px;
  -webkit-mask-image: radial-gradient(ellipse 75% 70% at 50% 50%, #000 30%, transparent 100%);
  mask-image: radial-gradient(ellipse 75% 70% at 50% 50%, #000 30%, transparent 100%);
}

.preloader-curtain-leave-active {
  transition:
    opacity 420ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
}

.preloader-curtain-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

@media (prefers-reduced-motion: reduce) {
  .preloader-curtain-leave-active {
    transition: opacity 150ms ease;
  }
  .preloader-curtain-leave-to {
    transform: none;
  }
}
</style>

