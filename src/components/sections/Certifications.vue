<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { X, ArrowUpRight } from 'lucide-vue-next'
import { useI18n } from '../../composables/useI18n'
import { onTiltMove, onTiltLeave, onSpotlightMove, playTactileSound } from '../../composables/useTactile'

const { t, isTh } = useI18n()

const visible = ref(false)
const selectedCert = ref(null)
let observer

watch(selectedCert, (cert) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = cert ? 'hidden' : ''
  }
})

function handleKeydown(e) {
  if (e.key === 'Escape' && selectedCert.value) {
    selectedCert.value = null
    playTactileSound('click')
  }
}

function openCert(cert) {
  selectedCert.value = cert
  playTactileSound('paper')
}

function closeCert() {
  selectedCert.value = null
  playTactileSound('click')
}

onMounted(() => {
  const el = document.getElementById('certifications')
  if (el) {
    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          visible.value = true
          observer?.disconnect()
        }
      },
      { threshold: 0.08 }
    )
    observer.observe(el)
  }
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
  observer?.disconnect()
  window.removeEventListener('keydown', handleKeydown)
})

function isImage(file) {
  return /\.(jpg|jpeg|png|webp|svg|gif|avif)$/i.test(file || '')
}

const baseUrl = import.meta.env.BASE_URL
const certs = [
  {
    index: '01',
    title: 'Cyber Boot Camp',
    issuer: 'RMUTL ARIT · NCSA สกมช · BDE',
    date: '21 Aug 2026',
    file: `${baseUrl}certificates/cyber_cert.jpg`,
  },
]
</script>

<template>
  <section id="certifications" class="py-20 sm:py-28 lg:py-28 font-hn text-cream">
    <div class="editorial-shell">
      <div :class="['editorial-rule h-0.5 w-full bg-cream/90 mb-12 lg:mb-16', visible && 'is-visible']" />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12">
        <!-- Left Index Rail -->
        <div class="lg:col-span-3 2xl:col-span-2">
          <div class="sticky top-24 space-y-4">
            <span class="block font-mono text-xs text-cream-muted tracking-wider">05</span>
            <p class="text-sm font-medium text-cream">
              {{ isTh ? 'ใบรับรอง' : 'Credentials' }}
            </p>
            <p class="hidden lg:block pt-3 border-t border-cream/15 font-mono text-xs text-cream-muted">
              {{ certs.length }} {{ t.certifications.verified }}
            </p>
          </div>
        </div>

        <!-- Right Content Area -->
        <div class="lg:col-span-9 2xl:col-span-10 space-y-12">
          <div :class="['editorial-reveal', visible && 'is-visible']">
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.16] tracking-[-0.02em] text-cream max-w-4xl">
              {{ t.certifications.headline }}
            </h2>
          </div>

          <div class="border-t border-cream/15">
            <button
              v-for="cert in certs"
              :key="cert.title"
              type="button"
              @click="openCert(cert)"
              @pointermove="onSpotlightMove"
              class="spot-surface group w-full text-left cursor-pointer grid grid-cols-1 sm:grid-cols-12 gap-y-4 sm:gap-x-8 items-center py-7 border-b border-cream/15 lg:px-4 lg:-mx-4"
            >
              <div class="relative z-10 sm:col-span-5 flex items-center gap-5">
                <span class="font-mono text-xs text-cream-muted shrink-0">{{ cert.index }}</span>
                <div
                  class="cert-thumb-wrap hidden md:block shrink-0"
                  @pointermove="onTiltMove($event, 14)"
                  @pointerleave="onTiltLeave"
                >
                  <div class="cert-thumb tilt-surface relative h-16 w-24 overflow-hidden border border-cream/25 bg-[#141413]">
                    <img
                      v-if="isImage(cert.file)"
                      :src="cert.file"
                      :alt="`${cert.title} preview`"
                      class="h-full w-full object-cover grayscale contrast-110 transition-all duration-400 group-hover:grayscale-0 group-hover:scale-105"
                    />
                    <div aria-hidden="true" class="cert-glare" />
                  </div>
                </div>
                <span class="text-xl sm:text-2xl font-medium text-cream">
                  {{ cert.title }}
                </span>
              </div>

              <span class="relative z-10 sm:col-span-4 text-sm sm:text-[15px] text-cream-soft">
                {{ cert.issuer }}
              </span>

              <div class="relative z-10 sm:col-span-3 flex items-center justify-between sm:justify-end gap-5 text-sm">
                <span class="font-mono text-xs text-cream-muted">{{ cert.date }}</span>
                <span class="inline-flex items-center gap-1 font-medium text-cream border-b border-cream/45 pb-0.5">
                  {{ t.certifications.inspect }}
                  <ArrowUpRight :size="15" :stroke-width="1.6" class="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Editorial Lightbox Modal -->
    <Teleport to="body">
      <Transition name="cert-modal">
        <div
          v-if="selectedCert"
          class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-10 font-hn text-cream"
          role="dialog"
          aria-modal="true"
          :aria-label="selectedCert.title"
          @click.self="closeCert"
        >
          <div class="absolute inset-0 bg-black/82 backdrop-blur-sm" @click="closeCert" />

          <div class="cert-modal-card relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col bg-[#141413] border border-cream/25 shadow-2xl">
            <div class="flex items-start justify-between gap-6 px-6 py-5 border-b border-cream/15">
              <div>
                <p class="font-mono text-xs text-cream-muted mb-1">
                  {{ t.certifications.verified }} · {{ selectedCert.date }}
                </p>
                <h3 class="text-xl font-medium text-cream">
                  {{ selectedCert.title }}
                </h3>
                <p class="text-sm text-cream-soft mt-0.5">
                  {{ selectedCert.issuer }}
                </p>
              </div>

              <button
                type="button"
                @click="closeCert"
                :aria-label="t.certifications.close"
                class="cursor-pointer p-1.5 text-cream-soft hover:text-cream transition-colors"
              >
                <X :size="24" :stroke-width="1.6" />
              </button>
            </div>

            <div class="flex-1 min-h-0 overflow-auto bg-[#0a0a0a] p-4 sm:p-6 flex items-center justify-center">
              <img
                v-if="isImage(selectedCert.file)"
                :src="selectedCert.file"
                :alt="`${selectedCert.title} certificate`"
                class="max-h-[68vh] w-auto max-w-full object-contain select-none"
              />
              <iframe
                v-else
                :src="selectedCert.file"
                :title="`${selectedCert.title} certificate`"
                class="w-full h-[65vh] border-0"
              />
            </div>

            <div class="flex items-center justify-between gap-4 px-6 py-4 border-t border-cream/15 text-sm">
              <span class="font-mono text-xs text-cream-muted">
                {{ selectedCert.file.split('/').pop() }}
              </span>

              <a
                :href="selectedCert.file"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 font-medium text-cream hover:opacity-75 transition-opacity"
              >
                <span>{{ t.certifications.openOriginal }}</span>
                <ArrowUpRight :size="15" :stroke-width="1.6" />
              </a>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
