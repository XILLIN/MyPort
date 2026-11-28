<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import {
  Activity,
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  GitCommitHorizontal,
  Layers,
  Maximize2,
  Terminal,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-vue-next'
import { useI18n } from '../composables/useI18n'
import { projectBlueprints } from '../data/projectBlueprints'
import { playTactileSound } from '../composables/useTactile'

const props = defineProps({
  docId: {
    type: String,
    required: true,
  },
})

const { isTh } = useI18n()
const baseUrl = import.meta.env.BASE_URL

const blueprint = computed(() => projectBlueprints[props.docId] || null)
const diagramSrc = computed(() =>
  blueprint.value?.diagram ? `${baseUrl}${blueprint.value.diagram}` : ''
)

const activeTab = ref(blueprint.value?.diagram ? 'diagram' : 'flow')
const activeNodeIdx = ref(0)
const copied = ref(false)
const lightboxOpen = ref(false)
const zoomLevel = ref(1)
let copyTimer = null

const selectedNode = computed(() => {
  if (!blueprint.value?.nodes?.length) return null
  return blueprint.value.nodes[activeNodeIdx.value] || blueprint.value.nodes[0]
})

watch(
  () => props.docId,
  () => {
    activeTab.value = blueprint.value?.diagram ? 'diagram' : 'flow'
    activeNodeIdx.value = 0
    copied.value = false
    lightboxOpen.value = false
    zoomLevel.value = 1
  }
)

function handleKeydown(e) {
  if (e.key === 'Escape' && lightboxOpen.value) {
    e.stopPropagation()
    lightboxOpen.value = false
    zoomLevel.value = 1
    playTactileSound('click')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown, true)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown, true)
})

function switchTab(tab) {
  if (activeTab.value === tab) return
  activeTab.value = tab
  playTactileSound('click')
}

function selectNode(idx) {
  activeNodeIdx.value = idx
  playTactileSound('click')
}

function openLightbox() {
  lightboxOpen.value = true
  zoomLevel.value = 1
  playTactileSound('paper')
}

function closeLightbox() {
  lightboxOpen.value = false
  zoomLevel.value = 1
  playTactileSound('click')
}

function adjustZoom(delta) {
  const next = Math.min(2.25, Math.max(1, Number((zoomLevel.value + delta).toFixed(2))))
  zoomLevel.value = next
  playTactileSound('click')
}

async function copyTerminal() {
  if (!blueprint.value?.terminalLines) return
  try {
    await navigator.clipboard.writeText(blueprint.value.terminalLines.join('\n'))
    copied.value = true
    playTactileSound('success')
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    // Ignore cleanly
  }
}
</script>

