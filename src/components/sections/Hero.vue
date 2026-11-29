<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { X, ArrowDown } from 'lucide-vue-next'
import { useI18n } from '../../composables/useI18n'
import HeroTechBackdrop from '../HeroTechBackdrop.vue'

const { t, lang, setLang } = useI18n()

const menuOpen = ref(false)
const pointerX = ref(0)
const pointerY = ref(0)

function handleHeroPointerMove(e) {
  if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rect = e.currentTarget.getBoundingClientRect()
  pointerX.value = ((e.clientX - rect.left) / rect.width - 0.5) * 2
  pointerY.value = ((e.clientY - rect.top) / rect.height - 0.5) * 2
}

function handleHeroPointerLeave() {
  pointerX.value = 0
  pointerY.value = 0
}

const navItems = [
  { id: 'about', key: 'story' },
  { id: 'experience', key: 'experience' },
  { id: 'projects', key: 'work' },
  { id: 'skills', key: 'skills' },
  { id: 'contact', key: 'message' },
]

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/XILLIN' },
  { label: 'Discord', href: 'https://discord.gg/hweauyFCYN' },
  { label: 'Facebook', href: 'https://www.facebook.com/profileinter' },
]

const baseUrl = import.meta.env.BASE_URL
const PORTRAIT_IMAGE = `${baseUrl}Removal-963_20261126_113519_0000.png`
const GHOST_LEFT_IMAGE = `${baseUrl}fivem-ghost-left.jpg`
const GHOST_RIGHT_IMAGE = `${baseUrl}fivem-ghost-right.jpg`

const ORBIT_TEXT = 'SYN — ORIGIN · SYN — ORIGIN · '
const orbitChars = Array.from(ORBIT_TEXT).map((char, index, arr) => ({
  char: char === ' ' ? '\u00A0' : char,
  angle: (360 / arr.length) * index,
}))

watch(menuOpen, (isOpen) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  }
})

function handleKeydown(e) {
  if (e.key === 'Escape' && menuOpen.value) {
    menuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
  window.removeEventListener('keydown', handleKeydown)
})

function navigateTo(id) {
  menuOpen.value = false
  setTimeout(() => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, 120)
}

function toggleLanguage() {
  setLang(lang.value === 'en' ? 'th' : 'en')
}
</script>

