<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Folder,
  FolderOpen,
  LayoutGrid,
  Layers,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-vue-next'
import { useI18n } from '../../composables/useI18n'
import { useTactile, onSpotlightMove, onTiltMove, onTiltLeave } from '../../composables/useTactile'
import ProjectBlueprintVisual from '../ProjectBlueprintVisual.vue'

const { t, isTh } = useI18n()
const { soundEnabled, playTactileSound: playSound } = useTactile()

const visible = ref(false)
const openFolderId = ref(null)
const viewMode = ref('grid') // Default upright 'grid' for instant readability, toggleable to playful 'spread'
const dealVersion = ref(0)
const activeDocIndex = ref(null)

let observer

onMounted(() => {
  const el = document.getElementById('experience')
  if (el) {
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

const experiences = computed(() => [
  {
    id: 'fivem',
    index: '01',
    code: 'CASE 01',
    company: isTh.value ? 'การพัฒนา FiveM และ ESX' : 'FiveM & ESX Development',
    role: isTh.value
      ? 'นักพัฒนาระบบ Backend และ Gameplay Systems'
      : 'Backend & Gameplay Systems Developer',
    period: isTh.value ? 'พัฒนาร่วมกับทีม' : 'Collaborative Development',
    desc: isTh.value
      ? 'พัฒนาสคริปต์ฝั่งเซิร์ฟเวอร์และเกมเพลย์บน FiveM (Lua 5.4 / ESX) ควบคู่กับทีม UI โดยเน้นความเสถียร ความปลอดภัย และลดภาระฝั่งไคลเอนต์'
      : 'Build server-side Lua 5.4 gameplay systems and ESX modules alongside UI teammates, prioritizing stability, security, and minimal client overhead.',
    highlights: isTh.value
      ? [
          'เขียนและปรับแต่งระบบเกมเพลย์ฝั่ง Server–Client ด้วย Lua 5.4',
          'ดัดแปลง ESX Legacy และวางโครงสร้าง Resource แบบโมดูลาร์',
          'รีดประสิทธิภาพฝั่งไคลเอนต์ให้อยู่ระดับ 0.00–0.01ms resmon',
          'ออกแบบการตรวจสอบสิทธิ์และป้องกัน Exploit ฝั่งเซิร์ฟเวอร์',
        ]
      : [
          'Build server-authoritative Lua 5.4 gameplay and event pipelines.',
          'Customize ESX Legacy into clean, modular resources.',
          'Profile and keep client overhead down to 0.00–0.01ms resmon.',
          'Harden server-side checks against gameplay exploits.',
        ],
    stack: ['Lua 5.4', 'FiveM', 'ESX Legacy', 'OneSync', 'ox_lib', 'oxmysql'],
    documents: [
      {
        docId: 'DOC-01',
        tag: isTh.value ? 'สถาปัตยกรรมเซิร์ฟเวอร์' : 'Server Architecture',
        title: 'RERUN COMMU2 Ecosystem',
        status: isTh.value ? 'กำลังพัฒนา' : 'In Development',
        metric: '19 syn_* modules',
        summary: isTh.value
          ? 'โครงสร้างเซิร์ฟเวอร์ ESX Legacy (Game Build 3095) แบบโมดูลาร์ ขับเคลื่อนด้วยสคริปต์ตระกูล syn_* กว่า 19 โมดูล แยกหมวดหมู่ชัดเจนดูแลต่อได้ง่าย'
          : 'Modular ESX Legacy (Build 3095) server architecture powered by 19 custom syn_* resources separated into isolated operational brackets.',
        points: isTh.value
          ? [
              'แยกกลุ่ม [RRC_StartUp], [Syntex_System], [Syntax_Combat] และ [Syntax_Phone]',
              'เชื่อมต่อระบบเสียง 3D mumble-voip และฐานข้อมูล MySQL 8 / oxmysql',
              'ออกแบบระบบ Export กลางให้สคริปต์สื่อสารกันได้โดยไม่ผูกมัดโค้ด',
            ]
          : [
              'Isolated bracket structure ([RRC_StartUp], [Syntex_System], [Syntax_Combat], [Syntax_Phone])',
              'Integrated 3D mumble-voip audio pipeline with MySQL 8 / oxmysql pooling',
              'Clean inter-resource export boundaries for long-term maintainability',
            ],
        stack: ['Lua 5.4', 'ESX Legacy', 'oxmysql', 'ox_lib'],
        link: 'https://discord.gg/HPsAY3ZsYj',
        linkLabel: 'Discord',
      },
      {
        docId: 'DOC-02',
        blueprintId: 'NET-01',
        tag: isTh.value ? 'ความปลอดภัย · SAC REV 2.4' : 'Security Core · SAC REV 2.4',
        title: 'syn_guard & syn_watcher · SAC',
        status: isTh.value ? 'มีแผนผัง SVG' : 'SVG Blueprint',
        metric: 'Zero-Handle · 0.01ms',
        summary: isTh.value
          ? 'ระบบ Anti-Cheat 5 ขั้นตอนครบวงจร: SYN Launcher (Tauri v2), Rust Ring-3 SAC-Core (ไม่เปิด Handle เกม), WSS HMAC-SHA256, Axum Risk Engine และ syn_guard/watcher'
          : 'Full 5-stage anti-cheat pipeline: Tauri v2 SYN Launcher, Zero-Handle Rust Ring-3 SAC-Core, HMAC-SHA256 WSS tunnel, Axum risk authority, and 0.01ms FXServer enforcement.',
        points: isTh.value
          ? [
              'SAC-Core (Rust Ring-3): ตรวจจับ 7 โมดูลแบบ Zero-Game-Handle (zero VM_READ / zero inject) ปลอดภัยกับ CFX Adhesive',
              'SAC-Backend (Axum): คำนวณคะแนนความเสี่ยง (T2>=80 เตะ/บล็อก, T3>=160 แบนคู่ HWID+Discord) พร้อมแผงควบคุม RBAC',
              'syn_watcher & syn_guard: เฝ้าระวัง Anti-Stop ด้วย Web Worker (0.01ms) และตรวจสิทธิ์เข้าเซิร์ฟผ่าน /v1/verify',
            ]
          : [
              'Rust Ring-3 SAC-Core: 7 active detectors using pure Toolhelp32 zero-handle enumeration (CFX Adhesive safe)',
              'Axum SAC-Backend: PID-deduped risk scoring (T2>=80 Block/Kick, T3>=160 Dual Ban) & RBAC /admin panel',
              'FXServer syn_guard & syn_watcher: Constant-time X-SAC-Token deferral verify + 0.01ms NUI Worker watchdog',
            ],
        stack: ['Tauri v2', 'Rust', 'Axum', 'Lua 5.4', 'OneSync', 'Web Worker'],
      },
      {
        docId: 'DOC-03',
        tag: isTh.value ? 'ระบบต่อสู้และหลายโลก' : 'Combat & Multi-World',
        title: 'syn_damage v3 & World Core',
        status: 'v3.0.0',
        metric: '13 Routing Buckets',
        summary: isTh.value
          ? 'เอนจินคำนวณดาเมจแบบ Flat Damage ฝั่งเซิร์ฟเวอร์ทำงานร่วมกับระบบสลับ 13 โลก (Routing Buckets) และแยกสถานะเลือด/เกราะในโซน Warzone'
          : 'Authoritative flat weapon damage engine paired with 13-world Routing Bucket switching and isolated arena Health/Armor persistence.',
        points: isTh.value
          ? [
              'Armor-First Absorption เกราะรับดาเมจก่อนเลือด พร้อม Headshot Critical',
              'syn_world_core สลับ 13 โลกพร้อม Fade และ Ghost-Freeze ตอนโหลดแมพ',
              'syn_healthstate แยกค่าสถานะใน Warzone ไม่กระทบข้อมูลเมืองหลัก',
            ]
          : [
              'Armor-first absorption pipeline with configurable headshot criticals at 0.00ms resmon',
              '13 configured Routing Bucket worlds with fade transitions & spawn freeze',
              'Isolated arena Health/Armor state via syn_healthstate & syn_pz_warzone',
            ],
        stack: ['Lua 5.4', 'Routing Buckets', 'OneSync', 'Anomaly Log'],
      },
      {
        docId: 'DOC-04',
        tag: isTh.value ? 'คิวและมินิเกม' : 'Queue & Minigame',
        title: 'syn_queue & Rhythm Engine',
        status: isTh.value ? 'ใช้งานจริง' : 'Production',
        metric: '11-Stage · 60+ FPS',
        summary: isTh.value
          ? 'ระบบคิวเชื่อมต่อ 11 ขั้นตอนแบบ Event-driven คู่กับมินิเกมดนตรี 4 เลนบน HTML5 Canvas 60+ FPS ที่ตรวจคะแนนฝั่งเซิร์ฟเวอร์'
          : 'Event-driven 11-stage connection queue manager alongside a standalone 60+ FPS HTML5 Canvas / Web Audio 4-lane rhythm minigame.',
        points: isTh.value
          ? [
              'syn_queue: ระบบคะแนน Priority, แคชยศ Discord และป้องกันโหลด FXServer',
              'Syn Rhythm: รันเกมใน CEF Canvas ล้วนโดยไม่มีภาระสื่อสารกับ Lua ทุกเฟรม',
              'ตรวจสอบคะแนนฝั่งเซิร์ฟเวอร์ด้วย Event-log replay และเช็กเวลาเล่นจริง',
            ]
          : [
              '11-stage queue lifecycle with dynamic priority points & outage-tolerant Discord cache',
              'Zero per-frame Lua↔NUI bridge with synchronized Web Audio multi-track stems',
              'Server-side score replay verification and timing anomaly checks',
            ],
        stack: ['Lua 5.4', 'HTML5 Canvas', 'Web Audio API', 'Vue'],
      },
    ],
  },
  {
    id: 'web',
    index: '02',
    code: 'CASE 02',
    company: isTh.value ? 'การพัฒนาเว็บและ Backend' : 'Web & Backend Development',
    role: isTh.value
      ? 'เว็บแอปพลิเคชัน Full-Stack และ Interactive UI'
      : 'Full-Stack Applications & Interactive UI',
    period: isTh.value ? 'โปรเจกต์ต่อเนื่อง' : 'Ongoing Projects',
    desc: isTh.value
      ? 'สร้างเว็บ Full-Stack, อินเทอร์เฟซ NUI และแอปเดสก์ท็อป — ตั้งแต่ระบบจองร้านอาหาร Next.js + MongoDB, สมาร์ทโฟน Svelte 5 จนถึง Launcher ด้วย Tauri v2 และเครื่องมือ Python'
      : 'Ship full-stack web platforms, NUI interfaces, and desktop apps — from Next.js + MongoDB booking systems to Svelte 5 NUI, Tauri v2, and Python utilities.',
    highlights: isTh.value
      ? [
          'เว็บ Full-Stack ด้วย Next.js, TypeScript, Vue 3 และ Svelte 5',
          'ระบบ Auth, Role Guards และแดชบอร์ดด้วย Better Auth + MongoDB',
          'แอปเดสก์ท็อปด้วย Tauri v2 (Rust) และ Python (CustomTkinter)',
          'ตรวจสอบโค้ดด้วย Zod, Vitest และ Playwright E2E',
        ]
      : [
          'Full-stack apps with Next.js, TypeScript, Vue 3, and Svelte 5.',
          'Session auth, role guards & analytics via Better Auth + MongoDB.',
          'Desktop tools in Tauri v2 (Rust) and Python (CustomTkinter).',
          'Payload validation & QA with Zod, Vitest, and Playwright E2E.',
        ],
    stack: ['Next.js', 'TypeScript', 'Svelte 5', 'Vue.js', 'MongoDB', 'Python'],
    documents: [
      {
        docId: 'DOC-01',
        tag: isTh.value ? 'เว็บแอป Full-Stack' : 'Full-Stack Web',
        title: 'Maison Ember Platform',
        status: isTh.value ? 'ออนไลน์' : 'Live',
        metric: 'Next.js · Better Auth',
        summary: isTh.value
          ? 'ระบบเว็บไซต์และจองโต๊ะร้านอาหาร 2 ภาษา (TH/EN) พร้อม Better Auth, โฟลว์จอง 4 ขั้นตอน และแดชบอร์ดวิเคราะห์ข้อมูลแอดมิน'
          : 'Bilingual (TH/EN) restaurant reservation platform with Better Auth + MongoDB HttpOnly sessions, 4-step booking flow, and admin analytics.',
        points: isTh.value
          ? [
              'ยืนยันตัวตนด้วย Better Auth + MongoDB พร้อม Role Guard และ Rate Limit',
              'จำสถานะการจองโต๊ะข้ามขั้นตอน Login รองรับเส้นทาง /th และ /en',
              'ตรวจสอบข้อมูลด้วย Zod พร้อมชุดทดสอบ Vitest และ Playwright E2E',
            ]
          : [
              'Better Auth + MongoDB HttpOnly sessions with server role guards & rate limiting',
              'State-preserving 4-step reservation flow with full next-intl localization',
              'Zod schema validation backed by Vitest unit and Playwright E2E test suites',
            ],
        stack: ['Next.js', 'TypeScript', 'MongoDB', 'Better Auth', 'Tailwind CSS'],
        link: 'https://reservation-restaurant-three.vercel.app',
        linkLabel: isTh.value ? 'ดูเว็บไซต์' : 'Live Demo',
      },
      {
        docId: 'DOC-02',
        tag: isTh.value ? 'อินเทอร์เฟซ Svelte 5' : 'Svelte 5 NUI',
        title: 'syn_phone Rewrite',
        status: 'v1.2.0',
        metric: 'Dual-Theme Tokens',
        summary: isTh.value
          ? 'เขียนสมาร์ทโฟนในเกมใหม่ทั้งหมดด้วย Svelte 5 สไตล์ Dark Charcoal & Matte Platinum พร้อมระบบเสียง xsound และภาษาไทยครบชุด'
          : 'Ground-up Svelte 5 rewrite of an in-game smartphone with dual Dark/Platinum design tokens, spatial audio, and cross-framework bridge.',
        points: isTh.value
          ? [
              'สถาปัตยกรรม Svelte 5 ลดการใช้หน่วยความจำและเพิ่มความลื่นไหลใน CEF',
              'สลับธีม Dark / Matte Platinum Light ได้ทันทีผ่าน Design Tokens',
              'รองรับ ESX / QBCore / Qbox ผ่านตัวเชื่อมต่อ GetCore และเสียงโทร 3D',
            ]
          : [
              'Svelte 5 frontend rewrite minimizing NUI memory overhead and frame drops',
              'Monochromatic Charcoal & Matte Platinum dual-theme token architecture',
              'Cross-framework GetCore bridge (ESX / QBCore / Qbox) with Thai & English locales',
            ],
        stack: ['Svelte 5', 'TypeScript', 'Lua 5.4', 'CSS', 'xsound'],
      },
      {
        docId: 'DOC-03',
        tag: isTh.value ? 'เดสก์ท็อปและเว็บพอร์ต' : 'Desktop & Portfolio',
        title: 'Heartopia BotMidi & MyPort',
        status: isTh.value ? 'พร้อมใช้งาน' : 'Released',
        metric: 'Python · Vue 3',
        summary: isTh.value
          ? 'โปรแกรมเดสก์ท็อป Python อ่านไฟล์ MIDI เล่นเปียโนในเกมแบบเรียลไทม์ และเว็บพอร์ตโฟลิโอ Vue 3 ที่ซิงก์ประวัติ GitHub Commits สด'
          : 'Windows Python MIDI-to-Keyboard auto-player GUI alongside this Vue 3 editorial portfolio featuring live GitHub commit history sync.',
        points: isTh.value
          ? [
              'BotMidi: อ่านค่า BPM/Key อัตโนมัติ ปรับ Transpose/Tempo สด พร้อมคีย์ลัด Failsafe',
              'MyPort: พอร์ตโฟลิโอ Vue 3 + Tailwind CSS v4 พร้อม 3D Orbit Hero และ i18n',
              'เชื่อมต่อ GitHub REST API พร้อมแคช sessionStorage และข้อมูล Snapshot สำรอง',
            ]
          : [
              'BotMidi: Automatic MIDI metadata parser, live transpose/tempo, global hotkeys & failsafe',
              'MyPort: Vue 3 + Tailwind CSS v4 editorial portfolio with 3D orbit hero & bilingual i18n',
              'Live GitHub REST API commit history explorer with 15-min cache & snapshot fallback',
            ],
        stack: ['Python', 'CustomTkinter', 'Vue 3', 'Tailwind CSS', 'Vite'],
        link: 'https://youtu.be/pxXGbV-Qmos',
        linkLabel: isTh.value ? 'ดูวิดีโอตัวอย่าง' : 'Video Preview',
      },
    ],
  },
  {
    id: 'linux',
    index: '03',
    code: 'CASE 03',
    company: isTh.value ? 'การดูแลระบบ Linux และเซิร์ฟเวอร์' : 'Linux & Server Administration',
    role: isTh.value
      ? 'การตั้งค่าเซิร์ฟเวอร์และการแก้ไขปัญหา'
      : 'Server Configuration & Troubleshooting',
    period: isTh.value ? 'ปฏิบัติงานจริง' : 'Hands-on Practice',
    desc: isTh.value
      ? 'ดูแลและปรับจูนสภาพแวดล้อม Linux สำหรับเซิร์ฟเวอร์เกมและงานพัฒนา ครอบคลุมพอร์ต เครือข่าย การ Deploy และความปลอดภัยพื้นฐาน'
      : 'Configure and maintain Linux server environments for game hosts and dev ops — covering networking, deployment, and security hygiene.',
    highlights: isTh.value
      ? [
          'ดูแลโฮสติ้ง Linux, systemd service และฐานข้อมูล MySQL 8',
          'จัดการพอร์ต ไฟร์วอลล์ และแยกไฟล์สื่อผ่าน HTTP CDN',
          'วางขั้นตอน Deploy ด้วย Git และติดตาม Log แก้ปัญหาหน้างาน',
        ]
      : [
          'Manage Linux hosting, systemd services, and MySQL 8 pools.',
          'Configure ports, firewall rules, and external HTTP CDN offloading.',
          'Streamline Git deployments and live incident troubleshooting.',
        ],
    stack: ['Linux', 'CLI', 'Networking', 'Deployment', 'Security'],
    documents: [
      {
        docId: 'DOC-01',
        tag: isTh.value ? 'โครงสร้างเซิร์ฟเวอร์' : 'Server Operations',
        title: isTh.value ? 'โฮสติ้ง Linux และ FXServer' : 'Linux Hosting & FXServer Ops',
        status: isTh.value ? 'ปฏิบัติงานจริง' : 'Hands-on',
        metric: 'Linux · MySQL 8',
        summary: isTh.value
          ? 'จัดการสภาพแวดล้อม Linux สำหรับรัน FXServer, ฐานข้อมูล MySQL/MariaDB และ Service เสริมต่างๆ ให้ทำงานต่อเนื่องเสถียร'
          : 'Provisioning and maintaining Linux environments for FXServer artifacts, MySQL/MariaDB services, and automated restart workflows.',
        points: isTh.value
          ? [
              'บริหารจัดการ Service, สิทธิ์ผู้ใช้งาน และโครงสร้างโฟลเดอร์บน CLI',
              'ตรวจเช็ก Log, การใช้ RAM/CPU และปรับจูนการเชื่อมต่อฐานข้อมูล',
              'แยกสภาพแวดล้อมสำหรับทดสอบและเซิร์ฟเวอร์จริงลดความเสี่ยงตอนอัปเดต',
            ]
          : [
              'Managing systemd services, user permissions, and resource directories over CLI',
              'Log inspection, memory/CPU profiling, and database connection tuning',
              'Separating staging and live server configurations for safer rollouts',
            ],
        stack: ['Linux', 'Bash / CLI', 'MySQL 8', 'FXServer'],
      },
      {
        docId: 'DOC-02',
        tag: isTh.value ? 'เครือข่ายและประสิทธิภาพ' : 'Networking & Resilience',
        title: isTh.value ? 'การเชื่อมต่อและการจัดการโหลด' : 'Networking & Load Handling',
        status: isTh.value ? 'ปฏิบัติงานจริง' : 'Hands-on',
        metric: 'Zero-Hitch Pipeline',
        summary: isTh.value
          ? 'ตั้งค่าพอร์ต ไฟร์วอลล์ และวางกลไกรับมือช่วงผู้เล่นเข้าพร้อมกันจำนวนมาก รวมถึงการแคชข้อมูลภายนอกเมื่อบริการล่ม'
          : 'Configuring ports, firewall rules, and resilient connection pipelines to handle player bursts and external API outages gracefully.',
        points: isTh.value
          ? [
              'ตั้งค่าพอร์ตเชื่อมต่อ, Reverse Proxy และการจำกัดอัตราการเรียกใช้งาน',
              'ควบคุมจำนวนการดาวน์โหลด Resource พร้อมกันเพื่อลด FXServer hitch',
              'วางแคชข้อมูล Discord Role และ CDN แยกสำหรับไฟล์สื่อขนาดใหญ่',
            ]
          : [
              'Port routing, firewall rules, and API rate-limiting practices',
              'Download concurrency throttling to prevent FXServer tick hitches',
              'External HTTP CDN delivery for heavy media and cached role lookups',
            ],
        stack: ['Networking', 'Firewall', 'CDN', 'Telemetry'],
      },
      {
        docId: 'DOC-03',
        tag: isTh.value ? 'เวิร์กโฟลว์และความปลอดภัย' : 'Workflow & Hardening',
        title: isTh.value ? 'การ Deploy และความปลอดภัย' : 'Deployment & Security Hardening',
        status: isTh.value ? 'ปฏิบัติงานจริง' : 'Hands-on',
        metric: 'NCSA Verified',
        summary: isTh.value
          ? 'วางขั้นตอนการ Deploy ด้วย Git/GitHub ควบคู่กับแนวทางป้องกันช่องโหว่ฝั่งเซิร์ฟเวอร์และการตรวจสอบเหตุการณ์ผิดปกติ'
          : 'Structured Git/GitHub deployment pipelines paired with server-side validation, anomaly reporting, and operational security discipline.',
        points: isTh.value
          ? [
              'ใช้ Git/GitHub ควบคุมเวอร์ชันและ Deploy หน้าเว็บขึ้น GitHub Pages / Vercel',
              'ผ่านการอบรม Cyber Boot Camp (RMUTL ARIT · NCSA สกมช · BDE)',
              'ออกแบบ Webhook Logger และระบบตรวจจับความผิดปกติฝั่งเซิร์ฟเวอร์',
            ]
          : [
              'Git/GitHub version control with automated GitHub Pages & Vercel deployments',
              'Cyber Boot Camp verified training (RMUTL ARIT · NCSA · BDE)',
              'Server-side sanity checks, anomaly detectors, and audit webhook logging',
            ],
        stack: ['Git / GitHub', 'CI/CD', 'Security', 'Troubleshooting'],
      },
    ],
  },
])

const activeFolder = computed(() => {
  if (!openFolderId.value) return null
  return experiences.value.find((item) => item.id === openFolderId.value) || null
})

const selectedDoc = computed(() => {
  if (activeDocIndex.value === null || !activeFolder.value) return null
  const doc = activeFolder.value.documents[activeDocIndex.value]
  if (!doc) return null
  return {
    ...doc,
    folderTitle: activeFolder.value.company,
    folderCode: activeFolder.value.code,
    index: activeDocIndex.value,
    total: activeFolder.value.documents.length,
  }
})

watch(selectedDoc, (doc) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = doc ? 'hidden' : ''
  }
})

function handleKeydown(e) {
  if (!selectedDoc.value) return
  if (e.key === 'Escape') {
    activeDocIndex.value = null
    playSound('click')
  } else if (e.key === 'ArrowRight') {
    stepDoc(1)
  } else if (e.key === 'ArrowLeft') {
    stepDoc(-1)
  }
}

function toggleFolder(id) {
  activeDocIndex.value = null
  if (openFolderId.value === id) {
    openFolderId.value = null
    playSound('click')
  } else {
    openFolderId.value = id
    dealVersion.value += 1
    playSound('folder')
  }
}

function redealDocuments() {
  dealVersion.value += 1
  playSound('folder')
}

function setMode(mode) {
  if (viewMode.value === mode) return
  viewMode.value = mode
  dealVersion.value += 1
  playSound('paper')
}

function openDoc(idx) {
  activeDocIndex.value = idx
  playSound('paper')
}

function stepDoc(delta) {
  if (!activeFolder.value || activeDocIndex.value === null) return
  const total = activeFolder.value.documents.length
  activeDocIndex.value = (activeDocIndex.value + delta + total) % total
  playSound('paper')
}

function getFanStyle(idx, total) {
  const center = (total - 1) / 2
  const offset = idx - center
  const deskAngles = total === 4 ? [-1.8, 0.9, -1.0, 1.7] : [-1.6, 0.6, 1.5]
  const deskY = total === 4 ? [6, -3, 3, -4] : [5, -4, 5]
  const restRot = viewMode.value === 'spread' ? (deskAngles[idx] ?? 0) : 0
  const restY = viewMode.value === 'spread' ? (deskY[idx] ?? 0) : 0

  return {
    '--doc-index': idx,
    '--fan-x': `${Math.round(-offset * 70)}px`,
    '--fan-rot': `${(offset * -5).toFixed(1)}deg`,
    '--rest-rot': `${restRot}deg`,
    '--rest-y': `${restY}px`,
  }
}

const communities = computed(() => [
  {
    company: 'RERUN Community',
    role: isTh.value
      ? 'โปรเจกต์เซิร์ฟเวอร์และคอมมูนิตี้ FiveM'
      : 'FiveM Server & Community Project',
    period: isTh.value ? '2026 — ปัจจุบัน' : '2026 — Present',
    status: isTh.value ? 'กำลังพัฒนา' : 'In Development',
    desc: isTh.value
      ? 'วางโครงสร้างเซิร์ฟเวอร์ FiveM ที่เน้นความลื่นไหล เสถียร และยุติธรรม ด้วยสคริปต์ 19 โมดูลและระบบความปลอดภัยที่พัฒนาเอง'
      : 'Building a fast, fair FiveM community server backed by 19 modular syn_* resources and a custom Rust security stack.',
    highlights: isTh.value
      ? [
          'ออกแบบโครงสร้างเซิร์ฟเวอร์แบบแยกหมวดหมู่ดูแลง่าย',
          'พัฒนาชุดระบบความปลอดภัย คอมแบต และคิวเชื่อมต่อเองทั้งหมด',
        ]
      : [
          'Modular bracket architecture built for clean updates.',
          'In-house anti-cheat, combat engine, and 11-stage queue.',
        ],
    stack: ['FiveM', 'Rust / SAC', 'Modular Systems', 'Community'],
  },
  {
    company: 'SynOrigin',
    role: isTh.value ? 'แบรนด์งานพัฒนาส่วนตัว' : 'Personal Engineering Brand',
    period: isTh.value ? '2025 — ปัจจุบัน' : '2025 — Present',
    status: null,
    desc: isTh.value
      ? 'พื้นที่รวบรวมโปรเจกต์ Backend, เครื่องมือความปลอดภัย และงานทดลองซอฟต์แวร์อิสระทั้งหมดของผม'
      : 'Home for my independent backend systems, security tooling, and software experiments.',
    highlights: [],
    stack: ['Backend', 'Security', 'Systems Engineering'],
  },
])
</script>

<template>
  <section id="experience" class="py-20 sm:py-28 lg:py-32 font-hn text-cream">
    <div class="editorial-shell">
      <div :class="['editorial-rule h-0.5 w-full bg-cream/90 mb-12 lg:mb-16', visible && 'is-visible']" />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12">
        <!-- Left Index Rail -->
        <div class="lg:col-span-3 2xl:col-span-2">
          <div class="sticky top-24 space-y-4">
            <span class="block font-mono text-xs text-cream-muted tracking-wider">02</span>
            <p class="text-sm font-medium text-cream">
              {{ t.nav.experience }}
            </p>
            <div class="hidden lg:flex flex-col gap-2 pt-4 border-t border-cream/15">
              <button
                v-for="f in experiences"
                :key="`rail-${f.id}`"
                type="button"
                @click="toggleFolder(f.id)"
                class="text-left cursor-pointer text-xs py-1 transition-colors flex items-center justify-between gap-2"
                :class="openFolderId === f.id ? 'text-cream font-medium' : 'text-cream-muted hover:text-cream'"
              >
                <span>{{ f.code }}</span>
                <span class="font-mono text-[11px]">{{ openFolderId === f.id ? 'OPEN' : `${f.documents.length}` }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Right Content Area -->
        <div class="lg:col-span-9 2xl:col-span-10 space-y-16 lg:space-y-22">
          <div :class="['editorial-reveal', visible && 'is-visible']">
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.16] tracking-[-0.02em] text-cream max-w-4xl">
              {{ t.experience.headline }}
            </h2>
          </div>

          <!-- Development Practice — Clean 3D Portfolio Folders -->
          <div :class="['editorial-reveal space-y-8', visible && 'is-visible']" style="transition-delay: 80ms">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <div class="space-y-1">
                <h3 class="text-base font-medium text-cream">
                  {{ t.experience.devHeading }}
                </h3>
                <p class="text-sm text-cream-muted">
                  {{
                    openFolderId
                      ? (isTh ? 'คลิกที่เอกสารแต่ละใบเพื่ออ่านรายละเอียดเต็ม หรือคลิกแฟ้มเดิมเพื่อปิด' : 'Click any sheet below to read full notes, or click the active folder to close.')
                      : (isTh ? 'เลือกคลิกที่แฟ้มเพื่อกางดูเอกสารผลงานในแต่ละสายงาน' : 'Select a folder below to fan out project documents by track.')
                  }}
                </p>
              </div>

              <button
                type="button"
                @click="soundEnabled = !soundEnabled; if (soundEnabled) playSound('click')"
                class="inline-flex items-center gap-2 cursor-pointer font-mono text-xs border border-cream/20 px-3 py-1.5 transition-colors duration-200"
                :class="soundEnabled ? 'text-cream hover:border-cream/60' : 'text-cream-muted border-cream/15 hover:text-cream'"
              >
                <Volume2 v-if="soundEnabled" :size="14" :stroke-width="1.6" />
                <VolumeX v-else :size="14" :stroke-width="1.6" />
                <span>SFX {{ soundEnabled ? 'ON' : 'OFF' }}</span>
              </button>
            </div>

            <!-- 3-Column Clean 3D Folder Shelf -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 pt-4">
              <div
                v-for="folder in experiences"
                :key="folder.id"
                class="t-tilt folder-wrapper"
                @pointermove="onTiltMove($event, 7)"
                @pointerleave="onTiltLeave"
              >
                <button
                  type="button"
                  @click="toggleFolder(folder.id)"
                  :aria-expanded="openFolderId === folder.id"
                  class="folder-card group relative w-full text-left cursor-pointer focus:outline-none"
                  :class="openFolderId === folder.id && 'is-open'"
                >
                  <!-- Clean Archival Tab -->
                  <div class="flex items-end justify-between pr-2 relative z-10">
                    <span
                      class="inline-flex items-center gap-2 px-4 py-1.5 border-t border-l border-r font-mono text-xs font-medium transition-colors duration-250"
                      :class="
                        openFolderId === folder.id
                          ? 'bg-cream text-[#0a0a0a] border-cream'
                          : 'bg-[#171715] text-cream-soft border-cream/20 group-hover:border-cream/55 group-hover:text-cream'
                      "
                    >
                      {{ folder.code }}
                    </span>
                    <span class="font-mono text-xs text-cream-muted pb-1">
                      {{ folder.documents.length }} {{ isTh ? 'เอกสาร' : 'docs' }}
                    </span>
                  </div>

                  <!-- 3D Folder Assembly -->
                  <div class="folder-stage relative">
                    <div aria-hidden="true" class="absolute inset-0 border border-cream/20 bg-[#0d0d0c]" />

                    <!-- Clean Layered Paper Sheets Peeking Out (no cluttered tiny text) -->
                    <div aria-hidden="true" class="folder-paper folder-paper-1 pointer-events-none absolute inset-x-5 top-0 h-12 border border-cream/20 bg-[#1d1c19]" />
                    <div aria-hidden="true" class="folder-paper folder-paper-2 pointer-events-none absolute inset-x-3.5 top-0 h-12 border border-cream/30 bg-[#272622]" />
                    <div aria-hidden="true" class="folder-paper folder-paper-3 pointer-events-none absolute inset-x-2 top-0 h-12 border border-cream/40 bg-[#32302b]" />

                    <!-- Hinged Front Cover -->
                    <div
                      class="folder-flap tilt-surface relative z-20 overflow-hidden border p-6 lg:p-7 min-h-[225px] flex flex-col justify-between gap-6"
                      :class="
                        openFolderId === folder.id
                          ? 'bg-[#1a1917] border-cream/85 shadow-[0_22px_44px_rgba(0,0,0,0.6)]'
                          : 'bg-[#131311] border-cream/20 group-hover:border-cream/55 group-hover:bg-[#171614]'
                      "
                    >
                      <div aria-hidden="true" class="t-tilt-glare" />

                      <div class="relative z-10 space-y-3">
                        <div class="flex items-center justify-between gap-2">
                          <span class="text-xs text-cream-muted">
                            {{ folder.period }}
                          </span>
                          <FolderOpen v-if="openFolderId === folder.id" :size="18" :stroke-width="1.6" class="text-cream shrink-0" />
                          <Folder v-else :size="18" :stroke-width="1.6" class="text-cream-muted group-hover:text-cream transition-colors shrink-0" />
                        </div>

                        <div class="space-y-1.5">
                          <h4 class="text-xl lg:text-[22px] font-medium text-cream leading-snug">
                            {{ folder.company }}
                          </h4>
                          <p class="text-sm text-cream-soft leading-relaxed">
                            {{ folder.role }}
                          </p>
                        </div>
                      </div>

                      <div class="relative z-10 pt-4 border-t border-cream/15 flex items-center justify-between text-sm font-medium">
                        <span :class="openFolderId === folder.id ? 'text-cream' : 'text-cream-soft group-hover:text-cream'">
                          {{
                            openFolderId === folder.id
                              ? (isTh ? 'กำลังเปิดแฟ้ม' : 'Folder open')
                              : (isTh ? 'เปิดดูเอกสาร' : 'Open folder')
                          }}
                        </span>
                        <span
                          class="font-mono text-base transition-transform duration-250"
                          :class="openFolderId === folder.id ? 'rotate-45 text-cream' : 'text-cream-muted group-hover:translate-x-1 group-hover:text-cream'"
                        >
                          {{ openFolderId === folder.id ? '+' : '→' }}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            <!-- Opened Folder Dossier Workspace -->
            <div class="dossier-drawer" :class="activeFolder && 'is-open'">
              <div class="dossier-drawer-inner">
                <div
                  v-if="activeFolder"
                  :key="activeFolder.id"
                  class="mt-3 border border-cream/25 bg-[#10100f] p-6 sm:p-8 lg:p-10 space-y-8"
                >
                  <!-- Dossier Header & Controls -->
                  <div class="flex flex-col xl:flex-row xl:items-start justify-between gap-6 pb-6 border-b border-cream/15">
                    <div class="space-y-3 max-w-3xl">
                      <div class="flex flex-wrap items-center gap-3 text-xs">
                        <span class="font-mono font-medium bg-cream text-[#0a0a0a] px-2.5 py-0.5">{{ activeFolder.code }}</span>
                        <span class="text-cream-muted">{{ activeFolder.period }}</span>
                        <span class="text-cream/25">·</span>
                        <span class="text-cream-soft">{{ activeFolder.documents.length }} {{ isTh ? 'เอกสาร' : 'documents' }}</span>
                      </div>

                      <h4 class="text-2xl sm:text-3xl font-medium text-cream">
                        {{ activeFolder.company }}
                      </h4>

                      <p class="text-[15px] leading-[1.75] text-cream-soft">
                        {{ activeFolder.desc }}
                      </p>
                    </div>

                    <div class="flex flex-wrap items-center gap-2.5 shrink-0">
                      <div class="relative inline-flex items-center border border-cream/25 bg-[#0a0a0a] p-0.5 text-xs font-medium">
                        <span
                          aria-hidden="true"
                          class="absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] bg-cream transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          :class="viewMode === 'grid' ? 'translate-x-0' : 'translate-x-full'"
                        />
                        <button
                          type="button"
                          @click="setMode('grid')"
                          class="relative z-10 inline-flex items-center gap-1.5 cursor-pointer px-3 py-1.5 transition-colors"
                          :class="viewMode === 'grid' ? 'text-[#0a0a0a]' : 'text-cream-soft hover:text-cream'"
                        >
                          <LayoutGrid :size="13" :stroke-width="1.6" />
                          <span>{{ isTh ? 'เรียงตรง' : 'Clean' }}</span>
                        </button>
                        <button
                          type="button"
                          @click="setMode('spread')"
                          class="relative z-10 inline-flex items-center gap-1.5 cursor-pointer px-3 py-1.5 transition-colors"
                          :class="viewMode === 'spread' ? 'text-[#0a0a0a]' : 'text-cream-soft hover:text-cream'"
                        >
                          <Layers :size="13" :stroke-width="1.6" />
                          <span>{{ isTh ? 'กางเอียง' : 'Desk' }}</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        @click="redealDocuments"
                        class="inline-flex items-center gap-1.5 cursor-pointer border border-cream/25 bg-[#0a0a0a] px-3 py-2 text-xs font-medium text-cream-soft hover:border-cream hover:text-cream transition-colors"
                      >
                        <RotateCcw :size="13" :stroke-width="1.6" />
                        <span>{{ isTh ? 'แจกใหม่' : 'Re-deal' }}</span>
                      </button>

                      <button
                        type="button"
                        @click="toggleFolder(activeFolder.id)"
                        class="inline-flex items-center gap-1.5 cursor-pointer border border-cream/25 bg-[#0a0a0a] px-3 py-2 text-xs font-medium text-cream-soft hover:border-cream hover:text-cream transition-colors"
                      >
                        <X :size="14" :stroke-width="1.6" />
                        <span>{{ isTh ? 'ปิดแฟ้ม' : 'Close' }}</span>
                      </button>
                    </div>
                  </div>

                  <!-- Clean, Airy Fanned Document Sheets -->
                  <div
                    :key="`${activeFolder.id}-${dealVersion}`"
                    class="grid grid-cols-1 md:grid-cols-2 gap-6"
                    :class="activeFolder.documents.length === 3 ? 'xl:grid-cols-3' : 'xl:grid-cols-2'"
                  >
                    <div
                      v-for="(doc, dIdx) in activeFolder.documents"
                      :key="`${activeFolder.id}-${doc.docId}-${dealVersion}`"
                      :style="getFanStyle(dIdx, activeFolder.documents.length)"
                      class="t-tilt doc-fan-slot"
                      :class="viewMode === 'spread' && 'is-spread-mode'"
                      @pointermove="onTiltMove($event, 8)"
                      @pointerleave="onTiltLeave"
                    >
                      <article
                        @click="openDoc(dIdx)"
                        class="doc-sheet tilt-surface group relative h-full cursor-pointer overflow-hidden border border-cream/20 bg-[#161513] p-6 sm:p-7 flex flex-col justify-between gap-6"
                      >
                        <div aria-hidden="true" class="t-tilt-glare" />

                        <div class="relative z-10 space-y-4">
                          <div class="flex items-center justify-between gap-3 text-xs">
                            <span class="inline-flex items-center gap-1.5 font-mono text-cream-muted">
                              <FileText :size="13" :stroke-width="1.6" />
                              {{ doc.docId }} · {{ doc.tag }}
                            </span>
                            <span class="font-mono text-xs border border-cream/25 bg-[#0a0a0a]/60 px-2 py-0.5 text-cream">
                              {{ doc.status }}
                            </span>
                          </div>

                          <div class="space-y-2">
                            <h5 class="text-xl font-medium text-cream leading-snug">
                              {{ doc.title }}
                            </h5>
                            <p class="text-sm sm:text-[15px] leading-[1.7] text-cream-soft">
                              {{ doc.summary }}
                            </p>
                          </div>
                        </div>

                        <div class="relative z-10 pt-4 border-t border-cream/12 flex flex-wrap items-center justify-between gap-3">
                          <div class="flex flex-wrap gap-1.5">
                            <span
                              v-for="tech in doc.stack.slice(0, 3)"
                              :key="tech"
                              class="font-mono text-xs text-cream-soft border border-cream/15 bg-[#0a0a0a]/45 px-2 py-0.5"
                            >
                              {{ tech }}
                            </span>
                          </div>

                          <span class="text-xs font-medium text-cream inline-flex items-center gap-1 shrink-0">
                            {{ isTh ? 'อ่านรายละเอียด' : 'Read notes' }}
                            <ArrowUpRight :size="14" :stroke-width="1.6" class="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </article>
                    </div>
                  </div>

                  <!-- Clean Core Responsibilities Footer -->
                  <div class="pt-6 border-t border-cream/15 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div class="lg:col-span-4 space-y-3">
                      <p class="text-sm font-medium text-cream">
                        {{ isTh ? 'ขอบเขตงานและเทคโนโลยีหลัก' : 'Scope & Core Stack' }}
                      </p>
                      <div class="flex flex-wrap gap-1.5">
                        <span
                          v-for="tech in activeFolder.stack"
                          :key="tech"
                          class="font-mono text-xs text-cream-soft border border-cream/15 bg-[#0a0a0a]/50 px-2.5 py-0.5"
                        >
                          {{ tech }}
                        </span>
                      </div>
                    </div>

                    <ul class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm leading-relaxed text-cream-soft">
                      <li
                        v-for="highlight in activeFolder.highlights"
                        :key="highlight"
                        class="flex items-baseline gap-2.5"
                      >
                        <span class="text-cream-muted select-none shrink-0">&mdash;</span>
                        <span>{{ highlight }}</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Initiatives & Community -->
          <div :class="['editorial-reveal space-y-6', visible && 'is-visible']" style="transition-delay: 140ms">
            <h3 class="text-base font-medium text-cream">
              {{ t.experience.communityHeading }}
            </h3>

            <div class="grid grid-cols-1 lg:grid-cols-2 border-t border-b border-cream/15 divide-y lg:divide-y-0 lg:divide-x divide-cream/15">
              <article
                v-for="item in communities"
                :key="item.company"
                @pointermove="onSpotlightMove"
                class="spot-surface py-8 lg:p-8 flex flex-col justify-between gap-6"
              >
                <div class="relative z-10 space-y-4">
                  <div class="flex items-center justify-between gap-3">
                    <span class="font-mono text-xs text-cream-muted">
                      {{ item.period }}
                    </span>
                    <span
                      v-if="item.status"
                      class="font-mono text-xs text-cream bg-cream/[0.08] border border-cream/30 px-2.5 py-0.5"
                    >
                      {{ item.status }}
                    </span>
                  </div>

                  <div>
                    <h4 class="text-2xl font-medium text-cream">
                      {{ item.company }}
                    </h4>
                    <p class="text-sm text-cream-muted mt-1">{{ item.role }}</p>
                  </div>

                  <p class="text-[15px] leading-[1.75] text-cream-soft">
                    {{ item.desc }}
                  </p>

                  <ul v-if="item.highlights.length" class="space-y-2 text-sm leading-relaxed text-cream-soft">
                    <li
                      v-for="h in item.highlights"
                      :key="h"
                      class="flex items-baseline gap-3"
                    >
                      <span class="text-cream-muted select-none">&mdash;</span>
                      <span>{{ h }}</span>
                    </li>
                  </ul>
                </div>

                <div class="relative z-10 pt-4 border-t border-cream/12 flex flex-wrap gap-1.5">
                  <span
                    v-for="tech in item.stack"
                    :key="tech"
                    class="font-mono text-xs text-cream-soft border border-cream/15 px-2.5 py-0.5"
                  >
                    {{ tech }}
                  </span>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Clean Document Reader Modal -->
    <Teleport to="body">
      <Transition name="doc-modal">
        <div
          v-if="selectedDoc"
          class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 font-hn text-cream"
          role="dialog"
          aria-modal="true"
          :aria-label="selectedDoc.title"
          @click.self="activeDocIndex = null"
        >
          <div class="absolute inset-0 bg-black/82 backdrop-blur-sm" @click="activeDocIndex = null" />

          <div class="doc-modal-card relative z-10 w-full max-w-3xl border border-cream/30 bg-[#141413] shadow-2xl overflow-hidden">
            <div class="flex items-start justify-between gap-6 px-6 py-5 border-b border-cream/15 bg-[#10100f]">
              <div class="space-y-1">
                <p class="font-mono text-xs text-cream-muted">
                  {{ selectedDoc.folderCode }} / {{ selectedDoc.docId }} · {{ selectedDoc.tag }}
                </p>
                <h3 class="text-xl sm:text-2xl font-medium text-cream">
                  {{ selectedDoc.title }}
                </h3>
              </div>

              <button
                type="button"
                @click="activeDocIndex = null"
                :aria-label="isTh ? 'ปิดเอกสาร' : 'Close document'"
                class="cursor-pointer p-1.5 text-cream-soft hover:text-cream transition-colors"
              >
                <X :size="22" :stroke-width="1.6" />
              </button>
            </div>

            <Transition name="doc-swap" mode="out-in">
              <div :key="`${selectedDoc.folderCode}-${selectedDoc.docId}`" class="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
                <div class="flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span class="font-mono border border-cream/30 bg-cream/[0.06] px-2.5 py-0.5 text-cream">{{ selectedDoc.status }}</span>
                  <span class="font-mono text-cream-muted">{{ selectedDoc.metric }}</span>
                </div>

                <ProjectBlueprintVisual v-if="selectedDoc.blueprintId" :doc-id="selectedDoc.blueprintId" />

                <p class="text-[15px] sm:text-base leading-[1.8] text-cream-soft">
                  {{ selectedDoc.summary }}
                </p>

                <div class="space-y-3 pt-4 border-t border-cream/15">
                  <p class="text-sm font-medium text-cream">
                    {{ isTh ? 'รายละเอียดและจุดเด่นทางเทคนิค' : 'Technical Notes & Highlights' }}
                  </p>
                  <ul class="space-y-2.5 text-[15px] leading-[1.7] text-cream-soft">
                    <li
                      v-for="pt in selectedDoc.points"
                      :key="pt"
                      class="flex items-baseline gap-3"
                    >
                      <span class="text-cream-muted select-none">&mdash;</span>
                      <span>{{ pt }}</span>
                    </li>
                  </ul>
                </div>

                <div class="pt-4 border-t border-cream/15 flex flex-wrap items-center justify-between gap-4">
                  <div class="flex flex-wrap gap-1.5">
                    <span
                      v-for="tech in selectedDoc.stack"
                      :key="tech"
                      class="font-mono text-xs text-cream-soft border border-cream/20 px-2.5 py-0.5"
                    >
                      {{ tech }}
                    </span>
                  </div>

                  <a
                    v-if="selectedDoc.link"
                    :href="selectedDoc.link"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 text-sm font-medium text-cream border-b border-cream/50 pb-0.5 hover:opacity-75 transition-opacity"
                  >
                    <span>{{ selectedDoc.linkLabel }}</span>
                    <ArrowUpRight :size="15" :stroke-width="1.6" />
                  </a>
                </div>
              </div>
            </Transition>

            <div class="flex items-center justify-between gap-4 px-6 py-4 border-t border-cream/15 bg-[#10100f] text-sm">
              <button
                type="button"
                @click="stepDoc(-1)"
                class="inline-flex items-center gap-1.5 cursor-pointer text-cream-soft hover:text-cream transition-colors"
              >
                <ChevronLeft :size="16" :stroke-width="1.6" />
                <span>{{ isTh ? 'แผ่นก่อนหน้า' : 'Previous' }}</span>
              </button>

              <span class="font-mono text-xs text-cream-muted">
                {{ selectedDoc.index + 1 }} / {{ selectedDoc.total }}
              </span>

              <button
                type="button"
                @click="stepDoc(1)"
                class="inline-flex items-center gap-1.5 cursor-pointer text-cream-soft hover:text-cream transition-colors"
              >
                <span>{{ isTh ? 'แผ่นถัดไป' : 'Next' }}</span>
                <ChevronRight :size="16" :stroke-width="1.6" />
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
.folder-stage {
  perspective: 1100px;
}

.folder-paper {
  transition: transform 420ms var(--ease-smooth-out), border-color 250ms ease;
  will-change: transform;
}
.folder-paper-1 { transform: translateY(-7px) rotate(-1deg); }
.folder-paper-2 { transform: translateY(-4px) rotate(0.5deg); }
.folder-paper-3 { transform: translateY(-2px); }

.folder-card:hover .folder-paper-1,
.folder-card.is-open .folder-paper-1 {
  transform: translateY(-24px) translateX(-6px) rotate(-3.5deg);
}
.folder-card:hover .folder-paper-2,
.folder-card.is-open .folder-paper-2 {
  transform: translateY(-30px) rotate(0.6deg);
}
.folder-card:hover .folder-paper-3,
.folder-card.is-open .folder-paper-3 {
  transform: translateY(-22px) translateX(6px) rotate(3.5deg);
}

.folder-flap {
  transform-origin: bottom center;
  transform:
    perspective(1000px)
    rotateX(var(--tilt-rx, 0deg))
    rotateY(var(--tilt-ry, 0deg));
  transition: transform 500ms var(--ease-smooth-out),
              border-color 220ms ease,
              background-color 220ms ease,
              box-shadow 300ms ease;
  will-change: transform;
}

.folder-card:hover .folder-flap {
  transform:
    perspective(1000px)
    rotateX(calc(-8deg + var(--tilt-rx, 0deg)))
    rotateY(var(--tilt-ry, 0deg));
}

.folder-card.is-open .folder-flap {
  transform:
    perspective(1000px)
    rotateX(calc(-12deg + var(--tilt-rx, 0deg)))
    rotateY(var(--tilt-ry, 0deg));
}

.dossier-drawer {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 420ms var(--ease-smooth-out), opacity 280ms ease;
}

.dossier-drawer.is-open {
  grid-template-rows: 1fr;
  opacity: 1;
}

.dossier-drawer-inner {
  overflow: hidden;
  min-height: 0;
}

@keyframes doc-fan-deal {
  0% {
    opacity: 0;
    filter: blur(2px);
    transform: translate3d(var(--fan-x, 0px), -32px, 0) rotate(var(--fan-rot, 0deg)) scale(0.92);
  }
  100% {
    opacity: 1;
    filter: blur(0);
    transform: translate3d(0, var(--rest-y, 0px), 0) rotate(var(--rest-rot, 0deg)) scale(1);
  }
}

.doc-fan-slot {
  position: relative;
  animation: doc-fan-deal 480ms var(--ease-smooth-out) both;
  animation-delay: calc(var(--doc-index, 0) * 85ms + 40ms);
  transition: rotate 280ms var(--ease-smooth-out), translate 280ms var(--ease-smooth-out);
  will-change: transform, opacity, filter;
}

.doc-fan-slot:hover {
  z-index: 20;
  translate: 0 -6px;
}

.doc-fan-slot.is-spread-mode:hover {
  rotate: calc(var(--rest-rot, 0deg) * -1);
}

.doc-sheet.tilt-surface {
  transform:
    perspective(1000px)
    rotateX(var(--tilt-rx, 0deg))
    rotateY(var(--tilt-ry, 0deg));
  transform-style: preserve-3d;
  transition: transform 650ms var(--ease-smooth-out),
              border-color 200ms ease,
              background-color 200ms ease,
              box-shadow 260ms ease;
  will-change: transform;
}

.doc-sheet.tilt-surface.is-tilting {
  transition: transform 240ms var(--ease-smooth-out),
              border-color 200ms ease,
              background-color 200ms ease,
              box-shadow 260ms ease;
}

.t-tilt.is-hover .doc-sheet {
  border-color: rgba(245, 244, 239, 0.55);
  background-color: #1b1a18;
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.55);
}

