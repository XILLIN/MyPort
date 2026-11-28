<script setup>
import { ref, nextTick, onMounted, onUnmounted } from 'vue'
import { ArrowUpRight, Check, Copy } from 'lucide-vue-next'
import { useI18n } from '../../composables/useI18n'
import {
  onSpotlightMove,
  onMagneticMove,
  onMagneticLeave,
  playTactileSound,
  isReducedMotion,
} from '../../composables/useTactile'

const { t } = useI18n()

const visible = ref(false)
const sent = ref(false)
const copied = ref(false)
const copyLabelRef = ref(null)
const checkWrapRef = ref(null)
const checkPathRef = ref(null)
const form = ref({ name: '', email: '', message: '' })

let observer
let copyTimer

// transitions.dev 33-text-morph helper
function morphLabel(el, next) {
  if (!el || isReducedMotion()) {
    if (el) el.textContent = next
    return
  }
  const prev = el.dataset.text ?? el.textContent
  if (prev === next) return
  el.dataset.text = next
  clearTimeout(el._morphTimer)

  let a = 0
  while (a < prev.length && a < next.length && prev[a] === next[a]) a++
  let b = 0
  while (
    b < prev.length - a &&
    b < next.length - a &&
    prev[prev.length - 1 - b] === next[next.length - 1 - b]
  ) {
    b++
  }

  const swap = document.createElement('span')
  swap.className = 't-morph-swap'
  const out = document.createElement('span')
  out.className = 't-morph-old'
  out.setAttribute('aria-hidden', 'true')
  out.textContent = prev.slice(a, prev.length - b)
  const inn = document.createElement('span')
  inn.className = 't-morph-new'
  inn.textContent = next.slice(a, next.length - b)
  swap.append(out, inn)

  el.textContent = ''
  el.append(next.slice(0, a), swap, next.slice(next.length - b))

  swap.style.width = `${out.getBoundingClientRect().width}px`
  void swap.offsetWidth
  swap.classList.add('is-morphing')
  swap.style.width = `${inn.getBoundingClientRect().width}px`

  el._morphTimer = setTimeout(() => {
    el.textContent = next
  }, 280)
}

onMounted(() => {
  const el = document.getElementById('contact')
  if (!el) return

  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        visible.value = true
        observer?.disconnect()
      }
    },
    { threshold: 0.06 }
  )
  observer.observe(el)
})

onUnmounted(() => {
  observer?.disconnect()
  clearTimeout(copyTimer)
})

const channels = [
  { label: 'Email', value: 'inter2546@gmail.com', href: 'mailto:inter2546@gmail.com' },
  { label: 'GitHub', value: 'github.com/XILLIN', href: 'https://github.com/XILLIN' },
  { label: 'Discord', value: 'lixxert', href: 'https://discord.gg/hweauyFCYN' },
  { label: 'Facebook', value: 'fb.com/profileinter', href: 'https://www.facebook.com/profileinter' },
]

async function copyEmail() {
  try {
    await navigator.clipboard.writeText('inter2546@gmail.com')
    copied.value = true
    playTactileSound('success')
    morphLabel(copyLabelRef.value, t.value.contact.copied)
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = false
      morphLabel(copyLabelRef.value, t.value.contact.copyEmail)
    }, 2500)
  } catch {
    // Fallback ignored cleanly
  }
}

async function submitForm() {
  sent.value = true
  form.value = { name: '', email: '', message: '' }
  playTactileSound('success')

  await nextTick()
  if (checkPathRef.value && checkWrapRef.value) {
    const len = Math.ceil(checkPathRef.value.getTotalLength()) + 1
    checkPathRef.value.style.strokeDasharray = String(len)
    checkPathRef.value.style.strokeDashoffset = String(len)
    checkWrapRef.value.setAttribute('data-state', 'out')
    void checkWrapRef.value.offsetWidth
    checkWrapRef.value.setAttribute('data-state', 'in')
  }
}

function resetForm() {
  playTactileSound('click')
  sent.value = false
}
</script>

