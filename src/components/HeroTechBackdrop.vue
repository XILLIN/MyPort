<script setup>
defineProps({
  pointerX: { type: Number, default: 0 },
  pointerY: { type: Number, default: 0 },
})

const laneTop = [
  { id: 'cfx', label: 'Cfx.re', sub: 'FXSERVER' },
  { id: 'fivem', label: 'FiveM', sub: 'BUILD 3095' },
  { id: 'gtav', label: 'GTA V', sub: 'NATIVES' },
  { id: 'lua', label: 'Lua 5.4', sub: '0.00ms' },
  { id: 'onesync', label: 'OneSync', sub: 'INFINITY' },
  { id: 'esx', label: 'ESX Legacy', sub: 'MODULAR' },
  { id: 'sac', label: 'SAC Core', sub: 'RING-3' },
  { id: 'linux', label: 'Linux Ops', sub: 'SYSTEMD' },
]

const laneMid = [
  { id: 'rust', label: 'Rust', sub: 'ZERO-HANDLE' },
  { id: 'axum', label: 'Axum', sub: 'ASYNC API' },
  { id: 'tauri', label: 'Tauri v2', sub: 'LAUNCHER' },
  { id: 'wss', label: 'WSS · HMAC', sub: 'SHA-256' },
  { id: 'nodejs', label: 'Node.js', sub: 'BACKEND' },
  { id: 'mysql', label: 'MySQL 8', sub: 'OXMYSQL' },
  { id: 'mongodb', label: 'MongoDB', sub: 'DOCUMENTS' },
  { id: 'git', label: 'Git', sub: 'CI / DEPLOY' },
]

const laneBottom = [
  { id: 'typescript', label: 'TypeScript', sub: 'STRICT' },
  { id: 'svelte', label: 'Svelte 5', sub: 'NUI ENGINE' },
  { id: 'vue', label: 'Vue 3', sub: 'VITE' },
  { id: 'nextjs', label: 'Next.js', sub: 'FULL-STACK' },
  { id: 'tailwind', label: 'Tailwind', sub: 'UI TOKENS' },
  { id: 'python', label: 'Python', sub: 'AUTOMATION' },
  { id: 'fivem', label: 'Routing Buckets', sub: '13 WORLDS' },
  { id: 'cfx', label: 'syn_* Suite', sub: '19 MODULES' },
]

const leftCodeLines = [
  "fx_version 'cerulean'",
  "game 'gta5'",
  "lua54 'yes'",
  "RegisterNetEvent('syn:guard:verify', function(token)",
  '  local src = source',
  '  SetPlayerRoutingBucket(src, world.bucketId)',
  '  TriggerClientEvent("syn:hud:sync", src, state)',
  'end)',
  'CreateThread(function() -- resmon: 0.00ms',
  '  while active do Wait(1000) end',
  'end)',
  '-- CFX.RE // BUILD 3095 // ONESYNC INFINITY',
]

const rightCodeLines = [
  '#[tokio::main]',
  'async fn sac_verify_session(State(ctx): State<SacState>) {',
  '  let risk = engine.score_telemetry(&packet).await;',
  '  if risk >= TIER_3_BAN { ctx.revoke_hwid(id)?; }',
  '}',
  '// Zero-Handle Ring-3 Snapshot (Toolhelp32)',
  'wss://sac.synorigin.dev/v1/heartbeat [HMAC-SHA256]',
  'syn_watcher :: NUI Worker heartbeat OK (0.01ms)',
  'oxmysql.prepare.await("SELECT * FROM users WHERE id=?")',
  'Tauri v2 :: IPC Bridge -> FXServer Deferral Verified',
  '// SYN-ORIGIN // BACKEND & SECURITY PIPELINE',
]
</script>

