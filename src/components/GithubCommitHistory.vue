<script setup>
import { ref, computed } from 'vue'
import { ArrowUpRight, GitCommitHorizontal, GitBranch, RefreshCw, Search } from 'lucide-vue-next'
import { useI18n } from '../composables/useI18n'
import { useGithubCommits, parseCommitType } from '../composables/useGithubCommits'
import { onSpotlightMove, playTactileSound } from '../composables/useTactile'

const { t, isTh } = useI18n()
const {
  username,
  repos,
  allCommits,
  totalCommits,
  loading,
  source,
  refresh,
} = useGithubCommits()

const selectedRepo = ref('ALL')
const searchQuery = ref('')
const expanded = ref(false)
const INITIAL_VISIBLE = 7

const currentRepoObj = computed(() => {
  if (selectedRepo.value === 'ALL') return null
  return repos.value.find((r) => r.name === selectedRepo.value) || null
})

const filteredCommits = computed(() => {
  const base =
    selectedRepo.value === 'ALL'
      ? allCommits.value
      : currentRepoObj.value?.commits || []

  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return base

  return base.filter(
    (c) =>
      c.message.toLowerCase().includes(q) ||
      c.repo.toLowerCase().includes(q) ||
      c.author.toLowerCase().includes(q) ||
      c.shortSha.toLowerCase().includes(q)
  )
})

const visibleCommits = computed(() => {
  if (expanded.value) return filteredCommits.value
  return filteredCommits.value.slice(0, INITIAL_VISIBLE)
})

const hasMore = computed(() => filteredCommits.value.length > INITIAL_VISIBLE)

function selectRepo(name) {
  if (selectedRepo.value !== name) {
    playTactileSound('click')
  }
  selectedRepo.value = name
  expanded.value = false
}

function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString(isTh.value ? 'th-TH' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  })
}