<template>
  <section id="contact" class="py-20 sm:py-28 lg:py-28 font-hn text-cream">
    <div class="editorial-shell">
      <div :class="['editorial-rule h-0.5 w-full bg-cream mb-12 lg:mb-14', visible && 'is-visible']" />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12">
        <!-- Left Index Column -->
        <div class="lg:col-span-3 2xl:col-span-2">
          <div class="sticky top-24 space-y-5">
            <p class="text-xs uppercase tracking-[0.2em] text-cream/55">
              {{ t.contact.index }}
            </p>
            <div class="hidden lg:block pt-5 border-t border-cream/15 space-y-1.5 font-mono text-xs text-cream/40">
              <p class="inline-flex items-center gap-2 text-cream/65">
                <span class="relative flex h-1.5 w-1.5">
                  <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-cream opacity-60" />
                  <span class="relative inline-flex rounded-full h-1.5 w-1.5 bg-cream" />
                </span>
                Thailand · UTC+7
              </p>
              <p>Open for collaboration</p>
            </div>
          </div>
        </div>

        <!-- Right Content Column -->
        <div class="lg:col-span-9 2xl:col-span-10 space-y-14 lg:space-y-18">
          <div :class="['editorial-reveal space-y-7', visible && 'is-visible']">
            <h2 class="text-3xl sm:text-5xl xl:text-[3.4rem] font-normal leading-[1.1] tracking-[-0.02em] text-cream max-w-5xl">
              {{ t.contact.headline }}
            </h2>

            <div class="flex flex-wrap items-baseline gap-x-8 gap-y-3">
              <a
                href="mailto:inter2546@gmail.com"
                class="text-2xl sm:text-4xl font-normal tracking-[-0.01em] text-cream border-b border-cream/35 pb-1 transition-opacity duration-250 hover:opacity-65"
              >
                inter2546@gmail.com
              </a>

              <!-- Text Morph + Icon Swap Copy Button -->
              <button
                type="button"
                @click="copyEmail"
                @pointermove="onMagneticMove($event, 0.2)"
                @pointerleave="onMagneticLeave"
                class="magnetic-el inline-flex items-center gap-2 cursor-pointer font-mono text-xs uppercase tracking-[0.18em] border border-cream/20 px-3 py-1.5 transition-colors duration-200"
                :class="copied ? 'border-cream bg-cream text-[#0a0a0a]' : 'text-cream/70 hover:border-cream/55 hover:text-cream'"
              >
                <span class="relative inline-flex h-3.5 w-3.5 items-center justify-center">
                  <Transition name="icon-swap" mode="out-in">
                    <Check v-if="copied" key="check" :size="14" :stroke-width="1.8" />
                    <Copy v-else key="copy" :size="14" :stroke-width="1.5" />
                  </Transition>
                </span>
                <span ref="copyLabelRef" class="t-morph">{{ t.contact.copyEmail }}</span>
              </button>
            </div>
          </div>

          <!-- Two-Column Channels & Editorial Form -->
          <div
            :class="['editorial-reveal grid grid-cols-1 md:grid-cols-12 gap-y-14 md:gap-x-12 pt-10 border-t border-cream/15', visible && 'is-visible']"
            style="transition-delay: 120ms"
          >
            <!-- Direct Channels with Spotlight Hover -->
            <div class="md:col-span-5 space-y-5">
              <p class="text-xs uppercase tracking-[0.2em] text-cream/50">
                {{ t.contact.directLabel }}
              </p>

              <ul class="border-t border-cream/15">
                <li
                  v-for="ch in channels"
                  :key="ch.label"
                  class="border-b border-cream/15"
                >
                  <a
                    :href="ch.href"
                    :target="ch.href.startsWith('http') ? '_blank' : undefined"
                    :rel="ch.href.startsWith('http') ? 'noopener noreferrer' : undefined"
                    @pointermove="onSpotlightMove"
                    class="spot-surface group flex items-center justify-between py-4 px-3 -mx-3 transition-colors duration-200"
                  >
                    <div class="relative z-10">
                      <p class="font-mono text-[11px] uppercase tracking-[0.16em] text-cream/50">
                        {{ ch.label }}
                      </p>
                      <p class="text-base text-cream mt-0.5 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                        {{ ch.value }}
                      </p>
                    </div>
                    <ArrowUpRight
                      :size="18"
                      :stroke-width="1.5"
                      class="relative z-10 text-cream/60 transition-transform duration-200 group-hover:text-cream group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>
              </ul>
            </div>

            <!-- Editorial Message Form with Animated Focus Lines & Success Check -->
            <div class="md:col-span-7 space-y-5">
              <p class="text-xs uppercase tracking-[0.2em] text-cream/50">
                {{ t.contact.formLabel }}
              </p>

              <div v-if="sent" class="py-10 px-6 border border-cream/25 bg-[#121210] space-y-5">
                <div class="flex items-center gap-4">
                  <span
                    ref="checkWrapRef"
                    class="t-success-check h-11 w-11 border border-cream/40 bg-cream/10 text-cream"
                    data-state="out"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none">
                      <path
                        ref="checkPathRef"
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </span>
                  <p class="text-2xl font-normal text-cream">
                    {{ t.contact.sentTitle }}
                  </p>
                </div>

                <p class="text-sm text-cream/65 leading-relaxed">
                  {{ t.contact.sentBody }}
                </p>

                <button
                  type="button"
                  @click="resetForm"
                  class="mt-2 cursor-pointer font-mono text-xs uppercase tracking-[0.18em] text-cream border-b border-cream/40 pb-0.5 transition-opacity duration-200 hover:opacity-60"
                >
                  {{ t.contact.sendAnother }}
                </button>
              </div>

              <form v-else @submit.prevent="submitForm" class="space-y-7">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div class="field-wrap relative">
                    <label for="contact-name" class="block text-xs uppercase tracking-[0.18em] text-cream/50 mb-2">
                      {{ t.contact.nameLabel }}
                    </label>
                    <input
                      id="contact-name"
                      v-model="form.name"
                      type="text"
                      required
                      :placeholder="t.contact.namePlaceholder"
                      class="field-input w-full bg-transparent border-b border-cream/25 py-3 text-base text-cream placeholder-cream/30 focus:outline-none"
                    />
                    <span aria-hidden="true" class="field-line" />
                  </div>

                  <div class="field-wrap relative">
                    <label for="contact-email" class="block text-xs uppercase tracking-[0.18em] text-cream/50 mb-2">
                      {{ t.contact.emailLabel }}
                    </label>
                    <input
                      id="contact-email"
                      v-model="form.email"
                      type="email"
                      required
                      :placeholder="t.contact.emailPlaceholder"
                      class="field-input w-full bg-transparent border-b border-cream/25 py-3 text-base text-cream placeholder-cream/30 focus:outline-none"
                    />
                    <span aria-hidden="true" class="field-line" />
                  </div>
                </div>

                <div class="field-wrap relative">
                  <label for="contact-message" class="block text-xs uppercase tracking-[0.18em] text-cream/50 mb-2">
                    {{ t.contact.messageLabel }}
                  </label>
                  <textarea
                    id="contact-message"
                    v-model="form.message"
                    required
                    rows="4"
                    :placeholder="t.contact.messagePlaceholder"
                    class="field-input w-full bg-transparent border-b border-cream/25 py-3 text-base text-cream placeholder-cream/30 focus:outline-none resize-none"
                  />
                  <span aria-hidden="true" class="field-line" />
                </div>

                <div class="pt-2">
                  <button
                    type="submit"
                    @pointermove="onMagneticMove($event, 0.2)"
                    @pointerleave="onMagneticLeave"
                    class="magnetic-el cursor-pointer border border-cream px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-cream hover:bg-cream hover:text-[#0a0a0a]"
                  >
                    {{ t.contact.submit }}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Animated center-out focus underline */
.field-line {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1.5px;
  background: #efeee9;
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform var(--duration-fast) var(--ease-smooth-out);
  pointer-events: none;
}

.field-wrap:focus-within .field-line {
  transform: scaleX(1);
}

/* Icon swap cross-blur (transitions.dev 09-icon-swap) */
.icon-swap-enter-active,
.icon-swap-leave-active {
  transition: opacity var(--duration-quick) ease, transform var(--duration-quick) var(--ease-smooth-out), filter var(--duration-quick) ease;
}
.icon-swap-enter-from {
  opacity: 0;
  transform: scale(0.75);
  filter: blur(var(--blur-small));
}
.icon-swap-leave-to {
  opacity: 0;
  transform: scale(0.75);
  filter: blur(var(--blur-small));
}

input:-webkit-autofill,
textarea:-webkit-autofill {
  box-shadow: 0 0 0 1000px #0a0a0a inset !important;
  -webkit-text-fill-color: #efeee9 !important;
}

@media (prefers-reduced-motion: reduce) {
  .field-line,
  .icon-swap-enter-active,
  .icon-swap-leave-active {
    transition: none !important;
    filter: none !important;
  }
}
</style>