<template>
  <div
    aria-hidden="true"
    class="anim-fade-in hero-tech-backdrop pointer-events-none absolute inset-0 z-[2] overflow-hidden select-none"
    style="animation-delay: 220ms"
  >
    <!-- 1. Architectural GTA V / CFX Tactical Grid & Radar Telemetry -->
    <div
      class="absolute inset-0 transition-transform duration-700 ease-out"
      :style="{
        transform: `translate3d(${(pointerX * 4).toFixed(1)}px, ${(pointerY * 3).toFixed(1)}px, 0)`,
      }"
    >
      <div class="tech-grid absolute inset-0" />

      <!-- Los Santos / CFX subtle radar rings on outer flanks -->
      <svg
        class="hidden md:block absolute -left-24 top-1/2 -translate-y-1/2 h-[66vh] w-[66vh] text-cream/[0.065]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="200" cy="200" r="175" stroke="currentColor" stroke-width="1" stroke-dasharray="4 8" />
        <circle cx="200" cy="200" r="128" stroke="currentColor" stroke-width="1" />
        <circle cx="200" cy="200" r="76" stroke="currentColor" stroke-width="0.75" stroke-dasharray="2 6" />
        <line x1="200" y1="12" x2="200" y2="388" stroke="currentColor" stroke-width="0.75" />
        <line x1="12" y1="200" x2="388" y2="200" stroke="currentColor" stroke-width="0.75" />
        <path d="M194 42 L200 32 L206 42" stroke="currentColor" stroke-width="1.2" />
      </svg>

      <svg
        class="hidden md:block absolute -right-24 top-1/2 -translate-y-1/2 h-[66vh] w-[66vh] text-cream/[0.065]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="200" cy="200" r="175" stroke="currentColor" stroke-width="1" stroke-dasharray="6 10" />
        <circle cx="200" cy="200" r="118" stroke="currentColor" stroke-width="1" />
        <rect x="148" y="148" width="104" height="104" stroke="currentColor" stroke-width="0.75" stroke-dasharray="3 5" />
        <line x1="200" y1="16" x2="200" y2="384" stroke="currentColor" stroke-width="0.75" />
        <line x1="16" y1="200" x2="384" y2="200" stroke="currentColor" stroke-width="0.75" />
      </svg>

      <!-- Subtle CFX / GTA V telemetry markers -->
      <div class="hidden xl:flex absolute left-10 top-[14%] flex-col gap-1 font-mono text-[10px] tracking-[0.2em] text-cream/[0.18] uppercase">
        <span>CFX.RE // GTA V</span>
        <span>BUILD 3095 · ONESYNC</span>
      </div>
      <div class="hidden xl:flex absolute right-10 bottom-[14%] flex-col items-end gap-1 font-mono text-[10px] tracking-[0.2em] text-cream/[0.18] uppercase">
        <span>FXSERVER // SAC-CORE</span>
        <span>RESMON 0.00–0.01MS</span>
      </div>
    </div>

    <!-- 2. Ambient Scrolling Lua / FiveM & Rust / Backend Code Columns (Outer Flanks) -->
    <div
      class="code-flank-mask hidden lg:flex absolute inset-y-[15%] left-6 xl:left-10 w-[300px] overflow-hidden transition-transform duration-700 ease-out"
      :style="{
        transform: `translate3d(${(pointerX * 6).toFixed(1)}px, ${(pointerY * 4).toFixed(1)}px, 0)`,
      }"
    >
      <div class="code-stream-up flex flex-col font-mono text-[11px] leading-relaxed text-cream/[0.14] whitespace-nowrap">
        <div v-for="copy in 2" :key="`lg-${copy}`" class="flex flex-col gap-3 pb-3">
          <span v-for="(line, i) in leftCodeLines" :key="`lc-${copy}-${i}`">{{ line }}</span>
        </div>
      </div>
    </div>

    <div
      class="code-flank-mask hidden lg:flex absolute inset-y-[15%] right-6 xl:right-10 w-[320px] justify-end overflow-hidden transition-transform duration-700 ease-out"
      :style="{
        transform: `translate3d(${(pointerX * 6).toFixed(1)}px, ${(pointerY * 4).toFixed(1)}px, 0)`,
      }"
    >
      <div class="code-stream-down flex flex-col items-end font-mono text-[11px] leading-relaxed text-cream/[0.14] whitespace-nowrap">
        <div v-for="copy in 2" :key="`rg-${copy}`" class="flex flex-col items-end gap-3 pb-3">
          <span v-for="(line, i) in rightCodeLines" :key="`rc-${copy}-${i}`">{{ line }}</span>
        </div>
      </div>
    </div>

    <!-- 3. Multi-Lane Seamless Infinite Running Tech Icon Ribbons -->
    <div
      class="absolute inset-x-0 top-[18dvh] sm:top-[22dvh] bottom-[16dvh] sm:bottom-[17dvh] flex flex-col justify-between transition-transform duration-700 ease-out"
      :style="{
        transform: `translate3d(${(pointerX * 8).toFixed(1)}px, ${(pointerY * 4).toFixed(1)}px, 0)`,
      }"
    >
      <!-- Lane 1: CFX / GTA V / FiveM / Core Systems (Glides Left) -->
      <div class="marquee-lane opacity-[0.42] sm:opacity-[0.54]">
        <div class="marquee-track marquee-left" style="--marquee-duration: 84s">
          <div v-for="copy in 2" :key="`tg-${copy}`" class="marquee-group">
            <div v-for="(item, idx) in [...laneTop, ...laneTop]" :key="`t-${copy}-${idx}`" class="tech-chip">
              <svg class="h-4 w-4 sm:h-[18px] sm:w-[18px] shrink-0 text-cream/95" viewBox="0 0 24 24" fill="none">
                <template v-if="item.id === 'cfx'">
                  <polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2" stroke="currentColor" stroke-width="1.6" />
                  <path d="M14.8 9.2a3.8 3.8 0 1 0 0 5.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                  <circle cx="15.5" cy="12" r="1.2" fill="currentColor" />
                </template>
                <template v-else-if="item.id === 'fivem'">
                  <path d="M4.5 20L10.2 4h3.2L7.7 20H4.5z" fill="currentColor" />
                  <path d="M11.6 13.8L14.2 6.6h3.1l-2.6 7.2h-3.1z" fill="currentColor" opacity="0.85" />
                  <path d="M15.4 20l2.1-5.8h3L18.4 20h-3z" fill="currentColor" opacity="0.7" />
                </template>
                <template v-else-if="item.id === 'gtav'">
                  <rect x="2.5" y="4" width="19" height="16" rx="1.5" stroke="currentColor" stroke-width="1.4" />
                  <path d="M7.5 8l4.5 8.5L16.5 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M6.5 8h2.6M14.9 8h2.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
                </template>
                <template v-else-if="item.id === 'lua'">
                  <circle cx="11.5" cy="12.5" r="7" stroke="currentColor" stroke-width="1.6" />
                  <circle cx="13.8" cy="10.2" r="2" fill="currentColor" />
                  <circle cx="18.8" cy="5.2" r="1.8" fill="currentColor" />
                  <path d="M19.5 9.5a8.5 8.5 0 0 1-11.2 10.2" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 2.5" />
                </template>
                <template v-else-if="item.id === 'onesync'">
                  <path d="M18.2 16c-2.2 0-3.7-2-6.2-4s-4-4-6.2-4a4 4 0 1 0 0 8c2.2 0 3.7-2 6.2-4s4-4 6.2-4a4 4 0 1 1 0 8z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
                </template>
                <template v-else-if="item.id === 'esx'">
                  <polygon points="12,3 21,7.8 12,12.6 3,7.8" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                  <path d="M3 12.2l9 4.8 9-4.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M3 16.5l9 4.8 9-4.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </template>
                <template v-else-if="item.id === 'sac'">
                  <path d="M12 2.8L4.5 6v5.5c0 4.9 3.2 8.7 7.5 9.9 4.3-1.2 7.5-5 7.5-9.9V6L12 2.8z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
                  <circle cx="12" cy="11.5" r="2.6" stroke="currentColor" stroke-width="1.4" />
                  <path d="M12 7.2v1.4M12 14.4v1.4M7.8 11.5h1.4M14.8 11.5h1.4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
                </template>
                <template v-else>
                  <rect x="3" y="4.5" width="18" height="15" rx="2" stroke="currentColor" stroke-width="1.6" />
                  <path d="M7 9.5l3 2.5-3 2.5M12.5 14.5h4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
                </template>
              </svg>
              <span class="font-mono text-[11px] sm:text-xs font-medium tracking-[0.06em] text-cream/90">
                {{ item.label }}
              </span>
              <span class="hidden sm:inline font-mono text-[10px] tracking-[0.12em] text-cream/45 border-l border-cream/20 pl-2">
                {{ item.sub }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Lane 2: Rust / Axum / Tauri / Backend & Database (Glides Right) -->
      <div class="marquee-lane opacity-[0.30] sm:opacity-[0.40]">
        <div class="marquee-track marquee-right" style="--marquee-duration: 98s">
          <div v-for="copy in 2" :key="`mg-${copy}`" class="marquee-group">
            <div v-for="(item, idx) in [...laneMid, ...laneMid]" :key="`m-${copy}-${idx}`" class="tech-chip">
              <svg class="h-4 w-4 sm:h-[18px] sm:w-[18px] shrink-0 text-cream/95" viewBox="0 0 24 24" fill="none">
                <template v-if="item.id === 'rust'">
                  <circle cx="12" cy="12" r="6.2" stroke="currentColor" stroke-width="1.6" />
                  <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
                  <path d="M9.6 15V9.2h2.8a1.7 1.7 0 0 1 0 3.4H9.6M12.6 12.6L14.5 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </template>
                <template v-else-if="item.id === 'axum'">
                  <path d="M4 17l5-10 3 6 3-6 5 10" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
                  <circle cx="12" cy="18" r="1.5" fill="currentColor" />
                </template>
                <template v-else-if="item.id === 'tauri'">
                  <circle cx="9" cy="9" r="2.1" fill="currentColor" />
                  <circle cx="15" cy="15" r="2.1" fill="currentColor" />
                  <path d="M4.5 11.2A6.6 6.6 0 0 1 13.4 4.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
                  <path d="M19.5 12.8a6.6 6.6 0 0 1-8.9 6.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
                </template>
                <template v-else-if="item.id === 'wss'">
                  <path d="M7 8l-4 4 4 4M17 8l4 4-4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
                  <rect x="9.5" y="9.5" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.4" />
                </template>
                <template v-else-if="item.id === 'nodejs'">
                  <polygon points="12,2.8 20,7.4 20,16.6 12,21.2 4,16.6 4,7.4" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
                  <path d="M9.2 15V9l5.6 6V9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                </template>
                <template v-else-if="item.id === 'mysql'">
                  <ellipse cx="12" cy="6" rx="7" ry="2.6" stroke="currentColor" stroke-width="1.6" />
                  <path d="M5 6v12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6" stroke="currentColor" stroke-width="1.6" />
                  <path d="M5 12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" stroke="currentColor" stroke-width="1.4" />
                </template>
                <template v-else-if="item.id === 'mongodb'">
                  <path d="M12 3c3.8 3.6 5.5 7 5.5 10.2 0 3.2-2.2 5.4-5.5 6.8-3.3-1.4-5.5-3.6-5.5-6.8C6.5 10 8.2 6.6 12 3z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
                  <path d="M12 7.5V21" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
                </template>
                <template v-else>
                  <circle cx="7" cy="6" r="2" stroke="currentColor" stroke-width="1.6" />
                  <circle cx="17" cy="9" r="2" stroke="currentColor" stroke-width="1.6" />
                  <circle cx="7" cy="18" r="2" stroke="currentColor" stroke-width="1.6" />
                  <path d="M7 8v8M17 11c0 3.5-3 4.5-8 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
                </template>
              </svg>
              <span class="font-mono text-[11px] sm:text-xs font-medium tracking-[0.06em] text-cream/90">
                {{ item.label }}
              </span>
              <span class="hidden sm:inline font-mono text-[10px] tracking-[0.12em] text-cream/45 border-l border-cream/20 pl-2">
                {{ item.sub }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Lane 3: Web Full-Stack / NUI / Languages (Glides Left) -->
      <div class="marquee-lane opacity-[0.40] sm:opacity-[0.52]">
        <div class="marquee-track marquee-left" style="--marquee-duration: 90s">
          <div v-for="copy in 2" :key="`bg-${copy}`" class="marquee-group">
            <div v-for="(item, idx) in [...laneBottom, ...laneBottom]" :key="`b-${copy}-${idx}`" class="tech-chip">
              <svg class="h-4 w-4 sm:h-[18px] sm:w-[18px] shrink-0 text-cream/95" viewBox="0 0 24 24" fill="none">
                <template v-if="item.id === 'typescript'">
                  <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="2" stroke="currentColor" stroke-width="1.6" />
                  <path d="M7 10.5h4.5M9.25 10.5v6.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
                  <path d="M16.8 11.4c-.5-.7-1.4-.9-2.2-.8-.9.1-1.6.7-1.6 1.5 0 2 3.8 1.2 3.8 3.3 0 1-.9 1.7-2 1.7-1 0-1.9-.4-2.3-1.1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                </template>
                <template v-else-if="item.id === 'svelte'">
                  <path d="M15.8 5.2c-2-1.4-4.8-1-6.2.9L7.2 9.4c-1.1 1.5-.8 3.6.7 4.7l.7.5-.5.7c-1 1.5-.6 3.5.9 4.5 2 1.4 4.8 1 6.2-.9l2.4-3.3c1.1-1.5.8-3.6-.7-4.7l-.7-.5.5-.7c1-1.5.6-3.5-.9-4.5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                </template>
                <template v-else-if="item.id === 'vue'">
                  <path d="M3 4.5h4.2L12 13l4.8-8.5H21L12 20 3 4.5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
                  <path d="M7.2 4.5L12 13l4.8-8.5" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" />
                </template>
                <template v-else-if="item.id === 'nextjs'">
                  <circle cx="12" cy="12" r="8.8" stroke="currentColor" stroke-width="1.6" />
                  <path d="M8.8 16V8.2l7.8 9.8M15.2 8.2v4.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                </template>
                <template v-else-if="item.id === 'tailwind'">
                  <path d="M5 10.5c.8-2.3 2.3-3.5 4.5-3.5 3.2 0 3.6 2.5 5.4 2.9 1.2.3 2.3-.1 3.2-1.4-.8 2.3-2.3 3.5-4.5 3.5-3.2 0-3.6-2.5-5.4-2.9-1.2-.3-2.3.1-3.2 1.4z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                  <path d="M5 16c.8-2.3 2.3-3.5 4.5-3.5 3.2 0 3.6 2.5 5.4 2.9 1.2.3 2.3-.1 3.2-1.4-.8 2.3-2.3 3.5-4.5 3.5-3.2 0-3.6-2.5-5.4-2.9-1.2-.3-2.3.1-3.2 1.4z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                </template>
                <template v-else-if="item.id === 'python'">
                  <path d="M12 4c-3.2 0-3.5 1.4-3.5 3v1.8h7v1.2H7c-1.8 0-3 1.2-3 3.3 0 2 1 3.4 2.8 3.4H8.5v-2.2c0-1.8 1.5-3.2 3.5-3.2h4c1.4 0 2.5-1.1 2.5-2.5V6.8C18.5 5.1 17 4 12 4z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" />
                  <path d="M12 20c3.2 0 3.5-1.4 3.5-3v-1.8h-7V14h8.5c1.8 0 3-1.2 3-3.3 0-2-1-3.4-2.8-3.4h-1.7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                  <circle cx="10.2" cy="6.6" r="0.9" fill="currentColor" />
                  <circle cx="13.8" cy="17.4" r="0.9" fill="currentColor" />
                </template>
                <template v-else-if="item.id === 'fivem'">
                  <path d="M4.5 20L10.2 4h3.2L7.7 20H4.5z" fill="currentColor" />
                  <path d="M11.6 13.8L14.2 6.6h3.1l-2.6 7.2h-3.1z" fill="currentColor" opacity="0.85" />
                  <path d="M15.4 20l2.1-5.8h3L18.4 20h-3z" fill="currentColor" opacity="0.7" />
                </template>
                <template v-else>
                  <polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2" stroke="currentColor" stroke-width="1.6" />
                  <path d="M14.8 9.2a3.8 3.8 0 1 0 0 5.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                  <circle cx="15.5" cy="12" r="1.2" fill="currentColor" />
                </template>
              </svg>
              <span class="font-mono text-[11px] sm:text-xs font-medium tracking-[0.06em] text-cream/90">
                {{ item.label }}
              </span>
              <span class="hidden sm:inline font-mono text-[10px] tracking-[0.12em] text-cream/45 border-l border-cream/20 pl-2">
                {{ item.sub }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 4. Soft Center Vignette so Portrait & 3D Orbit Stay Crisp Primary Focus -->
    <div
      class="absolute inset-0"
      style="background: radial-gradient(ellipse 34% 56% at 50% 54%, rgba(10, 10, 10, 0.5) 0%, rgba(10, 10, 10, 0.14) 54%, rgba(10, 10, 10, 0.56) 100%)"
    />
  </div>
</template>

<style scoped>
.tech-grid {
  background-image:
    linear-gradient(to right, rgba(245, 244, 239, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(245, 244, 239, 0.04) 1px, transparent 1px);
  background-size: 72px 72px;
  -webkit-mask-image: radial-gradient(ellipse 84% 78% at 50% 50%, #000 35%, transparent 100%);
  mask-image: radial-gradient(ellipse 84% 78% at 50% 50%, #000 35%, transparent 100%);
}

.code-flank-mask {
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%);
  mask-image: linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%);
}

@keyframes code-scroll-up {
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(0, -50%, 0);
  }
}

@keyframes code-scroll-down {
  from {
    transform: translate3d(0, -50%, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
}

.code-stream-up {
  animation: code-scroll-up 34s linear infinite;
  will-change: transform;
}

.code-stream-down {
  animation: code-scroll-down 38s linear infinite;
  will-change: transform;
}

.marquee-lane {
  overflow: hidden;
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%);
  mask-image: linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%);
}

.marquee-track {
  display: flex;
  align-items: center;
  width: max-content;
  will-change: transform;
}

.marquee-group {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding-right: 0.9rem;
  flex-shrink: 0;
}

@media (min-width: 640px) {
  .marquee-group {
    gap: 1.25rem;
    padding-right: 1.25rem;
  }
}

.tech-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.5rem 0.9rem;
  border: 1px solid rgba(245, 244, 239, 0.16);
  background: rgba(18, 18, 16, 0.65);
  white-space: nowrap;
  flex-shrink: 0;
}

@media (min-width: 640px) {
  .tech-chip {
    padding: 0.6rem 1.05rem;
  }
}

@keyframes marquee-slide-left {
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(-50%, 0, 0);
  }
}

@keyframes marquee-slide-right {
  from {
    transform: translate3d(-50%, 0, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
}

.marquee-left {
  animation: marquee-slide-left var(--marquee-duration, 44s) linear infinite;
}

.marquee-right {
  animation: marquee-slide-right var(--marquee-duration, 48s) linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .code-stream-up,
  .code-stream-down,
  .marquee-left,
  .marquee-right {
    animation: none !important;
  }
}
</style>