.t-tilt-glare {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  mix-blend-mode: screen;
  background: radial-gradient(
    circle 180px at var(--tilt-gx, 50%) var(--tilt-gy, 50%),
    rgba(245, 244, 239, 0.16),
    rgba(245, 244, 239, 0) 76%
  );
  transition: opacity var(--duration-fast) var(--ease-smooth-out);
}

.t-tilt.is-hover .t-tilt-glare {
  opacity: 0.9;
}

.doc-modal-enter-active { transition: opacity var(--duration-fast) var(--ease-smooth-out); }
.doc-modal-leave-active { transition: opacity var(--duration-quick) var(--ease-smooth-out); }
.doc-modal-enter-active .doc-modal-card { transition: transform var(--duration-fast) var(--ease-smooth-out), opacity var(--duration-fast) ease; }
.doc-modal-leave-active .doc-modal-card { transition: transform var(--duration-quick) var(--ease-smooth-out), opacity var(--duration-quick) ease; }
.doc-modal-enter-from, .doc-modal-leave-to { opacity: 0; }
.doc-modal-enter-from .doc-modal-card { opacity: 0; transform: translateY(10px) scale(var(--scale-large)); }
.doc-modal-leave-to .doc-modal-card { opacity: 0; transform: scale(0.98); }

.doc-swap-enter-active, .doc-swap-leave-active {
  transition: opacity 160ms ease, transform 180ms var(--ease-smooth-out), filter 160ms ease;
}
.doc-swap-enter-from { opacity: 0; filter: blur(2px); transform: translateX(8px); }
.doc-swap-leave-to { opacity: 0; filter: blur(2px); transform: translateX(-8px); }

@media (prefers-reduced-motion: reduce) {
  .folder-paper, .folder-flap, .dossier-drawer, .doc-fan-slot,
  .doc-sheet.tilt-surface, .t-tilt-glare,
  .doc-modal-enter-active, .doc-modal-leave-active,
  .doc-swap-enter-active, .doc-swap-leave-active {
    animation: none !important;
    transition: none !important;
    transform: none !important;
    rotate: 0deg !important;
    translate: 0 0 !important;
    filter: none !important;
  }
}
</style>
