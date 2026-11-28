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
import { useTactile, onSpotlightMove } from '../../composables/useTactile'
import ProjectBlueprintVisual from '../ProjectBlueprintVisual.vue'

const { t, isTh } = useI18n()
const { soundEnabled, playTactileSound: playSound } = useTactile()

const visible = ref(false)
const openFolderId = ref(null)
const viewMode = ref('spread') // 'spread' | 'grid'
const dealVersion = ref(0)
const activeDocIndex = ref(null)
const hoveredDocIdx = ref(null)

let observer

function getReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// 3D pointer-tracked tilt + glare (bound to outer flat wrapper to prevent hover flicker)
function handleTiltMove(e, maxDeg = 10) {
  if (getReducedMotion()) return
  const wrapper = e.currentTarget
  const card = wrapper.querySelector('.tilt-surface')
  if (!card) return
  const r = wrapper.getBoundingClientRect()
  const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
  const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))
  wrapper.classList.add('is-hover')
  card.classList.add('is-tilting')
  card.style.setProperty('--tilt-ry', `${((px - 0.5) * maxDeg).toFixed(2)}deg`)
  card.style.setProperty('--tilt-rx', `${((0.5 - py) * maxDeg).toFixed(2)}deg`)
  card.style.setProperty('--tilt-gx', `${(px * 100).toFixed(1)}%`)
  card.style.setProperty('--tilt-gy', `${(py * 100).toFixed(1)}%`)
}