.cert-thumb.tilt-surface {
  transform: perspective(700px) rotateX(var(--tilt-rx, 0deg)) rotateY(var(--tilt-ry, 0deg));
  transition: transform 600ms var(--ease-smooth-out), border-color var(--duration-fast) ease;
  will-change: transform;
}
.cert-thumb.tilt-surface.is-tilting {
  transition: transform 220ms var(--ease-smooth-out), border-color var(--duration-fast) ease;
}
.cert-thumb-wrap.is-hover .cert-thumb {
  border-color: rgba(245, 244, 239, 0.7);
}
.cert-glare {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  mix-blend-mode: screen;
  background: radial-gradient(circle 65px at var(--tilt-gx, 50%) var(--tilt-gy, 50%), rgba(245, 244, 239, 0.3), transparent 80%);
  transition: opacity var(--duration-fast) ease;
}
.cert-thumb-wrap.is-hover .cert-glare { opacity: 0.9; }

.cert-modal-enter-active { transition: opacity var(--duration-fast) var(--ease-smooth-out); }
.cert-modal-leave-active { transition: opacity var(--duration-quick) var(--ease-smooth-out); }
.cert-modal-enter-active .cert-modal-card { transition: transform var(--duration-fast) var(--ease-smooth-out), opacity var(--duration-fast) ease; }
.cert-modal-leave-active .cert-modal-card { transition: transform var(--duration-quick) var(--ease-smooth-out), opacity var(--duration-quick) ease; }
.cert-modal-enter-from, .cert-modal-leave-to { opacity: 0; }
.cert-modal-enter-from .cert-modal-card { opacity: 0; transform: translateY(10px) scale(var(--scale-large)); }
.cert-modal-leave-to .cert-modal-card { opacity: 0; transform: scale(0.98); }

@media (prefers-reduced-motion: reduce) {
  .cert-thumb.tilt-surface, .cert-glare, .cert-modal-enter-active, .cert-modal-leave-active {
    transform: none !important;
    transition: none !important;
  }
}
</style>