<template>
  <div v-if="blueprint" class="border border-cream/20 bg-[#0b0b0a] overflow-hidden">
    <!-- Top Blueprint Header & Interactive View Tabs -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 border-b border-cream/15 bg-[#111110]">
      <div class="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/55 min-w-0">
        <span class="inline-block h-1.5 w-1.5 rounded-full bg-cream shrink-0" />
        <span class="truncate">{{ blueprint.protocol }}</span>
      </div>

      <div class="inline-flex flex-wrap items-center gap-1 border border-cream/15 bg-[#0a0a0a] p-0.5 font-mono text-[10px] uppercase tracking-[0.14em] self-start sm:self-auto shrink-0">
        <button
          v-if="diagramSrc"
          type="button"
          @click="switchTab('diagram')"
          class="inline-flex items-center gap-1.5 cursor-pointer px-2.5 py-1 transition-colors duration-200"
          :class="activeTab === 'diagram' ? 'bg-cream text-[#0a0a0a]' : 'text-cream/60 hover:text-cream'"
        >
          <Layers :size="12" :stroke-width="1.6" />
          <span>{{ isTh ? 'แผนผัง SVG' : 'Blueprint' }}</span>
        </button>
        <button
          type="button"
          @click="switchTab('flow')"
          class="inline-flex items-center gap-1.5 cursor-pointer px-2.5 py-1 transition-colors duration-200"
          :class="activeTab === 'flow' ? 'bg-cream text-[#0a0a0a]' : 'text-cream/60 hover:text-cream'"
        >
          <GitCommitHorizontal :size="12" :stroke-width="1.6" />
          <span>{{ isTh ? 'ลำดับระบบ' : 'Flow' }}</span>
        </button>
        <button
          type="button"
          @click="switchTab('telemetry')"
          class="inline-flex items-center gap-1.5 cursor-pointer px-2.5 py-1 transition-colors duration-200"
          :class="activeTab === 'telemetry' ? 'bg-cream text-[#0a0a0a]' : 'text-cream/60 hover:text-cream'"
        >
          <Activity :size="12" :stroke-width="1.6" />
          <span>{{ isTh ? 'ประสิทธิภาพ' : 'Metrics' }}</span>
        </button>
        <button
          type="button"
          @click="switchTab('terminal')"
          class="inline-flex items-center gap-1.5 cursor-pointer px-2.5 py-1 transition-colors duration-200"
          :class="activeTab === 'terminal' ? 'bg-cream text-[#0a0a0a]' : 'text-cream/60 hover:text-cream'"
        >
          <Terminal :size="12" :stroke-width="1.6" />
          <span>{{ isTh ? 'โค้ด / Log' : 'Terminal' }}</span>
        </button>
      </div>
    </div>

    <!-- Interactive Panel Body -->
    <Transition name="bp-fade" mode="out-in">
      <!-- TAB 0: Full Vector Architecture SVG Blueprint (when provided) -->
      <div v-if="activeTab === 'diagram' && diagramSrc" key="diagram" class="bg-[#0a0a0a]">
        <div class="group relative overflow-hidden cursor-zoom-in" @click="openLightbox">
          <img
            :src="diagramSrc"
            :alt="blueprint.protocol"
            class="w-full h-auto block select-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
          />
          <div class="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0a0a0a]/90 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
          <div class="absolute bottom-3 right-3 inline-flex items-center gap-2 border border-cream/35 bg-[#0a0a0a]/85 backdrop-blur-xs px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cream transition-colors group-hover:bg-cream group-hover:text-[#0a0a0a]">
            <Maximize2 :size="12" :stroke-width="1.6" />
            <span>{{ isTh ? 'ขยายดูแผนผังเต็มจอ' : 'Inspect Fullscreen' }}</span>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-t border-cream/15 bg-[#10100e] font-mono text-[10px] uppercase tracking-[0.16em] text-cream/55">
          <span>{{ blueprint.diagramCode || 'TECHNICAL ARCHITECTURE BLUEPRINT' }}</span>
          <div class="flex items-center gap-4">
            <button
              type="button"
              @click="openLightbox"
              class="inline-flex items-center gap-1 cursor-pointer text-cream/80 hover:text-cream transition-colors"
            >
              <ZoomIn :size="12" :stroke-width="1.6" />
              <span>{{ isTh ? 'ซูมดูละเอียด' : 'Zoom' }}</span>
            </button>
            <a
              :href="diagramSrc"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 text-cream/80 hover:text-cream transition-colors"
            >
              <span>{{ isTh ? 'เปิดไฟล์ SVG' : 'Open SVG' }}</span>
              <ArrowUpRight :size="12" :stroke-width="1.6" />
            </a>
          </div>
        </div>
      </div>

      <!-- TAB 1: Interactive System Architecture Flow Diagram -->
      <div v-else-if="activeTab === 'flow'" key="flow" class="bp-grid p-4 sm:p-5 space-y-4">
        <div
          class="grid grid-cols-1 gap-2.5"
          :class="blueprint.nodes.length >= 5 ? 'sm:grid-cols-5' : 'sm:flex sm:items-center sm:gap-0'"
        >
          <template v-for="(node, idx) in blueprint.nodes" :key="node.id">
            <button
              type="button"
              @click="selectNode(idx)"
              @pointerenter="activeNodeIdx = idx"
              class="bp-node relative flex-1 text-left cursor-pointer border p-3 transition-all duration-200 min-w-0"
              :class="
                activeNodeIdx === idx
                  ? 'border-cream bg-[#181715] text-cream shadow-[0_8px_24px_rgba(0,0,0,0.45)]'
                  : 'border-cream/20 bg-[#10100e]/90 text-cream/70 hover:border-cream/45 hover:text-cream'
              "
            >
              <div class="flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.14em]">
                <span class="truncate" :class="activeNodeIdx === idx ? 'text-cream/85' : 'text-cream/45'">
                  {{ String(idx + 1).padStart(2, '0') }} · {{ node.layer }}
                </span>
                <span
                  class="inline-block h-1.5 w-1.5 rounded-full transition-transform shrink-0"
                  :class="activeNodeIdx === idx ? 'bg-cream scale-125' : 'bg-cream/25'"
                />
              </div>
              <p class="mt-1.5 font-mono text-xs text-cream truncate">
                {{ node.label }}
              </p>
              <p class="mt-0.5 text-[11px] text-cream/50 truncate">
                {{ node.sub }}
              </p>
            </button>

            <!-- Animated Signal Connector Between Nodes (for <= 4 nodes) -->
            <div
              v-if="blueprint.nodes.length < 5 && idx < blueprint.nodes.length - 1"
              aria-hidden="true"
              class="hidden sm:flex items-center justify-center w-6 shrink-0 relative"
            >
              <span class="h-px w-full bg-cream/25 relative overflow-hidden">
                <span
                  class="signal-pulse absolute inset-y-0 w-3 bg-cream"
                  :style="{ animationDelay: `${idx * 350}ms` }"
                />
              </span>
            </div>
          </template>
        </div>

        <!-- Live Node Inspector Bar -->
        <div
          v-if="selectedNode"
          class="border border-cream/15 bg-[#121210] px-4 py-3 flex items-start gap-3 text-xs"
        >
          <Cpu :size="14" :stroke-width="1.5" class="text-cream/65 shrink-0 mt-0.5" />
          <div class="space-y-0.5 min-w-0">
            <p class="font-mono text-[10px] uppercase tracking-[0.16em] text-cream/55">
              {{ selectedNode.layer }} // {{ selectedNode.label }}
            </p>
            <p class="text-cream/85 leading-relaxed">
              {{ isTh ? selectedNode.detailTh : selectedNode.detailEn }}
            </p>
          </div>
        </div>
      </div>

      <!-- TAB 2: Performance Telemetry & System Specs -->
      <div v-else-if="activeTab === 'telemetry'" key="telemetry" class="bp-grid p-4 sm:p-5">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div
            v-for="(m, idx) in blueprint.metrics"
            :key="m.label"
            class="border border-cream/15 bg-[#121210] p-3.5 space-y-2.5"
          >
            <div class="flex items-baseline justify-between gap-2 font-mono">
              <span class="text-[10px] uppercase tracking-[0.16em] text-cream/45">{{ m.label }}</span>
              <span class="text-xs text-cream">{{ m.value }}</span>
            </div>
            <div class="h-1 w-full bg-cream/10 overflow-hidden">
              <div
                class="metric-bar h-full bg-cream/80"
                :style="{ width: `${m.fill}%`, animationDelay: `${idx * 60}ms` }"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 3: Sanitized Terminal Log / Exports Contract -->
      <div v-else key="terminal" class="bg-[#080807]">
        <div class="flex items-center justify-between px-4 py-2 border-b border-cream/10 font-mono text-[10px] text-cream/45">
          <span>{{ blueprint.terminalTitle }}</span>
          <button
            type="button"
            @click="copyTerminal"
            class="inline-flex items-center gap-1 cursor-pointer uppercase tracking-[0.14em] text-cream/60 hover:text-cream transition-colors"
          >
            <Check v-if="copied" :size="11" :stroke-width="1.8" />
            <Copy v-else :size="11" :stroke-width="1.5" />
            <span>{{ copied ? (isTh ? 'คัดลอกแล้ว' : 'Copied') : (isTh ? 'คัดลอก' : 'Copy') }}</span>
          </button>
        </div>

        <pre class="p-4 overflow-x-auto font-mono text-[11px] sm:text-xs leading-relaxed text-cream/80"><code><span
          v-for="(line, i) in blueprint.terminalLines"
          :key="i"
          class="block"
        ><span class="inline-block w-6 select-none text-cream/25">{{ String(i + 1).padStart(2, '0') }}</span>{{ line }}</span></code></pre>
      </div>
    </Transition>

    <!-- Fullscreen Zoomable SVG Blueprint Lightbox -->
    <Teleport to="body">
      <Transition name="bp-modal">
        <div
          v-if="lightboxOpen && diagramSrc"
          class="fixed inset-0 z-[60] flex flex-col bg-[#070706]/95 backdrop-blur-md text-cream font-hn"
          role="dialog"
          aria-modal="true"
          :aria-label="blueprint.protocol"
        >
          <!-- Top Bar -->
          <div class="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 border-b border-cream/15 bg-[#0e0e0d]">
            <div class="font-mono text-[11px] uppercase tracking-[0.16em] text-cream/75">
              <span>{{ blueprint.diagramCode || 'ARCHITECTURE BLUEPRINT' }}</span>
              <span class="hidden sm:inline text-cream/35"> · {{ blueprint.protocol }}</span>
            </div>

            <div class="flex items-center gap-2 font-mono text-xs">
              <button
                type="button"
                @click="adjustZoom(-0.25)"
                :disabled="zoomLevel <= 1"
                class="cursor-pointer border border-cream/20 p-1.5 text-cream/75 hover:border-cream hover:text-cream disabled:opacity-30 transition-colors"
                :aria-label="isTh ? 'ซูมออก' : 'Zoom out'"
              >
                <ZoomOut :size="14" :stroke-width="1.6" />
              </button>
              <span class="w-12 text-center text-[11px] tabular-nums text-cream/80">
                {{ Math.round(zoomLevel * 100) }}%
              </span>
              <button
                type="button"
                @click="adjustZoom(0.25)"
                :disabled="zoomLevel >= 2.25"
                class="cursor-pointer border border-cream/20 p-1.5 text-cream/75 hover:border-cream hover:text-cream disabled:opacity-30 transition-colors"
                :aria-label="isTh ? 'ซูมเข้า' : 'Zoom in'"
              >
                <ZoomIn :size="14" :stroke-width="1.6" />
              </button>

              <a
                :href="diagramSrc"
                target="_blank"
                rel="noopener noreferrer"
                class="ml-2 inline-flex items-center gap-1 border border-cream/25 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-cream/85 hover:border-cream hover:text-cream transition-colors"
              >
                <span>SVG</span>
                <ArrowUpRight :size="12" :stroke-width="1.6" />
              </a>

              <button
                type="button"
                @click="closeLightbox"
                class="ml-1 cursor-pointer border border-cream/25 p-1.5 text-cream/80 hover:bg-cream hover:text-[#0a0a0a] transition-colors"
                :aria-label="isTh ? 'ปิด' : 'Close'"
              >
                <X :size="16" :stroke-width="1.6" />
              </button>
            </div>
          </div>

          <!-- Scrollable Zoom Canvas -->
          <div class="flex-1 overflow-auto p-4 sm:p-8 flex items-center justify-center" @click.self="closeLightbox">
            <img
              :src="diagramSrc"
              :alt="blueprint.protocol"
              class="block border border-cream/15 shadow-2xl transition-[width] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
              :style="{ width: `${zoomLevel * 100}%`, maxWidth: zoomLevel === 1 ? '1600px' : 'none' }"
            />
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.bp-grid {
  background-image:
    linear-gradient(rgba(239, 238, 233, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(239, 238, 233, 0.04) 1px, transparent 1px);
  background-size: 22px 22px;
}

@keyframes signal-travel {
  0% {
    transform: translateX(-100%);
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  80% {
    opacity: 1;
  }
  100% {
    transform: translateX(260%);
    opacity: 0;
  }
}

.signal-pulse {
  animation: signal-travel 1.8s var(--ease-smooth-out) infinite;
}

@keyframes bar-grow {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

.metric-bar {
  transform-origin: left center;
  animation: bar-grow 420ms var(--ease-smooth-out) both;
}

.bp-fade-enter-active,
.bp-fade-leave-active {
  transition: opacity var(--duration-quick) ease, filter var(--duration-quick) ease;
}
.bp-fade-enter-from,
.bp-fade-leave-to {
  opacity: 0;
  filter: blur(var(--blur-small));
}

.bp-modal-enter-active {
  transition: opacity var(--duration-fast) var(--ease-smooth-out);
}
.bp-modal-leave-active {
  transition: opacity var(--duration-quick) var(--ease-smooth-out);
}
.bp-modal-enter-from,
.bp-modal-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .signal-pulse,
  .metric-bar,
  .bp-fade-enter-active,
  .bp-fade-leave-active,
  .bp-modal-enter-active,
  .bp-modal-leave-active {
    animation: none !important;
    transition: none !important;
    filter: none !important;
  }
}
</style>