function handleTiltLeave(e) {
  const wrapper = e.currentTarget
  const card = wrapper.querySelector('.tilt-surface')
  wrapper.classList.remove('is-hover')
  if (!card) return
  card.classList.remove('is-tilting')
  card.style.setProperty('--tilt-rx', '0deg')
  card.style.setProperty('--tilt-ry', '0deg')
}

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
    code: 'CASE-01',
    stamp: 'FIVEM / ESX',
    company: isTh.value ? 'การพัฒนา FiveM และ ESX' : 'FiveM & ESX Development',
    role: isTh.value
      ? 'นักพัฒนาระบบ Backend และ Gameplay Systems'
      : 'Backend & Gameplay Systems Developer',
    period: isTh.value ? 'พัฒนาร่วมกับทีม' : 'Collaborative Development',
    desc: isTh.value
      ? 'ร่วมพัฒนากับนักพัฒนาคนอื่นในโปรเจกต์เซิร์ฟเวอร์ FiveM โดยโฟกัสหลักที่การเขียน Backend ด้วย Lua, ระบบเกมเพลย์ และการปรับแต่งเฟรมเวิร์ก ESX รับผิดชอบการวางตรรกะฝั่งเซิร์ฟเวอร์และไคลเอนต์ควบคู่กับทีมที่ดูแลด้าน UI/UX'
      : 'Collaborate with other developers on FiveM server projects, primarily focusing on Lua backend development, gameplay systems, and ESX framework modifications. Responsible for implementing and refining server-side and client-side logic alongside teammates handling UI/UX.',
    highlights: isTh.value
      ? [
          'พัฒนาและปรับแต่งสคริปต์ Lua สำหรับระบบเกมเพลย์ทั้งฝั่งเซิร์ฟเวอร์และไคลเอนต์',
          'ดัดแปลงและต่อยอด Resource บนฐาน ESX ให้ตรงตามความต้องการของโปรเจกต์',
          'ออกแบบตรรกะเกมเพลย์ การจัดการ Event และการสื่อสารระหว่าง Client–Server',
          'วิเคราะห์จุดคอขวดด้านประสิทธิภาพและลดการประมวลผลที่ไม่จำเป็นฝั่งไคลเอนต์',
        ]
      : [
          'Develop and modify Lua scripts for server and client gameplay systems.',
          'Customize and extend ESX-based resources to meet project requirements.',
          'Implement gameplay logic, event handling, and client-server communication.',
          'Investigate performance bottlenecks and reduce unnecessary client-side processing.',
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
          ? 'ระบบ Anti-Cheat 5 ขั้นตอนครบวงจร: SYN Launcher (Tauri v2), Rust Ring-3 SAC-Core (ไม่เปิด Handle เกม), WSS HMAC-SHA256, Axum Risk Engine และ syn_guard/watcher (0.01ms)'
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
    code: 'CASE-02',
    stamp: 'WEB / NUI',
    company: isTh.value ? 'การพัฒนาเว็บและ Backend' : 'Web & Backend Development',
    role: isTh.value
      ? 'เว็บแอปพลิเคชัน Full-Stack และ Interactive UI'
      : 'Full-Stack Applications & Interactive UI',
    period: isTh.value ? 'โปรเจกต์ต่อเนื่อง' : 'Ongoing Projects',
    desc: isTh.value
      ? 'พัฒนาเว็บแอปพลิเคชันแบบ Full-Stack, หน้าต่าง NUI สมัยใหม่ และโปรแกรมยูทิลิตี้บนเดสก์ท็อป ตั้งแต่แพลตฟอร์มจองโต๊ะร้านอาหาร 2 ภาษาด้วย Next.js, Better Auth และ MongoDB ไปจนถึงสมาร์ทโฟน Svelte 5 และเครื่องมือ Python'
      : 'Build full-stack web applications, modern NUI frontends, and desktop utilities — from bilingual Next.js reservation platforms with Better Auth and MongoDB to Svelte 5 smartphones and Python tools.',
    highlights: isTh.value
      ? [
          'สร้างแอปพลิเคชัน Full-Stack ด้วย Next.js App Router, TypeScript, Vue.js และ Svelte 5',
          'พัฒนาระบบยืนยันตัวตนด้วย Session, การตรวจสิทธิ์ตามบทบาท และแดชบอร์ดวิเคราะห์ข้อมูล',
          'สร้างอินเทอร์เฟซ FiveM NUI และเว็บที่ลื่นไหลพร้อมระบบ Design Tokens',
          'พัฒนาโปรแกรมยูทิลิตี้บน Windows ด้วย Python (CustomTkinter, ระบบอัตโนมัติ MIDI)',
        ]
      : [
          'Build full-stack applications using Next.js App Router, TypeScript, Vue.js, and Svelte 5.',
          'Implement session authentication, role guards, and analytics dashboards with Better Auth & MongoDB.',
          'Engineer responsive FiveM NUI interfaces and modern editorial web applications.',
          'Develop Windows desktop utilities in Python (CustomTkinter, MIDI automation).',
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
    code: 'CASE-03',
    stamp: 'LINUX / OPS',
    company: isTh.value ? 'การดูแลระบบ Linux และเซิร์ฟเวอร์' : 'Linux & Server Administration',
    role: isTh.value
      ? 'การตั้งค่าเซิร์ฟเวอร์และการแก้ไขปัญหา'
      : 'Server Configuration & Troubleshooting',
    period: isTh.value ? 'ปฏิบัติงานจริง' : 'Hands-on Practice',
    desc: isTh.value
      ? 'สะสมประสบการณ์ภาคปฏิบัติในการตั้งค่าสภาพแวดล้อมเซิร์ฟเวอร์ Linux รวมถึงการไล่ตรวจสอบและแก้ไขปัญหาทั้งฝั่งเซิร์ฟเวอร์เกมและโครงสร้างพื้นฐานสำหรับการพัฒนา'
      : 'Build practical experience configuring Linux server environments and troubleshooting issues across game-server operations and development infrastructure.',
    highlights: isTh.value
      ? [
          'ตั้งค่าและดูแลสภาพแวดล้อมโฮสติ้งบนระบบปฏิบัติการ Linux',
          'จัดการ Resource, Service และการตั้งค่าต่างๆ ของเซิร์ฟเวอร์สำหรับงานพัฒนา',
          'ศึกษาด้านระบบเครือข่าย ขั้นตอนการ Deploy และความปลอดภัยในการปฏิบัติการ',
        ]
      : [
          'Configure and maintain Linux-based hosting environments.',
          'Manage development resources, services, and server configurations.',
          'Explore networking, deployment workflows, and operational security.',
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
  hoveredDocIdx.value = null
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
  // Desk spread resting organic tilt vs clean grid 0deg
  const deskAngles = total === 4 ? [-2.2, 1.1, -1.3, 2.1] : [-2.0, 0.8, 1.9]
  const deskY = total === 4 ? [8, -4, 4, -6] : [6, -6, 6]
  const restRot = viewMode.value === 'spread' ? (deskAngles[idx] ?? 0) : 0
  const restY = viewMode.value === 'spread' ? (deskY[idx] ?? 0) : 0

  return {
    '--doc-index': idx,
    '--fan-x': `${Math.round(-offset * 85)}px`,
    '--fan-rot': `${(offset * -7).toFixed(1)}deg`,
    '--rest-rot': `${restRot}deg`,
    '--rest-y': `${restY}px`,
  }
}

const communities = computed(() => [
  {
    company: 'RERUN Community',
    role: isTh.value
      ? 'โปรเจกต์คอมมูนิตี้และเซิร์ฟเวอร์ FiveM'
      : 'FiveM Community & Server Project',
    period: isTh.value ? '2026 — ปัจจุบัน' : '2026 — Present',
    status: isTh.value ? 'กำลังพัฒนา' : 'In Development',
    desc: isTh.value
      ? 'พัฒนาโปรเจกต์คอมมูนิตี้ FiveM ที่เน้นโครงสร้างระบบเซิร์ฟเวอร์ที่ทำงานสอดประสานกัน ประสบการณ์เกมเพลย์ที่ตอบสนองดี และบรรยากาศที่เป็นมิตรต่อผู้เล่น'
      : 'Developing a FiveM community project focused on cohesive server systems, responsive gameplay experiences, and a welcoming environment.',
    highlights: isTh.value
      ? [
          'วางสถาปัตยกรรมพื้นฐานด้านเทคนิคของเซิร์ฟเวอร์ทั้งหมด',
          'ออกแบบระบบเกมเพลย์และโครงสร้าง Resource แบบโมดูลาร์',
          'นำบทเรียนจากประสบการณ์การพัฒนา FiveM ตลอดหลายปีมาประยุกต์ใช้จริง',
        ]
      : [
          'Architecting the technical foundation of the server.',
          'Designing gameplay systems and modular resource architecture.',
          'Applying lessons from years of FiveM development experience.',
        ],
    stack: ['FiveM', 'Gameplay Systems', 'Server Development', 'Community Building'],
  },
  {
    company: 'SynOrigin',
    role: isTh.value ? 'แบรนด์เทคนิคส่วนตัว' : 'Personal Technical Brand',
    period: isTh.value ? '2025 — ปัจจุบัน' : '2025 — Present',
    status: null,
    desc: isTh.value
      ? 'ก่อตั้งแบรนด์ส่วนตัวเพื่อสะท้อนความสนใจด้านเทคนิคและงานพัฒนาอิสระ ใช้เป็นพื้นที่หลักสำหรับจัดระเบียบและนำเสนอผลงานซอฟต์แวร์ต่างๆ'
      : 'Established a personal brand representing my technical interests and independent development work — a foundation for organizing and presenting software projects.',
    highlights: [],
    stack: ['Personal Brand', 'Software Engineering', 'Systems'],
  },
])
</script>

<template>
  <section id="experience" class="py-20 sm:py-28 lg:py-28 font-hn text-cream">
    <div class="editorial-shell">
      <div :class="['editorial-rule h-0.5 w-full bg-cream mb-12 lg:mb-14', visible && 'is-visible']" />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12">
        <!-- Left Index Column -->
        <div class="lg:col-span-3 2xl:col-span-2">
          <div class="sticky top-24 space-y-6">
            <p class="text-xs uppercase tracking-[0.2em] text-cream/55">
              {{ t.experience.index }}
            </p>
            <div class="hidden lg:block pt-5 border-t border-cream/15 space-y-1.5 font-mono text-xs text-cream/40">
              <p>{{ experiences.length }} {{ isTh ? 'แฟ้มผลงาน' : 'Portfolio Folders' }}</p>
              <p>{{ communities.length }} {{ isTh ? 'โปรเจกต์และแบรนด์' : 'Initiatives' }}</p>
            </div>
            <!-- Quick folder jump buttons in left rail on desktop -->
            <div class="hidden lg:flex flex-col gap-2 pt-4 border-t border-cream/10">
              <button
                v-for="f in experiences"
                :key="`rail-${f.id}`"
                type="button"
                @click="toggleFolder(f.id)"
                class="text-left cursor-pointer font-mono text-[11px] transition-colors flex items-center justify-between gap-2"
                :class="openFolderId === f.id ? 'text-cream' : 'text-cream/40 hover:text-cream/80'"
              >
                <span>{{ f.code }}</span>
                <span class="text-[10px]">{{ openFolderId === f.id ? 'OPEN' : `${f.documents.length}D` }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Right Content Column -->
        <div class="lg:col-span-9 2xl:col-span-10 space-y-16 lg:space-y-20">
          <div :class="['editorial-reveal', visible && 'is-visible']">
            <h2 class="text-3xl sm:text-5xl xl:text-[3.4rem] font-normal leading-[1.1] tracking-[-0.02em] text-cream max-w-5xl">
              {{ t.experience.headline }}
            </h2>
          </div>

          <!-- Development Practice — Interactive 3D Portfolio Folders -->
          <div :class="['editorial-reveal space-y-8', visible && 'is-visible']" style="transition-delay: 100ms">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <div class="flex items-center gap-4">
                <p class="text-xs uppercase tracking-[0.2em] text-cream/50">
                  {{ t.experience.devHeading }}
                </p>
                <span class="hidden sm:inline text-cream/20">/</span>
                <p class="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.14em] text-cream/45">
                  {{
                    openFolderId
                      ? (isTh ? 'คลิกแฟ้มเดิมเพื่อปิด · ชี้และคลิกเอกสารเพื่อสำรวจ' : 'Click active folder to close · Hover & click sheets to explore')
                      : (isTh ? 'ชี้แฟ้มเพื่อแง้มดู · คลิกเพื่อกระจายเอกสาร' : 'Hover to peek inside · Click to fan out documents')
                  }}
                </p>
              </div>

              <!-- Tactile Sound Toggle -->
              <button
                type="button"
                @click="soundEnabled = !soundEnabled; if (soundEnabled) playSound('click')"
                class="inline-flex items-center gap-1.5 cursor-pointer font-mono text-[11px] uppercase tracking-[0.16em] border border-cream/20 px-2.5 py-1 transition-colors duration-200"
                :class="soundEnabled ? 'text-cream/85 hover:border-cream/50' : 'text-cream/35 border-cream/10 hover:text-cream/65'"
                :title="isTh ? 'เปิด/ปิดเสียงเอฟเฟกต์กระดาษ' : 'Toggle subtle paper SFX'"
              >
                <Volume2 v-if="soundEnabled" :size="13" :stroke-width="1.5" />
                <VolumeX v-else :size="13" :stroke-width="1.5" />
                <span>SFX {{ soundEnabled ? 'ON' : 'OFF' }}</span>
              </button>
            </div>

            <!-- 3-Column 3D Archival Folder Shelf -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9 pt-6">
              <div
                v-for="folder in experiences"
                :key="folder.id"
                class="t-tilt folder-wrapper"
                @pointermove="handleTiltMove($event, 8)"
                @pointerleave="handleTiltLeave"
              >
                <button
                  type="button"
                  @click="toggleFolder(folder.id)"
                  :aria-expanded="openFolderId === folder.id"
                  class="folder-card group relative w-full text-left cursor-pointer focus:outline-none"
                  :class="openFolderId === folder.id && 'is-open'"
                >
                  <!-- Folder Top Archival Tab -->
                  <div class="flex items-end justify-between pr-2 relative z-10">
                    <div
                      class="folder-tab inline-flex items-center gap-2 px-4 py-1.5 border-t border-l border-r text-[11px] font-mono uppercase tracking-[0.16em] transition-all duration-300"
                      :class="
                        openFolderId === folder.id
                          ? 'bg-cream text-[#0a0a0a] border-cream'
                          : 'bg-[#171715] text-cream/70 border-cream/20 group-hover:border-cream/50 group-hover:text-cream'
                      "
                    >
                      <span
                        class="inline-block h-1.5 w-1.5 rounded-full transition-colors"
                        :class="openFolderId === folder.id ? 'bg-[#0a0a0a]' : 'bg-cream/40 group-hover:bg-cream'"
                      />
                      <span>{{ folder.code }}</span>
                    </div>
                    <span class="font-mono text-[10px] uppercase tracking-[0.16em] text-cream/45 pb-1">
                      {{ folder.documents.length }} {{ isTh ? 'เอกสาร' : 'DOCS' }}
                    </span>
                  </div>

                  <!-- 3D Folder Pocket Assembly -->
                  <div class="folder-stage relative">
                    <!-- Folder Back Plate -->
                    <div
                      aria-hidden="true"
                      class="absolute inset-0 border border-cream/20 bg-[#0d0d0c]"
                    />

                    <!-- 3 Labeled Mini-Document Sheets Peeking Out & Fanning on Hover! -->
                    <div
                      aria-hidden="true"
                      class="folder-paper folder-paper-1 pointer-events-none absolute inset-x-5 top-0 h-16 border border-cream/25 bg-[#1e1d1a] px-3 pt-1.5 flex items-start justify-between font-mono text-[9px] text-cream/45"
                    >
                      <span>{{ folder.documents[0]?.docId }}</span>
                      <span class="truncate max-w-[65%] opacity-70">{{ folder.documents[0]?.title }}</span>
                    </div>
                    <div
                      aria-hidden="true"
                      class="folder-paper folder-paper-2 pointer-events-none absolute inset-x-3.5 top-0 h-16 border border-cream/35 bg-[#262521] px-3 pt-1.5 flex items-start justify-between font-mono text-[9px] text-cream/60"
                    >
                      <span>{{ folder.documents[1]?.docId }}</span>
                      <span class="truncate max-w-[65%] opacity-75">{{ folder.documents[1]?.title }}</span>
                    </div>
                    <div
                      aria-hidden="true"
                      class="folder-paper folder-paper-3 pointer-events-none absolute inset-x-2 top-0 h-16 border border-cream/45 bg-[#2f2e29] px-3 pt-1.5 flex items-start justify-between font-mono text-[9px] text-cream/75"
                    >
                      <span>{{ folder.documents[2]?.docId }}</span>
                      <span class="truncate max-w-[65%] opacity-80">{{ folder.documents[2]?.title }}</span>
                    </div>

                    <!-- 3D Hinged Front Cover with Cursor Glare -->
                    <div
                      class="folder-flap tilt-surface relative z-20 overflow-hidden border p-6 lg:p-7 min-h-[235px] flex flex-col justify-between gap-5"
                      :class="
                        openFolderId === folder.id
                          ? 'bg-[#1a1917] border-cream/80 shadow-[0_24px_48px_rgba(0,0,0,0.65)]'
                          : 'bg-[#121210] border-cream/25 group-hover:border-cream/55 group-hover:bg-[#171614]'
                      "
                    >
                      <!-- Cursor-tracked studio glare -->
                      <div aria-hidden="true" class="t-tilt-glare" />

                      <!-- Subtle diagonal archival stamp watermark -->
                      <span
                        aria-hidden="true"
                        class="folder-stamp pointer-events-none absolute right-4 bottom-12 font-mono text-[10px] uppercase tracking-[0.22em] border border-cream/15 px-2 py-0.5 text-cream/15 select-none"
                      >
                        {{ folder.stamp }}
                      </span>

                      <div class="relative z-10 space-y-3">
                        <div class="flex items-center justify-between gap-2">
                          <span class="font-mono text-[11px] uppercase tracking-[0.16em] text-cream/45">
                            {{ folder.period }}
                          </span>
                          <FolderOpen
                            v-if="openFolderId === folder.id"
                            :size="18"
                            :stroke-width="1.5"
                            class="text-cream shrink-0"
                          />
                          <Folder
                            v-else
                            :size="18"
                            :stroke-width="1.5"
                            class="text-cream/45 group-hover:text-cream transition-colors shrink-0"
                          />
                        </div>

                        <div>
                          <h3 class="text-xl lg:text-[1.4rem] font-normal text-cream leading-snug">
                            {{ folder.company }}
                          </h3>
                          <p class="text-xs sm:text-sm text-cream/60 mt-1 leading-relaxed">
                            {{ folder.role }}
                          </p>
                        </div>
                      </div>

                      <div class="relative z-10 space-y-4">
                        <div class="flex flex-wrap gap-1.5">
                          <span
                            v-for="tech in folder.stack.slice(0, 4)"
                            :key="tech"
                            class="font-mono text-[10px] text-cream/60 border border-cream/15 px-1.5 py-0.5 bg-[#0a0a0a]/40"
                          >
                            {{ tech }}
                          </span>
                        </div>

                        <div class="pt-3 border-t border-cream/15 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
                          <span :class="openFolderId === folder.id ? 'text-cream' : 'text-cream/55 group-hover:text-cream'">
                            {{
                              openFolderId === folder.id
                                ? (isTh ? 'แฟ้มกำลังเปิดอยู่' : 'Folder Opened')
                                : (isTh ? 'เปิดแฟ้มดูเอกสาร' : 'Open Folder')
                            }}
                          </span>
                          <span
                            class="inline-block transition-transform duration-300"
                            :class="openFolderId === folder.id ? 'rotate-45 text-cream' : 'text-cream/45 group-hover:translate-x-1 group-hover:text-cream'"
                          >
                            {{ openFolderId === folder.id ? '+' : '→' }}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            <!-- Opened Folder Dossier Workspace (Smooth Expand + Interactive Desk Spread) -->
            <div class="dossier-drawer" :class="activeFolder && 'is-open'">
              <div class="dossier-drawer-inner">
                <div
                  v-if="activeFolder"
                  :key="activeFolder.id"
                  class="mt-3 border border-cream/30 bg-[#0e0e0d] relative overflow-hidden"
                >
                  <!-- Subtle drafting dot-grid desk surface -->
                  <div aria-hidden="true" class="desk-dots pointer-events-none absolute inset-0 opacity-40" />

                  <div class="relative z-10 p-6 sm:p-8 lg:p-10 space-y-8">
                    <!-- Dossier Header & Interactive Control Bar -->
                    <div class="flex flex-col xl:flex-row xl:items-start justify-between gap-6 pb-6 border-b border-cream/15">
                      <div class="space-y-3 max-w-3xl">
                        <div class="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-cream/55">
                          <span class="bg-cream text-[#0a0a0a] px-2 py-0.5">{{ activeFolder.code }}</span>
                          <span>{{ activeFolder.period }}</span>
                          <span class="text-cream/25">/</span>
                          <span>{{ activeFolder.documents.length }} {{ isTh ? 'เอกสารภายในแฟ้ม' : 'Documents Inside' }}</span>
                        </div>

                        <h3 class="text-2xl sm:text-3xl font-normal text-cream">
                          {{ activeFolder.company }}
                        </h3>

                        <p class="text-sm sm:text-[15px] leading-relaxed text-cream/70">
                          {{ activeFolder.desc }}
                        </p>
                      </div>

                      <!-- Interactive Toolbar: Spread/Grid Toggle + Re-deal + Close -->
                      <div class="flex flex-wrap items-center gap-2.5 shrink-0">
                        <!-- Sliding Mode Switcher -->
                        <div class="relative inline-flex items-center border border-cream/25 bg-[#0a0a0a] p-0.5 font-mono text-[11px] uppercase tracking-[0.14em]">
                          <span
                            aria-hidden="true"
                            class="absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] bg-cream transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                            :class="viewMode === 'spread' ? 'translate-x-0' : 'translate-x-full'"
                          />
                          <button
                            type="button"
                            @click="setMode('spread')"
                            class="relative z-10 inline-flex items-center gap-1.5 cursor-pointer px-3 py-1.5 transition-colors duration-200"
                            :class="viewMode === 'spread' ? 'text-[#0a0a0a]' : 'text-cream/65 hover:text-cream'"
                          >
                            <Layers :size="12" :stroke-width="1.6" />
                            <span>{{ isTh ? 'กางโต๊ะ' : 'Spread' }}</span>
                          </button>
                          <button
                            type="button"
                            @click="setMode('grid')"
                            class="relative z-10 inline-flex items-center gap-1.5 cursor-pointer px-3 py-1.5 transition-colors duration-200"
                            :class="viewMode === 'grid' ? 'text-[#0a0a0a]' : 'text-cream/65 hover:text-cream'"
                          >
                            <LayoutGrid :size="12" :stroke-width="1.6" />
                            <span>{{ isTh ? 'ตาราง' : 'Grid' }}</span>
                          </button>
                        </div>

                        <!-- Re-deal Animation Button -->
                        <button
                          type="button"
                          @click="redealDocuments"
                          class="inline-flex items-center gap-1.5 cursor-pointer border border-cream/25 bg-[#0a0a0a] px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-cream/75 hover:border-cream hover:text-cream transition-colors"
                        >
                          <RotateCcw :size="12" :stroke-width="1.6" />
                          <span>{{ isTh ? 'แจกใหม่' : 'Re-deal' }}</span>
                        </button>

                        <!-- Close Folder -->
                        <button
                          type="button"
                          @click="toggleFolder(activeFolder.id)"
                          class="inline-flex items-center gap-1.5 cursor-pointer border border-cream/25 bg-[#0a0a0a] px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-cream/75 hover:border-cream hover:text-cream transition-colors"
                        >
                          <X :size="13" :stroke-width="1.6" />
                          <span>{{ isTh ? 'ปิดแฟ้ม' : 'Close' }}</span>
                        </button>
                      </div>
                    </div>

                    <!-- Fanned-Out Project Documents Desk -->
                    <div class="py-2">
                      <div class="flex items-center justify-between mb-6">
                        <p class="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/50">
                          {{
                            viewMode === 'spread'
                              ? (isTh ? 'เอกสารที่กางกระจายบนโต๊ะ — ชี้เพื่อเอียง 3 มิติ · คลิกเพื่ออ่าน' : 'Desk Spread — Hover for 3D tilt · Click to inspect')
                              : (isTh ? 'สารบัญเอกสารภายในแฟ้ม' : 'Aligned Dossier Grid')
                          }}
                        </p>
                        <span class="hidden sm:inline font-mono text-[11px] text-cream/40">
                          {{ activeFolder.documents.length }} {{ isTh ? 'แผ่น' : 'sheets' }}
                        </span>
                      </div>

                      <div
                        :key="`${activeFolder.id}-${dealVersion}`"
                        class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7"
                        :class="activeFolder.documents.length === 3 ? 'xl:grid-cols-3' : 'xl:grid-cols-4'"
                      >
                        <div
                          v-for="(doc, dIdx) in activeFolder.documents"
                          :key="`${activeFolder.id}-${doc.docId}-${dealVersion}`"
                          :style="getFanStyle(dIdx, activeFolder.documents.length)"
                          class="t-tilt doc-fan-slot"
                          :class="[
                            viewMode === 'spread' && 'is-spread-mode',
                            hoveredDocIdx !== null && hoveredDocIdx !== dIdx && 'is-dimmed',
                          ]"
                          @pointermove="handleTiltMove($event, 12)"
                          @pointerenter="hoveredDocIdx = dIdx"
                          @pointerleave="hoveredDocIdx = null; handleTiltLeave($event)"
                        >
                          <article
                            @click="openDoc(dIdx)"
                            class="doc-sheet tilt-surface group relative h-full cursor-pointer overflow-hidden border border-cream/25 bg-[#161513] p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-[0_14px_32px_rgba(0,0,0,0.45)]"
                          >
                            <!-- Cursor-tracked specular glare -->
                            <div aria-hidden="true" class="t-tilt-glare" />

                            <!-- Folded Paper Dog-Ear Corner -->
                            <span
                              aria-hidden="true"
                              class="doc-dogear pointer-events-none absolute top-0 right-0 h-5 w-5 border-b border-l border-cream/25 bg-[#0e0e0d] transition-transform duration-300"
                            />

                            <div class="relative z-10 space-y-4">
                              <!-- Sheet Meta Header -->
                              <div class="flex items-center justify-between gap-2 pr-5 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/50">
                                <span class="inline-flex items-center gap-1.5 text-cream/85">
                                  <FileText :size="12" :stroke-width="1.5" />
                                  {{ doc.docId }}
                                </span>
                                <span class="border border-cream/25 px-1.5 py-0.5 text-cream/80 bg-[#0a0a0a]/50">
                                  {{ doc.status }}
                                </span>
                              </div>

                              <div class="space-y-1.5">
                                <div class="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/45">
                                  <span>{{ doc.tag }}</span>
                                  <span class="text-cream/65">{{ doc.metric }}</span>
                                </div>
                                <h4 class="text-lg font-normal text-cream leading-snug">
                                  {{ doc.title }}
                                </h4>
                              </div>

                              <p class="text-xs sm:text-[13px] leading-relaxed text-cream/70">
                                {{ doc.summary }}
                              </p>

                              <ul class="space-y-1.5 pt-2.5 border-t border-cream/10 text-xs leading-relaxed text-cream/60">
                                <li
                                  v-for="pt in doc.points.slice(0, 2)"
                                  :key="pt"
                                  class="flex items-baseline gap-2"
                                >
                                  <span class="text-cream/35 select-none">&mdash;</span>
                                  <span>{{ pt }}</span>
                                </li>
                              </ul>
                            </div>

                            <!-- Sheet Footer -->
                            <div class="relative z-10 pt-3 border-t border-cream/15 flex items-center justify-between gap-2">
                              <div class="flex flex-wrap gap-1 min-w-0">
                                <span
                                  v-for="tech in doc.stack.slice(0, 2)"
                                  :key="tech"
                                  class="font-mono text-[10px] text-cream/55 border border-cream/15 px-1.5 py-0.5 bg-[#0a0a0a]/40"
                                >
                                  {{ tech }}
                                </span>
                              </div>
                              <span class="font-mono text-[10px] uppercase tracking-[0.14em] text-cream/60 group-hover:text-cream inline-flex items-center gap-1 shrink-0">
                                {{ isTh ? 'เปิดอ่าน' : 'Inspect' }}
                                <ArrowUpRight
                                  :size="12"
                                  :stroke-width="1.5"
                                  class="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                              </span>
                            </div>
                          </article>
                        </div>
                      </div>
                    </div>

                    <!-- Key Responsibilities Strip Inside Folder -->
                    <div class="pt-6 border-t border-cream/15 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      <div class="lg:col-span-4 space-y-2.5">
                        <p class="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/45">
                          {{ isTh ? 'หน้าที่และขอบเขตงานหลัก' : 'Core Responsibilities' }}
                        </p>
                        <div class="flex flex-wrap gap-1.5 pt-1">
                          <span
                            v-for="tech in activeFolder.stack"
                            :key="tech"
                            class="font-mono text-[11px] text-cream/65 border border-cream/15 px-2 py-0.5 bg-[#0a0a0a]/50"
                          >
                            {{ tech }}
                          </span>
                        </div>
                      </div>

                      <ul class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-xs sm:text-sm leading-relaxed text-cream/65">
                        <li
                          v-for="highlight in activeFolder.highlights"
                          :key="highlight"
                          class="flex items-baseline gap-2.5"
                        >
                          <span class="text-cream/35 select-none shrink-0">&mdash;</span>
                          <span>{{ highlight }}</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Initiatives & Community — Side-by-Side 2-Col Editorial Grid on Desktop -->
          <div :class="['editorial-reveal', visible && 'is-visible']" style="transition-delay: 180ms">
            <p class="text-xs uppercase tracking-[0.2em] text-cream/50 mb-6">
              {{ t.experience.communityHeading }}
            </p>

            <div class="grid grid-cols-1 lg:grid-cols-2 border-t border-b border-cream/15 divide-y lg:divide-y-0 lg:divide-x divide-cream/15">
              <article
                v-for="item in communities"
                :key="item.company"
                @pointermove="onSpotlightMove"
                class="spot-surface py-8 lg:p-8 flex flex-col justify-between gap-6 transition-colors duration-200"
              >
                <div class="space-y-4">
                  <div class="flex items-baseline justify-between gap-3">
                    <span class="font-mono text-[11px] uppercase tracking-[0.16em] text-cream/45">
                      {{ item.period }}
                    </span>
                    <span
                      v-if="item.status"
                      class="font-mono text-[10px] uppercase tracking-[0.16em] text-cream border border-cream/30 px-2 py-0.5"
                    >
                      {{ item.status }}
                    </span>
                  </div>

                  <div>
                    <h3 class="text-2xl font-normal text-cream">
                      {{ item.company }}
                    </h3>
                    <p class="text-sm text-cream/65 mt-1">{{ item.role }}</p>
                  </div>

                  <p class="text-sm leading-relaxed text-cream/75">
                    {{ item.desc }}
                  </p>

                  <ul v-if="item.highlights.length" class="space-y-1.5 text-sm leading-relaxed text-cream/65">
                    <li
                      v-for="h in item.highlights"
                      :key="h"
                      class="flex items-baseline gap-3"
                    >
                      <span class="text-cream/35 select-none">&mdash;</span>
                      <span>{{ h }}</span>
                    </li>
                  </ul>
                </div>

                <div class="pt-4 border-t border-cream/10 flex flex-wrap gap-1.5">
                  <span
                    v-for="tech in item.stack"
                    :key="tech"
                    class="font-mono text-[11px] text-cream/60 border border-cream/15 px-2 py-0.5"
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

    <!-- Document Reader Lightbox Modal with Prev/Next Sheet Flipping -->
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
          <div class="absolute inset-0 bg-black/80 backdrop-blur-sm" @click="activeDocIndex = null" />

          <div class="doc-modal-card relative z-10 w-full max-w-3xl border border-cream/30 bg-[#141412] shadow-2xl overflow-hidden">
            <!-- Modal Header -->
            <div class="flex items-start justify-between gap-6 px-6 py-5 border-b border-cream/15 bg-[#10100e]">
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cream/50">
                  <span class="text-cream">{{ selectedDoc.folderCode }}</span>
                  <span>/</span>
                  <span>{{ selectedDoc.docId }}</span>
                  <span>·</span>
                  <span>{{ selectedDoc.tag }}</span>
                </div>
                <h3 class="text-xl sm:text-2xl font-normal text-cream">
                  {{ selectedDoc.title }}
                </h3>
              </div>

              <button
                type="button"
                @click="activeDocIndex = null"
                :aria-label="isTh ? 'ปิดเอกสาร' : 'Close document'"
                class="cursor-pointer p-1 text-cream/70 hover:text-cream transition-colors"
              >
                <X :size="22" :stroke-width="1.5" />
              </button>
            </div>

            <!-- Animated Sheet Body -->
            <Transition name="doc-swap" mode="out-in">
              <div :key="`${selectedDoc.folderCode}-${selectedDoc.docId}`" class="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
                <div class="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                  <span class="border border-cream/25 px-2 py-0.5 text-cream/85">{{ selectedDoc.status }}</span>
                  <span class="text-cream/55">{{ selectedDoc.metric }}</span>
                </div>

                <ProjectBlueprintVisual v-if="selectedDoc.blueprintId" :doc-id="selectedDoc.blueprintId" />

                <p class="text-sm sm:text-base leading-relaxed text-cream/80">
                  {{ selectedDoc.summary }}
                </p>

                <div class="space-y-3 pt-4 border-t border-cream/15">
                  <p class="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/45">
                    {{ isTh ? 'รายละเอียดและจุดเด่นทางเทคนิค' : 'Technical Notes & Highlights' }}
                  </p>
                  <ul class="space-y-2 text-sm leading-relaxed text-cream/75">
                    <li
                      v-for="pt in selectedDoc.points"
                      :key="pt"
                      class="flex items-baseline gap-3"
                    >
                      <span class="text-cream/35 select-none">&mdash;</span>
                      <span>{{ pt }}</span>
                    </li>
                  </ul>
                </div>

                <div class="pt-4 border-t border-cream/15 flex flex-wrap items-center justify-between gap-4">
                  <div class="flex flex-wrap gap-1.5">
                    <span
                      v-for="tech in selectedDoc.stack"
                      :key="tech"
                      class="font-mono text-[11px] text-cream/70 border border-cream/15 px-2 py-0.5"
                    >
                      {{ tech }}
                    </span>
                  </div>

                  <a
                    v-if="selectedDoc.link"
                    :href="selectedDoc.link"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-cream border-b border-cream/40 pb-0.5 hover:opacity-65 transition-opacity"
                  >
                    <span>{{ selectedDoc.linkLabel }}</span>
                    <ArrowUpRight :size="14" :stroke-width="1.5" />
                  </a>
                </div>
              </div>
            </Transition>

            <!-- Footer Prev / Next Sheet Controls -->
            <div class="flex items-center justify-between gap-4 px-6 py-3.5 border-t border-cream/15 bg-[#10100e] font-mono text-xs">
              <button
                type="button"
                @click="stepDoc(-1)"
                class="inline-flex items-center gap-1.5 cursor-pointer uppercase tracking-[0.14em] text-cream/65 hover:text-cream transition-colors"
              >
                <ChevronLeft :size="15" :stroke-width="1.6" />
                <span>{{ isTh ? 'แผ่นก่อนหน้า' : 'Prev' }}</span>
              </button>

              <span class="text-cream/45 text-[11px] tracking-[0.18em]">
                {{ selectedDoc.index + 1 }} / {{ selectedDoc.total }}
              </span>

              <button
                type="button"
                @click="stepDoc(1)"
                class="inline-flex items-center gap-1.5 cursor-pointer uppercase tracking-[0.14em] text-cream/65 hover:text-cream transition-colors"
              >
                <span>{{ isTh ? 'แผ่นถัดไป' : 'Next' }}</span>
                <ChevronRight :size="15" :stroke-width="1.6" />
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
/* Drafting dot-grid surface inside opened folder desk */
.desk-dots {
  background-image: radial-gradient(rgba(239, 238, 233, 0.14) 1px, transparent 1px);
  background-size: 20px 20px;
}

/* 3D Folder Stage & Peeking Labeled Papers */
.folder-stage {
  perspective: 1100px;
}

.folder-paper {
  transform: translateY(-4px);
  transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1),
              border-color 260ms ease;
  will-change: transform;
}

.folder-paper-1 {
  transform: translateY(-9px) rotate(-1.2deg);
}
.folder-paper-2 {
  transform: translateY(-6px) rotate(0.6deg);
}
.folder-paper-3 {
  transform: translateY(-3px) rotate(-0.3deg);
}

/* Playful paper fan-up on hover */
.folder-card:hover .folder-paper-1 {
  transform: translateY(-30px) translateX(-8px) rotate(-4.5deg);
}
.folder-card:hover .folder-paper-2 {
  transform: translateY(-36px) rotate(0.8deg);
}
.folder-card:hover .folder-paper-3 {
  transform: translateY(-28px) translateX(8px) rotate(4.2deg);
}

/* Opened folder: papers rise clearly out of pocket */
.folder-card.is-open .folder-paper-1 {
  transform: translateY(-34px) translateX(-10px) rotate(-5.5deg);
}
.folder-card.is-open .folder-paper-2 {
  transform: translateY(-42px) rotate(0.5deg);
}
.folder-card.is-open .folder-paper-3 {
  transform: translateY(-32px) translateX(10px) rotate(5deg);
}

/* 3D Hinged Front Flap */
.folder-flap {
  transform-origin: bottom center;
  transform:
    perspective(1000px)
    rotateX(var(--tilt-rx, 0deg))
    rotateY(var(--tilt-ry, 0deg));
  transition: transform 550ms cubic-bezier(0.22, 1, 0.36, 1),
              border-color 250ms ease,
              background-color 250ms ease,
              box-shadow 350ms ease;
  will-change: transform;
}

.folder-card:hover .folder-flap {
  transform:
    perspective(1000px)
    rotateX(calc(-10deg + var(--tilt-rx, 0deg)))
    rotateY(var(--tilt-ry, 0deg));
}

.folder-card.is-open .folder-flap {
  transform:
    perspective(1000px)
    rotateX(calc(-16deg + var(--tilt-rx, 0deg)))
    rotateY(var(--tilt-ry, 0deg));
}

.folder-stamp {
  transform: rotate(-8deg);
  transition: transform 350ms cubic-bezier(0.22, 1, 0.36, 1),
              opacity 300ms ease;
}

.folder-card:hover .folder-stamp,
.folder-card.is-open .folder-stamp {
  transform: rotate(-4deg) scale(1.06);
  opacity: 0.7;
}

/* Smooth grid-rows drawer expansion for the opened folder workspace */
.dossier-drawer {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 450ms cubic-bezier(0.22, 1, 0.36, 1),
              opacity 320ms ease;
}

.dossier-drawer.is-open {
  grid-template-rows: 1fr;
  opacity: 1;
}

.dossier-drawer-inner {
  overflow: hidden;
  min-height: 0;
}

/* Staggered card-deal fan-out animation on the outer slot */
@keyframes doc-fan-deal {
  0% {
    opacity: 0;
    filter: blur(3px);
    transform: translate3d(var(--fan-x, 0px), -42px, 0) rotate(var(--fan-rot, 0deg)) scale(0.88);
  }
  100% {
    opacity: 1;
    filter: blur(0);
    transform: translate3d(0, var(--rest-y, 0px), 0) rotate(var(--rest-rot, 0deg)) scale(1);
  }
}

.doc-fan-slot {
  position: relative;
  animation: doc-fan-deal 560ms cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(var(--doc-index, 0) * 105ms + 50ms);
  transition: opacity 280ms ease,
              rotate 320ms cubic-bezier(0.22, 1, 0.36, 1),
              translate 320ms cubic-bezier(0.22, 1, 0.36, 1),
              scale 320ms cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform, opacity, filter;
}

/* Hovering a sheet straightens it, lifts it forward, and softly dims sibling sheets */
.doc-fan-slot.is-dimmed {
  opacity: 0.65;
}

.doc-fan-slot:hover {
  z-index: 30;
  translate: 0 -10px;
  scale: 1.03;
}

.doc-fan-slot.is-spread-mode:hover {
  rotate: calc(var(--rest-rot, 0deg) * -1);
}

/* 3D Pointer-Tracked Tilt Surface (transitions.dev 19-card-tilt) */
.t-tilt {
  touch-action: manipulation;
}

.doc-sheet.tilt-surface {
  transform:
    perspective(1000px)
    rotateX(var(--tilt-rx, 0deg))
    rotateY(var(--tilt-ry, 0deg));
  transform-style: preserve-3d;
  transition: transform 750ms cubic-bezier(0.22, 1, 0.36, 1),
              border-color 220ms ease,
              background-color 220ms ease,
              box-shadow 300ms ease;
  will-change: transform;
}

.doc-sheet.tilt-surface.is-tilting {
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1),
              border-color 220ms ease,
              background-color 220ms ease,
              box-shadow 300ms ease;
}