function formatRelative(iso) {
  if (!iso) return ''
  const diffMs = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diffMs / 60000)
  const hours = Math.floor(diffMs / 3600000)
  const days = Math.floor(diffMs / 86400000)
  const months = Math.floor(days / 30)
  const years = Math.floor(days / 365)

  if (isTh.value) {
    if (mins < 60) return `${Math.max(1, mins)} นาทีที่แล้ว`
    if (hours < 24) return `${hours} ชม. ที่แล้ว`
    if (days < 30) return `${days} วันที่แล้ว`
    if (months < 12) return `${months} เดือนที่แล้ว`
    return `${years} ปีที่แล้ว`
  }

  if (mins < 60) return `${Math.max(1, mins)}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 30) return `${days}d ago`
  if (months < 12) return `${months}mo ago`
  return `${years}y ago`
}

const sourceBadge = computed(() => {
  if (loading.value) return t.value.github.syncing
  if (source.value === 'live') return t.value.github.live
  if (source.value === 'cached') return t.value.github.cached
  return t.value.github.snapshot
})

function badgeClass(type) {
  switch (type) {
    case 'feat':
      return 'border-cream/45 text-cream bg-cream/[0.08]'
    case 'fix':
      return 'border-cream/35 text-cream bg-cream/[0.05]'
    default:
      return 'border-cream/20 text-cream-soft'
  }
}
</script>

<template>
  <div id="github-commits" class="pt-12 border-t border-cream/20 space-y-7">
    <!-- Clean Header & Status -->
    <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
      <div class="space-y-2 max-w-2xl">
        <div class="flex flex-wrap items-center gap-3 text-xs">
          <span class="font-mono text-cream-soft">@{{ username }}</span>
          <span class="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-0.5 border border-cream/20 text-cream-soft">
            <span class="inline-block h-1.5 w-1.5 rounded-full" :class="source === 'live' ? 'bg-cream' : 'bg-cream/55'" />
            {{ sourceBadge }}
          </span>
        </div>

        <h3 class="text-2xl sm:text-3xl font-medium tracking-[-0.015em] text-cream">
          {{ t.github.heading }}
        </h3>
        <p class="text-sm sm:text-[15px] text-cream-soft leading-relaxed">
          {{ t.github.subtitle }}
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-5 shrink-0 text-sm">
        <div class="flex items-center gap-4 font-mono text-xs text-cream-muted border-r border-cream/15 pr-5">
          <span><strong class="text-cream font-medium">{{ repos.length }}</strong> {{ t.github.reposLabel }}</span>
          <span><strong class="text-cream font-medium">{{ totalCommits }}</strong> {{ t.github.commitsLabel }}</span>
        </div>

        <button
          type="button"
          @click="refresh"
          :disabled="loading"
          class="inline-flex items-center gap-1.5 cursor-pointer text-xs font-medium text-cream-soft hover:text-cream transition-colors disabled:opacity-40"
        >
          <RefreshCw :size="14" :stroke-width="1.6" :class="loading && 'animate-spin'" />
          <span>{{ t.github.refresh }}</span>
        </button>

        <a
          :href="`https://github.com/${username}`"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 text-xs font-medium text-cream border-b border-cream/45 pb-0.5 hover:opacity-75"
        >
          <span>GitHub</span>
          <ArrowUpRight :size="14" :stroke-width="1.6" />
        </a>
      </div>
    </div>

    <!-- Split Explorer: Left Repository Rail + Right Commit Feed -->
    <div class="grid grid-cols-1 xl:grid-cols-12 border border-cream/15 bg-[#0f0f0e]">
      <!-- Left Rail -->
      <aside class="xl:col-span-4 border-b xl:border-b-0 xl:border-r border-cream/15 flex flex-col">
        <div class="px-5 py-3.5 border-b border-cream/15 flex items-center justify-between text-xs font-medium text-cream-muted">
          <span>{{ t.github.repositoriesTitle }}</span>
          <span class="font-mono">{{ repos.length }}</span>
        </div>

        <div class="divide-y divide-cream/10">
          <button
            type="button"
            @click="selectRepo('ALL')"
            class="w-full text-left px-5 py-4 cursor-pointer transition-colors duration-200 flex items-center justify-between gap-3"
            :class="
              selectedRepo === 'ALL'
                ? 'bg-cream/[0.09] text-cream'
                : 'text-cream-soft hover:bg-cream/[0.03] hover:text-cream'
            "
          >
            <div class="min-w-0">
              <p class="text-sm font-medium truncate">{{ t.github.allRepos }}</p>
              <p class="text-xs text-cream-muted mt-0.5">{{ t.github.allReposDesc }}</p>
            </div>
            <span class="font-mono text-xs text-cream-soft shrink-0">{{ totalCommits }}</span>
          </button>

          <button
            v-for="repo in repos"
            :key="repo.name"
            type="button"
            @click="selectRepo(repo.name)"
            class="w-full text-left px-5 py-4 cursor-pointer transition-colors duration-200"
            :class="
              selectedRepo === repo.name
                ? 'bg-cream/[0.09] text-cream'
                : 'text-cream-soft hover:bg-cream/[0.03] hover:text-cream'
            "
          >
            <div class="flex items-baseline justify-between gap-3">
              <span class="font-mono text-sm font-medium truncate">{{ repo.name }}</span>
              <span class="font-mono text-xs text-cream-muted shrink-0">{{ repo.commits.length }}</span>
            </div>

            <div class="mt-1.5 flex items-center justify-between gap-2 text-xs text-cream-muted">
              <span class="font-mono truncate">
                {{ repo.language || (repo.fork ? 'Fork' : 'Source') }}
              </span>
              <span class="font-mono shrink-0">{{ formatDate(repo.pushedAt) }}</span>
            </div>
          </button>
        </div>
      </aside>

      <!-- Right Commit Feed -->
      <div class="xl:col-span-8 flex flex-col min-w-0">
        <div class="px-5 py-3.5 border-b border-cream/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#131311]">
          <div class="flex items-center gap-3 min-w-0 flex-wrap">
            <GitCommitHorizontal :size="16" :stroke-width="1.6" class="text-cream-soft shrink-0" />
            <span class="font-mono text-sm font-medium text-cream truncate">
              {{ currentRepoObj ? currentRepoObj.fullName : `${username} / *` }}
            </span>
            <span
              v-if="currentRepoObj"
              class="inline-flex items-center gap-1 font-mono text-xs text-cream-muted border border-cream/15 px-2 py-0.5"
            >
              <GitBranch :size="11" :stroke-width="1.6" />
              {{ currentRepoObj.defaultBranch }}
            </span>
            <a
              v-if="currentRepoObj"
              :href="currentRepoObj.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 text-xs font-medium text-cream-soft hover:text-cream transition-colors"
            >
              <span>{{ t.github.openRepo }}</span>
              <ArrowUpRight :size="13" :stroke-width="1.6" />
            </a>
          </div>

          <div class="relative w-full sm:w-60 shrink-0">
            <Search :size="14" :stroke-width="1.6" class="absolute left-3 top-1/2 -translate-y-1/2 text-cream-muted pointer-events-none" />
            <input
              v-model="searchQuery"
              type="text"
              :placeholder="t.github.searchPlaceholder"
              class="w-full bg-[#0a0a0a] border border-cream/20 pl-9 pr-3 py-1.5 text-xs font-mono text-cream placeholder-cream-muted focus:outline-none focus:border-cream/60 transition-colors"
            />
          </div>
        </div>

        <div
          v-if="currentRepoObj && currentRepoObj.description"
          class="px-5 py-3 border-b border-cream/10 text-sm text-cream-soft bg-[#0c0c0b]"
        >
          {{ currentRepoObj.description }}
        </div>

        <Transition name="commit-swap" mode="out-in">
          <div v-if="visibleCommits.length > 0" :key="`${selectedRepo}-${searchQuery}`" class="divide-y divide-cream/10">
            <a
              v-for="(commit, cIdx) in visibleCommits"
              :key="`${commit.repo}-${commit.sha}`"
              :href="commit.url"
              target="_blank"
              rel="noopener noreferrer"
              @pointermove="onSpotlightMove"
              :style="{ '--row-idx': Math.min(cIdx, 6) }"
              class="commit-row spot-surface group grid grid-cols-1 sm:grid-cols-12 gap-y-2 sm:gap-x-4 px-5 py-4 items-baseline"
            >
              <div class="relative z-10 sm:col-span-3 flex items-center gap-2.5 shrink-0">
                <span class="font-mono text-xs font-medium text-cream underline-offset-4 group-hover:underline">
                  {{ commit.shortSha }}
                </span>
                <span
                  class="font-mono text-[11px] uppercase px-2 py-0.5 border leading-none"
                  :class="badgeClass(parseCommitType(commit.message).type)"
                >
                  {{ parseCommitType(commit.message).type }}
                </span>
              </div>

              <div class="relative z-10 sm:col-span-6 min-w-0 space-y-1">
                <p class="text-sm sm:text-[15px] text-cream leading-snug break-words">
                  {{ parseCommitType(commit.message).text }}
                </p>
                <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-cream-muted">
                  <span v-if="selectedRepo === 'ALL'" class="text-cream-soft">{{ commit.repo }}</span>
                  <span v-if="selectedRepo === 'ALL'" class="opacity-40">·</span>
                  <span>{{ commit.author }}</span>
                </div>
              </div>

              <div class="relative z-10 sm:col-span-3 flex items-center justify-between sm:justify-end gap-3 text-right shrink-0">
                <div class="font-mono">
                  <p class="text-xs text-cream-soft">{{ formatDate(commit.date) }}</p>
                  <p class="text-xs text-cream-muted">{{ formatRelative(commit.date) }}</p>
                </div>
                <ArrowUpRight
                  :size="15"
                  :stroke-width="1.6"
                  class="text-cream-muted group-hover:text-cream group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0"
                />
              </div>
            </a>
          </div>

          <div v-else key="empty" class="px-5 py-12 text-center text-sm text-cream-muted">
            {{ t.github.noMatches }}
          </div>
        </Transition>

        <div
          v-if="hasMore"
          class="px-5 py-3.5 border-t border-cream/15 flex items-center justify-between text-xs bg-[#131311]"
        >
          <span class="font-mono text-cream-muted">
            {{ visibleCommits.length }} / {{ filteredCommits.length }} {{ t.github.commitsLabel }}
          </span>

          <button
            type="button"
            @click="expanded = !expanded"
            class="cursor-pointer font-medium text-cream border-b border-cream/45 pb-0.5 hover:opacity-75"
          >
            {{ expanded ? t.github.showLess : `${t.github.showAll} (${filteredCommits.length})` }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes commit-rise {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

.commit-row {
  animation: commit-rise var(--duration-fast) var(--ease-smooth-out) both;
  animation-delay: calc(var(--row-idx, 0) * var(--duration-stagger));
}

.commit-swap-enter-active,
.commit-swap-leave-active {
  transition: opacity var(--duration-quick) var(--ease-smooth-out), filter var(--duration-quick) ease;
}
.commit-swap-enter-from,
.commit-swap-leave-to {
  opacity: 0;
  filter: blur(var(--blur-small));
}

@media (prefers-reduced-motion: reduce) {
  .commit-row,
  .commit-swap-enter-active,
  .commit-swap-leave-active {
    animation: none !important;
    transition: none !important;
    filter: none !important;
  }
}
</style>