<template>
  <section
    id="hero"
    class="relative h-[100dvh] min-h-[640px] w-full overflow-hidden bg-[#0a0a0a] text-cream font-hn"
    @pointermove="handleHeroPointerMove"
    @pointerleave="handleHeroPointerLeave"
  >
    <!-- Layer 0: Subtle dark editorial studio tonal backdrop -->
    <div
      aria-hidden="true"
      class="anim-fade-in pointer-events-none absolute inset-0 select-none"
      style="background: radial-gradient(ellipse 68% 72% at 50% 42%, #1f1e1c 0%, #10100f 54%, #0a0a0a 100%)"
    />

    <!-- Layer 2: CFX / GTA V / FiveM Coding Backdrop & Infinite Running Tech Icons -->
    <HeroTechBackdrop :pointer-x="pointerX" :pointer-y="pointerY" />

    <!-- Layer 6: Ghostly Monochrome FiveM Character Silhouettes behind Portrait -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 z-[6] flex items-end justify-center overflow-hidden select-none"
    >
      <!-- Left FiveM Character Shadow (RERUN Suit) -->
      <div
        class="ghost-anchor ghost-anchor-left transition-transform duration-700 ease-out"
        :style="{
          transform: `translate3d(${(pointerX * 14).toFixed(1)}px, ${(pointerY * 6).toFixed(1)}px, 0)`,
        }"
      >
        <img
          :src="GHOST_LEFT_IMAGE"
          alt=""
          class="ghost-img ghost-float-left anim-ghost-in h-[60dvh] sm:h-[72dvh] lg:h-[82dvh] w-auto max-w-none object-contain object-bottom"
          style="animation-delay: 520ms"
        />
      </div>

      <!-- Right FiveM Character Shadow (RERUN Tactical / Horns) -->
      <div
        class="ghost-anchor ghost-anchor-right transition-transform duration-700 ease-out"
        :style="{
          transform: `translate3d(${(pointerX * 14).toFixed(1)}px, ${(pointerY * 6).toFixed(1)}px, 0)`,
        }"
      >
        <img
          :src="GHOST_RIGHT_IMAGE"
          alt=""
          class="ghost-img ghost-float-right anim-ghost-in h-[60dvh] sm:h-[72dvh] lg:h-[82dvh] w-auto max-w-none object-contain object-bottom"
          style="animation-delay: 680ms"
        />
      </div>
    </div>

    <!-- Layer 10: 3D Orbiting Text — BACK HALF (passes behind portrait cutout) -->
    <div
      class="anim-fade-in orbit-scene pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden select-none"
      style="animation-delay: 500ms; --orbit-r: clamp(165px, min(31vw, 45dvh), 440px)"
      aria-hidden="true"
    >
      <div
        class="orbit-tilt relative -translate-y-[4vh] sm:-translate-y-[3vh] transition-transform duration-700 ease-out"
        :style="{
          transform: `rotateZ(${(-6 + pointerX * 2.2).toFixed(2)}deg) rotateX(${(-14 - pointerY * 4.5).toFixed(2)}deg)`,
        }"
      >
        <div class="orbit-spinner relative h-0 w-0">
          <span
            v-for="(item, idx) in orbitChars"
            :key="`back-${idx}`"
            class="orbit-char font-hn font-normal text-[clamp(1.9rem,min(4.8vw,7.4dvh),4.85rem)] leading-none tracking-tight text-cream/30"
            :style="{
              transform: `translate(-50%, -50%) rotateY(${item.angle}deg) translateZ(var(--orbit-r)) rotateY(180deg)`,
            }"
          >
            <span class="inline-block -scale-x-100">{{ item.char }}</span>
          </span>
        </div>
      </div>
    </div>

    <!-- Layer 20: Foreground portrait cutout (full color) -->
    <div class="pointer-events-none absolute inset-0 z-20 flex items-end justify-center overflow-hidden select-none">
      <img
        :src="PORTRAIT_IMAGE"
        alt="Portrait"
        class="anim-rise-in h-[84dvh] sm:h-[90dvh] lg:h-[94dvh] w-auto max-w-none object-contain object-bottom transition-transform duration-700 ease-out"
        :style="{
          animationDelay: '300ms',
          translate: `${(pointerX * -8).toFixed(1)}px ${(pointerY * -4).toFixed(1)}px`,
        }"
      />
    </div>

    <!-- Layer 25: 3D Orbiting Text — FRONT HALF (sweeps in front of portrait cutout) -->
    <div
      class="anim-fade-in orbit-scene pointer-events-none absolute inset-0 z-[25] flex items-center justify-center overflow-hidden select-none"
      style="animation-delay: 500ms; --orbit-r: clamp(165px, min(31vw, 45dvh), 440px)"
      aria-label="Syn — Origin"
    >
      <div
        class="orbit-tilt relative -translate-y-[4vh] sm:-translate-y-[3vh] transition-transform duration-700 ease-out"
        :style="{
          transform: `rotateZ(${(-6 + pointerX * 2.2).toFixed(2)}deg) rotateX(${(-14 - pointerY * 4.5).toFixed(2)}deg)`,
        }"
      >
        <div class="orbit-spinner relative h-0 w-0">
          <span
            v-for="(item, idx) in orbitChars"
            :key="`front-${idx}`"
            class="orbit-char font-hn font-normal text-[clamp(1.9rem,min(4.8vw,7.4dvh),4.85rem)] leading-none tracking-tight text-cream drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
            :style="{
              transform: `translate(-50%, -50%) rotateY(${item.angle}deg) translateZ(var(--orbit-r))`,
            }"
          >
            {{ item.char }}
          </span>
        </div>
      </div>
    </div>

    <!-- Subtle top fade so header chrome stays razor-sharp -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 top-0 z-[28] h-32 bg-gradient-to-b from-[#0a0a0a]/85 via-[#0a0a0a]/40 to-transparent"
    />

    <!-- Subtle bottom fade so cream rule & footer copy stay razor-sharp -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 bottom-0 z-[28] h-44 sm:h-48 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/85 to-transparent"
    />

    <!-- Layer 30: Horizontal cream rule above footer (aligned with editorial-shell) -->
    <div class="pointer-events-none absolute inset-x-0 bottom-[5.75rem] sm:bottom-[6.75rem] lg:bottom-[7rem] z-30">
      <div class="editorial-shell">
        <div class="anim-line h-0.5 w-full bg-cream" style="animation-delay: 1200ms" />
      </div>
    </div>

    <!-- Layer 30: Header chrome -->
    <header class="absolute inset-x-0 top-0 z-30 pt-6 sm:pt-8 lg:pt-9">
      <div class="editorial-shell flex items-start justify-between">
        <!-- Top-left Brand -->
        <div class="anim-fade-up flex flex-col gap-1" style="animation-delay: 800ms">
          <a
            href="#hero"
            @click.prevent="navigateTo('hero')"
            class="font-hn text-xl lg:text-[22px] font-medium tracking-tight text-cream transition-opacity duration-200 hover:opacity-70"
          >
            {{ t.brand }}
          </a>
          <span class="hidden lg:inline font-mono text-xs text-cream-muted">
            Portfolio · {{ t.year }}
          </span>
        </div>

        <!-- Desktop Right Cluster -->
        <div class="hidden sm:flex items-start gap-12 lg:gap-16 xl:gap-20">
          <!-- Year & clear language toggle -->
          <div
            class="anim-fade-up flex flex-col items-start gap-2 text-sm text-cream"
            style="animation-delay: 900ms"
          >
            <span class="font-mono text-xs text-cream-soft">{{ t.year }}</span>
            <button
              type="button"
              @click="toggleLanguage"
              class="cursor-pointer font-mono text-xs px-2.5 py-1 border border-cream/25 text-cream-soft transition-colors duration-200 hover:border-cream hover:text-cream"
              :aria-label="lang === 'en' ? 'Switch to Thai' : 'Switch to English'"
            >
              {{ lang === 'en' ? 'EN / TH' : 'TH / EN' }}
            </button>
          </div>

          <!-- Nav Column -->
          <nav aria-label="Primary" class="flex flex-col gap-1.5 text-sm font-medium">
            <a
              v-for="(item, i) in navItems"
              :key="item.id"
              :href="`#${item.id}`"
              @click.prevent="navigateTo(item.id)"
              class="anim-fade-up text-cream-soft transition-all duration-200 hover:text-cream hover:translate-x-1"
              :style="{ animationDelay: `${1000 + i * 70}ms` }"
            >
              {{ t.nav[item.key] }}
            </a>
          </nav>

          <!-- Social Column -->
          <div class="flex flex-col gap-1.5 text-sm font-medium">
            <a
              v-for="(social, i) in socialLinks"
              :key="social.label"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="anim-fade-up text-cream-soft transition-all duration-200 hover:text-cream hover:translate-x-1"
              :style="{ animationDelay: `${1120 + i * 70}ms` }"
            >
              {{ social.label }}
            </a>
          </div>
        </div>

        <!-- Mobile-only Hamburger -->
        <button
          type="button"
          @click="menuOpen = !menuOpen"
          class="anim-fade-up sm:hidden relative z-50 flex h-10 w-10 items-center justify-center cursor-pointer"
          style="animation-delay: 900ms"
          :aria-expanded="menuOpen"
          aria-label="Toggle navigation menu"
        >
          <span class="relative block h-4 w-6">
            <span
              class="absolute left-0 block h-[1.5px] w-full bg-cream transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
              :class="menuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'"
            />
            <span
              class="absolute left-0 top-1/2 block h-[1.5px] w-full -translate-y-1/2 bg-cream transition-opacity duration-300"
              :class="menuOpen ? 'opacity-0' : 'opacity-100'"
            />
            <span
              class="absolute left-0 block h-[1.5px] w-full bg-cream transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
              :class="menuOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0'"
            />
          </span>
        </button>
      </div>
    </header>

    <!-- Layer 30: Footer copy -->
    <footer
      class="absolute inset-x-0 bottom-0 z-30 pb-5 sm:pb-7 lg:pb-8 text-xs sm:text-sm font-medium leading-relaxed font-hn text-cream"
    >
      <div class="editorial-shell flex items-end justify-between gap-6">
        <div class="anim-fade-up space-y-0.5" style="animation-delay: 1400ms">
          <p v-for="line in t.hero.footerLeft" :key="line">{{ line }}</p>
        </div>

        <!-- Subtle desktop center scroll cue -->
        <button
          type="button"
          @click="navigateTo('about')"
          class="anim-fade-up hidden lg:inline-flex items-center gap-2 cursor-pointer font-mono text-xs uppercase tracking-[0.18em] text-cream-soft transition-colors duration-200 hover:text-cream pb-1"
          style="animation-delay: 1480ms"
        >
          <span>Scroll</span>
          <ArrowDown :size="14" :stroke-width="1.6" />
        </button>

        <div class="anim-fade-up text-right space-y-0.5" style="animation-delay: 1550ms">
          <p v-for="line in t.hero.footerRight" :key="line">{{ line }}</p>
        </div>
      </div>
    </footer>

    <!-- Mobile Drawer Backdrop (z-40) -->
    <div
      class="sm:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-500"
      :class="menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'"
      @click="menuOpen = false"
    />

    <!-- Mobile Drawer Panel (z-40) -->
    <aside
      class="sm:hidden fixed inset-y-0 right-0 z-40 flex w-[80%] max-w-sm flex-col justify-between bg-[#141414] px-8 py-10 text-cream transition-transform duration-[600ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
      :class="menuOpen ? 'translate-x-0' : 'translate-x-full'"
      aria-label="Mobile navigation"
    >
      <!-- Close button (z-50) -->
      <button
        type="button"
        @click="menuOpen = false"
        aria-label="Close navigation menu"
        class="absolute right-6 top-6 z-50 flex h-10 w-10 items-center justify-center text-cream cursor-pointer transition-all duration-300 hover:opacity-60"
        :class="menuOpen ? 'rotate-0 opacity-100 delay-300' : 'rotate-90 opacity-0 delay-0'"
      >
        <X :size="26" :stroke-width="1.5" />
      </button>

      <!-- Site Index -->
      <div class="mt-14">
        <p
          class="mb-6 text-xs uppercase tracking-[0.2em] text-cream/50 transition-all duration-500"
          :class="menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'"
          :style="{ transitionDelay: menuOpen ? '250ms' : '0ms' }"
        >
          {{ t.drawer.siteIndex }}
        </p>

        <nav class="flex flex-col gap-3">
          <a
            v-for="(item, i) in navItems"
            :key="item.id"
            :href="`#${item.id}`"
            @click.prevent="navigateTo(item.id)"
            class="font-hn text-4xl leading-tight text-cream transition-all duration-500 hover:opacity-60"
            :class="menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'"
            :style="{ transitionDelay: menuOpen ? `${300 + i * 80}ms` : '0ms' }"
          >
            {{ t.nav[item.key] }}
          </a>
        </nav>
      </div>

      <!-- Find Me + Language -->
      <div class="space-y-6">
        <div>
          <p
            class="mb-3 text-xs uppercase tracking-[0.2em] text-cream/50 transition-all duration-500"
            :class="menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'"
            :style="{ transitionDelay: menuOpen ? '500ms' : '0ms' }"
          >
            {{ t.drawer.findMe }}
          </p>

          <div class="flex flex-wrap gap-x-5 gap-y-2">
            <a
              v-for="(social, i) in socialLinks"
              :key="social.label"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="text-sm text-cream transition-all duration-500 hover:opacity-60"
              :class="menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'"
              :style="{ transitionDelay: menuOpen ? `${550 + i * 60}ms` : '0ms' }"
            >
              {{ social.label }}
            </a>
          </div>
        </div>

        <div
          class="border-t border-cream/15 pt-5 flex items-center justify-between transition-all duration-500"
          :class="menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'"
          :style="{ transitionDelay: menuOpen ? '700ms' : '0ms' }"
        >
          <span class="text-xs uppercase tracking-[0.2em] text-cream/50">{{ t.drawer.language }}</span>
          <button
            type="button"
            @click="toggleLanguage"
            class="cursor-pointer text-sm tracking-[0.14em] text-cream transition-opacity duration-300 hover:opacity-60"
          >
            {{ lang === 'en' ? 'EN / TH' : 'TH / EN' }}
          </button>
        </div>
      </div>
    </aside>
  </section>
</template>

<style scoped>
/* Symmetrical ghostly FiveM backdrop tucked tightly behind foreground shoulders */
.ghost-anchor {
  position: absolute;
  bottom: 11dvh;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  will-change: transform;
}

.ghost-anchor-left {
  left: 50%;
  margin-left: clamp(-190px, -24vw, -95px);
  translate: -50% 0;
}

.ghost-anchor-right {
  left: 50%;
  margin-left: clamp(95px, 24vw, 190px);
  translate: -50% 0;
}

@media (min-width: 1024px) {
  .ghost-anchor {
    bottom: 12dvh;
  }
  .ghost-anchor-left {
    margin-left: clamp(-265px, -14.5vw, -175px);
  }
  .ghost-anchor-right {
    margin-left: clamp(175px, 14.5vw, 265px);
  }
}

@media (min-width: 1440px) {
  .ghost-anchor-left {
    margin-left: clamp(-290px, -13.5vw, -210px);
  }
  .ghost-anchor-right {
    margin-left: clamp(210px, 13.5vw, 290px);
  }
}

/* Multi-layer feathered mask + black-floor crush = zero visible rectangular edges */
.ghost-img {
  mix-blend-mode: screen;
  opacity: 0.34;
  filter: contrast(1.26) brightness(0.84);
  -webkit-mask-image:
    radial-gradient(ellipse 46% 48% at 50% 42%, #000 32%, rgba(0, 0, 0, 0.48) 62%, transparent 88%),
    linear-gradient(to right, transparent 0%, transparent 10%, #000 28%, #000 72%, transparent 90%, transparent 100%),
    linear-gradient(to bottom, transparent 0%, transparent 5%, #000 22%, #000 66%, transparent 92%, transparent 100%);
  -webkit-mask-composite: source-in;
  mask-image:
    radial-gradient(ellipse 46% 48% at 50% 42%, #000 32%, rgba(0, 0, 0, 0.48) 62%, transparent 88%),
    linear-gradient(to right, transparent 0%, transparent 10%, #000 28%, #000 72%, transparent 90%, transparent 100%),
    linear-gradient(to bottom, transparent 0%, transparent 5%, #000 22%, #000 66%, transparent 92%, transparent 100%);
  mask-composite: intersect;
  will-change: transform, opacity;
}

@media (min-width: 640px) {
  .ghost-img {
    opacity: 0.42;
  }
}

@media (min-width: 1024px) {
  .ghost-img {
    opacity: 0.48;
  }
}

@keyframes ghost-in {
  from {
    opacity: 0;
    filter: blur(8px) contrast(1.26) brightness(0.84);
    transform: translateY(28px) scale(0.96);
  }
  to {
    filter: blur(0px) contrast(1.26) brightness(0.84);
    transform: translateY(0) scale(1);
  }
}

@keyframes ghost-drift-left {
  0%, 100% {
    translate: 0 0;
  }
  50% {
    translate: -6px -10px;
  }
}

@keyframes ghost-drift-right {
  0%, 100% {
    translate: 0 0;
  }
  50% {
    translate: 6px -12px;
  }
}

.anim-ghost-in {
  animation:
    ghost-in 1.4s cubic-bezier(0.22, 1, 0.36, 1) both,
    ghost-drift-left 11s ease-in-out 1.8s infinite;
}

.ghost-float-right.anim-ghost-in {
  animation:
    ghost-in 1.4s cubic-bezier(0.22, 1, 0.36, 1) both,
    ghost-drift-right 13s ease-in-out 2.1s infinite;
}

@media (prefers-reduced-motion: reduce) {
  .ghost-anchor,
  .ghost-img,
  .anim-ghost-in {
    animation: none !important;
    transition: none !important;
    transform: none !important;
    translate: -50% 0;
  }
  .ghost-img {
    translate: 0 0 !important;
    filter: contrast(1.26) brightness(0.84) !important;
  }
}
</style>