.t-tilt.is-hover .doc-sheet {
  border-color: rgba(239, 238, 233, 0.65);
  background-color: #1b1a17;
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.65);
}

.t-tilt.is-hover .doc-dogear {
  transform: scale(1.25);
}

/* Cursor-tracked studio glare */
.t-tilt-glare {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  mix-blend-mode: screen;
  background:
    radial-gradient(circle 90px at var(--tilt-gx, 50%) var(--tilt-gy, 50%),
      rgba(239, 238, 233, 0.28), rgba(239, 238, 233, 0.04) 52%, rgba(239, 238, 233, 0) 84%),
    radial-gradient(circle 220px at var(--tilt-gx, 50%) var(--tilt-gy, 50%),
      rgba(239, 238, 233, 0.12), rgba(239, 238, 233, 0) 78%);
  transition: opacity 260ms cubic-bezier(0.22, 1, 0.36, 1);
}

.t-tilt.is-hover .t-tilt-glare {
  opacity: 0.9;
}

/* Document Reader Modal transition (asymmetric: open 250ms, close 150ms) */
.doc-modal-enter-active {
  transition: opacity var(--duration-fast) var(--ease-smooth-out);
}
.doc-modal-leave-active {
  transition: opacity var(--duration-quick) var(--ease-smooth-out);
}
.doc-modal-enter-active .doc-modal-card {
  transition: transform var(--duration-fast) var(--ease-smooth-out),
              opacity var(--duration-fast) ease;
}
.doc-modal-leave-active .doc-modal-card {
  transition: transform var(--duration-quick) var(--ease-smooth-out),
              opacity var(--duration-quick) ease;
}
.doc-modal-enter-from,
.doc-modal-leave-to {
  opacity: 0;
}
.doc-modal-enter-from .doc-modal-card {
  opacity: 0;
  transform: translateY(10px) scale(var(--scale-large));
}
.doc-modal-leave-to .doc-modal-card {
  opacity: 0;
  transform: scale(0.98);
}

/* Modal Prev/Next Document Cross-blur Swap */
.doc-swap-enter-active,
.doc-swap-leave-active {
  transition: opacity 180ms ease, transform 200ms cubic-bezier(0.22, 1, 0.36, 1), filter 180ms ease;
}
.doc-swap-enter-from {
  opacity: 0;
  filter: blur(2px);
  transform: translateX(10px);
}
.doc-swap-leave-to {
  opacity: 0;
  filter: blur(2px);
  transform: translateX(-10px);
}

@media (prefers-reduced-motion: reduce) {
  .folder-paper,
  .folder-flap,
  .folder-stamp,
  .dossier-drawer,
  .doc-fan-slot,
  .doc-sheet.tilt-surface,
  .t-tilt-glare,
  .doc-modal-enter-active,
  .doc-modal-leave-active,
  .doc-swap-enter-active,
  .doc-swap-leave-active {
    animation: none !important;
    transition: none !important;
    transform: none !important;
    rotate: 0deg !important;
    translate: 0 0 !important;
    filter: none !important;
  }
}
</style>
