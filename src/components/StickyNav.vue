<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useI18n } from '../composables/useI18n'
import { onMagneticMove, onMagneticLeave, playTactileSound } from '../composables/useTactile'

const { t, lang, setLang } = useI18n()

const visible = ref(false)
const activeSection = ref('about')
const scrollProgress = ref(0)

const navRef = ref(null)
const pillRef = ref(null)
const linkRefs = ref({})

const sections = [
  { id: 'about', key: 'story', num: '01' },
  { id: 'experience', key: 'experience', num: '02' },
  { id: 'projects', key: 'work', num: '03' },
  { id: 'skills', key: 'skills', num: '04' },
  { id: 'contact', key: 'message', num: '06' },
]

let rafId = null

function setLinkRef(id, el) {
  if (el) linkRefs.value[id] = el
}

function positionPill(animate = true) {
  const pill = pillRef.value
  const activeEl = linkRefs.value[activeSection.value]
  if (!pill || !activeEl) return

  const left = activeEl.offsetLeft
  const width = activeEl.offsetWidth

  if (!animate) {
    const prev = pill.style.transition
    pill.style.transition = 'none'
    pill.style.transform = `translateX(${left}px)`
    pill.style.width = `${width}px`
    void pill.offsetWidth
    pill.style.transition = prev
  } else {
    pill.style.transform = `translateX(${left}px)`
    pill.style.width = `${width}px`
  }
}

watch(activeSection, () => {
  nextTick(() => positionPill(true))
})

watch(lang, () => {
  nextTick(() => positionPill(false))
})

function updateScroll() {
  const scrollY = window.scrollY
  const threshold = window.innerHeight * 0.82
  visible.value = scrollY > threshold

  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0

  const trigger = window.innerHeight * 0.35
  let current = 'about'
  for (const s of sections) {
    const el = document.getElementById(s.id)
    if (el && el.getBoundingClientRect().top <= trigger) {
      current = s.id
    }
  }
  activeSection.value = current
}

function onScroll() {
  if (rafId) cancelAnimationFrame(rafId)
  rafId = requestAnimationFrame(updateScroll)
}

function onResize() {
  positionPill(false)
}

function scrollToSection(id) {
  playTactileSound('click')
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function toggleLanguage() {
  playTactileSound('click')
  setLang(lang.value === 'en' ? 'th' : 'en')
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
  updateScroll()
  requestAnimationFrame(() => positionPill(false))
})

onUnmounted(() => {
  if (rafId) cancelAnimationFrame(rafId)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-30 border-b border-cream/15 bg-[#0a0a0a]/92 backdrop-blur-md transition-[transform,opacity] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
    :class="visible ? 'translate-y-0 opacity-100 pointer-events-auto' : '-translate-y-full opacity-0 pointer-events-none'"
  >
    <div class="editorial-shell flex items-center justify-between py-3.5">
      <div class="flex items-center gap-4">
        <a
          href="#hero"
          @click.prevent="scrollToSection('hero')"
          class="text-base font-medium tracking-tight text-cream transition-opacity duration-200 hover:opacity-75"
        >
          {{ t.brand }}
        </a>
        <span class="hidden xl:inline font-mono text-xs text-cream-muted border-l border-cream/15 pl-4 tabular-nums">
          {{ String(Math.round(scrollProgress)).padStart(2, '0') }}%
        </span>
      </div>

      <!-- High-Contrast Sliding Active Pill Navigation -->
      <nav
        ref="navRef"
        aria-label="Section navigation"
        class="relative hidden md:flex items-center gap-1 text-[13px] font-medium"
      >
        <span
          ref="pillRef"
          aria-hidden="true"
          class="nav-pill pointer-events-none absolute top-0 bottom-0 left-0 bg-cream/[0.11] border border-cream/25"
        />
        <a
          v-for="item in sections"
          :key="item.id"
          :ref="(el) => setLinkRef(item.id, el)"
          :href="`#${item.id}`"
          @click.prevent="scrollToSection(item.id)"
          class="relative z-10 px-3.5 py-1.5 transition-colors duration-200 inline-flex items-baseline gap-2"
          :class="activeSection === item.id ? 'text-cream' : 'text-cream-muted hover:text-cream'"
        >
          <span class="hidden lg:inline font-mono text-[11px] opacity-60">{{ item.num }}</span>
          <span>{{ t.nav[item.key] }}</span>
        </a>
      </nav>

      <div class="flex items-center gap-4 text-[13px]">
        <button
          type="button"
          @click="toggleLanguage"
          class="cursor-pointer font-mono text-xs px-2.5 py-1 border border-cream/20 text-cream-soft transition-colors duration-200 hover:border-cream/60 hover:text-cream"
        >
          {{ lang === 'en' ? 'EN / TH' : 'TH / EN' }}
        </button>
        <a
          href="#github-commits"
          @click.prevent="scrollToSection('github-commits')"
          class="hidden lg:inline font-medium text-cream-soft transition-colors duration-200 hover:text-cream"
        >
          Commits
        </a>
        <a
          href="#contact"
          @click.prevent="scrollToSection('contact')"
          @pointermove="onMagneticMove($event, 0.22)"
          @pointerleave="onMagneticLeave"
          class="magnetic-el hidden sm:inline bg-cream text-[#0a0a0a] font-medium px-4 py-1.5 text-xs transition-opacity duration-200 hover:opacity-85"
        >
          {{ t.nav.message }}
        </a>
      </div>
    </div>

    <!-- Hairline reading progress bar -->
    <div class="absolute inset-x-0 bottom-0 h-[2px] bg-transparent pointer-events-none">
      <div
        class="h-full bg-cream/75 transition-[width] duration-150 ease-out"
        :style="{ width: `${scrollProgress}%` }"
      />
    </div>
  </header>
</template>

<style scoped>
.nav-pill {
  width: 0;
  transform: translateX(0);
  transition:
    transform var(--duration-fast) var(--ease-smooth-out),
    width var(--duration-fast) var(--ease-smooth-out);
  will-change: transform, width;
}

@media (prefers-reduced-motion: reduce) {
  .nav-pill {
    transition: none !important;
  }
}
</style>
