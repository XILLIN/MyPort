<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { ArrowUp } from 'lucide-vue-next'
import StickyNav from '../components/StickyNav.vue'
import Hero from '../components/sections/Hero.vue'
import About from '../components/sections/About.vue'
import Experience from '../components/sections/Experience.vue'
import Projects from '../components/sections/Projects.vue'
import Skills from '../components/sections/Skills.vue'
import Certifications from '../components/sections/Certifications.vue'
import Contact from '../components/sections/Contact.vue'
import { useI18n } from '../composables/useI18n'
import { isReducedMotion, onMagneticMove, onMagneticLeave, playTactileSound } from '../composables/useTactile'

const { t, lang, setLang } = useI18n()

// Smooth desktop ambient cursor studio glow (lerped via rAF, pointer: fine only)
const ambientRef = ref(null)
const glowActive = ref(false)
let targetX = 0
let targetY = 0
let currX = 0
let currY = 0
let rafId = null

function tickGlow() {
  currX += (targetX - currX) * 0.12
  currY += (targetY - currY) * 0.12
  if (ambientRef.value) {
    ambientRef.value.style.setProperty('--cursor-x', `${currX.toFixed(1)}px`)
    ambientRef.value.style.setProperty('--cursor-y', `${currY.toFixed(1)}px`)
  }
  rafId = requestAnimationFrame(tickGlow)
}

function handlePointerMove(e) {
  if (e.pointerType !== 'mouse' || isReducedMotion()) return
  targetX = e.clientX
  targetY = e.clientY
  if (!glowActive.value) {
    currX = targetX
    currY = targetY
    glowActive.value = true
    if (!rafId) rafId = requestAnimationFrame(tickGlow)
  }
}

function handlePointerLeave() {
  glowActive.value = false
  if (rafId) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
}

onMounted(() => {
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerleave', handlePointerLeave)
  }
})

onUnmounted(() => {
  window.removeEventListener('pointermove', handlePointerMove)
  document.removeEventListener('pointerleave', handlePointerLeave)
  if (rafId) cancelAnimationFrame(rafId)
})

function scrollToTop() {
  playTactileSound('click')
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function toggleLanguage() {
  playTactileSound('click')
  setLang(lang.value === 'en' ? 'th' : 'en')
}
</script>

<template>
  <div class="relative min-h-screen bg-[#0a0a0a] text-cream font-hn">
    <!-- Subtle Ambient Studio Cursor Halo (Desktop mouse only) -->
    <div
      ref="ambientRef"
      aria-hidden="true"
      class="ambient-cursor pointer-events-none fixed inset-0 z-[1] transition-opacity duration-500"
      :class="glowActive ? 'opacity-100' : 'opacity-0'"
    />

    <!-- Minimal sticky bar appears only after scrolling past the 100dvh hero -->
    <StickyNav />

    <main class="relative z-[2]">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Certifications />
      <Contact />
    </main>

    <!-- Editorial Site Footer -->
    <footer class="relative z-[2] pb-12 pt-4 font-hn text-cream">
      <div class="editorial-shell">
        <div class="h-0.5 w-full bg-cream mb-8" />

        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6 text-xs sm:text-sm">
          <div class="space-y-1">
            <p>{{ t.footer.left }}</p>
            <p class="font-mono text-xs text-cream/45">&copy; {{ new Date().getFullYear() }} {{ t.brand }}</p>
          </div>

          <div class="flex items-center gap-8">
            <button
              type="button"
              @click="toggleLanguage"
              @pointermove="onMagneticMove($event, 0.25)"
              @pointerleave="onMagneticLeave"
              class="magnetic-el cursor-pointer font-mono text-xs uppercase tracking-[0.18em] text-cream/60 transition-colors duration-300 hover:text-cream"
            >
              {{ lang === 'en' ? 'EN / TH' : 'TH / EN' }}
            </button>

            <button
              type="button"
              @click="scrollToTop"
              @pointermove="onMagneticMove($event, 0.25)"
              @pointerleave="onMagneticLeave"
              class="magnetic-el group inline-flex items-center gap-1.5 cursor-pointer text-cream transition-opacity duration-300 hover:opacity-75"
            >
              <span>{{ t.footer.backToTop }}</span>
              <ArrowUp
                :size="15"
                :stroke-width="1.5"
                class="transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.ambient-cursor {
  background: radial-gradient(
    520px circle at var(--cursor-x, 50%) var(--cursor-y, 50%),
    rgba(239, 238, 233, 0.045),
    rgba(239, 238, 233, 0.012) 45%,
    transparent 72%
  );
}

@media (prefers-reduced-motion: reduce), (pointer: coarse) {
  .ambient-cursor {
    display: none;
  }
}
</style>
