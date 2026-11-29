<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  FileCode2,
  Folder,
  FolderOpen,
  Globe,
  LayoutGrid,
  Layers,
  Network,
  RotateCcw,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-vue-next'
import { useI18n } from '../../composables/useI18n'
import { useTactile, onSpotlightMove, onTiltMove, onTiltLeave } from '../../composables/useTactile'
import GithubCommitHistory from '../GithubCommitHistory.vue'
import ProjectBlueprintVisual from '../ProjectBlueprintVisual.vue'

const { t, isTh } = useI18n()
const { soundEnabled, playTactileSound: playSound } = useTactile()

const visible = ref(false)
const openFolderId = ref(null)
const viewMode = ref('grid') // Upright 'grid' default for effortless reading, toggleable to 'spread'
const dealVersion = ref(0)
const activeDocIndex = ref(null)
const activeSynGroup = ref('ALL')
const synExpanded = ref(false)

let observer

onMounted(() => {
  const el = document.getElementById('projects')
  if (el) {
    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          visible.value = true
          observer?.disconnect()
        }
      },
      { threshold: 0.03 }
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

const projectFolders = computed(() => [
  {
    id: 'fivem-scripts',
    code: 'DIR 01',
    shortLabel: 'FiveM',
    icon: Terminal,
    title: isTh.value ? 'สคริปต์ FiveM และระบบเกม' : 'FiveM Scripts & Gameplay',
    subtitle: isTh.value
      ? 'เซิร์ฟเวอร์ ESX Legacy, ดาเมจ, โลกแยก, สมาร์ทโฟน และมินิเกม'
      : 'ESX Legacy core, combat, routing worlds, NUI phone & minigames',
    desc: isTh.value
      ? 'สคริปต์ FiveM โครงสร้างโมดูลาร์สำหรับ RERUN COMMU2 และแบบ Standalone เน้น Resmon ต่ำและตรรกะฝั่งเซิร์ฟเวอร์ที่แม่นยำ'
      : 'Modular FiveM scripts for RERUN COMMU2 and standalone use — built for low client resmon and authoritative server logic.',
    projects: [
      {
        docId: 'FVM-01',
        year: '2026',
        title: 'RERUN COMMU2',
        subtitle: isTh.value
          ? 'โครงสร้างเซิร์ฟเวอร์ FiveM ESX Legacy แบบโมดูลาร์ (19 syn_* Resources)'
          : 'Modular FiveM ESX Legacy Server Ecosystem (19 syn_* Resources)',
        status: isTh.value ? 'กำลังพัฒนา' : 'In Development',
        visibility: 'private',
        metric: '19 syn_* modules',
        desc: isTh.value
          ? 'โครงสร้างเซิร์ฟเวอร์ ESX Legacy (Build 3095) แบบแยกหมวดหมู่ ขับเคลื่อนด้วยสคริปต์ตระกูล syn_* กว่า 19 โมดูล ร่วมพัฒนาโดย PZ × XL (Syn DEV)'
          : 'Modular ESX Legacy (Build 3095) server architecture powered by 19 custom syn_* security, combat, world, and UI modules (co-developed by PZ × XL).',
        stack: ['Lua 5.4', 'Svelte 5', 'Vue', 'TypeScript', 'ESX Legacy', 'oxmysql', 'ox_lib'],
        highlights: isTh.value
          ? [
              'แยกหมวดหมู่โมดูลชัดเจน ([RRC_StartUp], [Syntex_System], [Syntax_Combat], [Syntax_Phone])',
              'ระบบความปลอดภัยฝั่งเซิร์ฟเวอร์ครบชุดผ่าน syn_guard, syn_watcher และ syn_damage v3',
              'รองรับหลายโลกผ่าน Routing Buckets (syn_world_core) พร้อมระบบแยกค่าเลือด/เกราะในโซนต่อสู้',
              'เชื่อมต่อระบบเสียง 3D mumble-voip, คิว syn_queue และฐานข้อมูล MySQL 8 / oxmysql',
            ]
          : [
              'Isolated bracket architecture ([RRC_StartUp], [Syntex_System], [Syntax_Combat], [Syntax_Phone])',
              'Full server-authoritative security stack via syn_guard, syn_watcher, and syn_damage v3',
              'Multi-world Routing Bucket orchestration (syn_world_core) with isolated arena health states',
              'Integrated 3D mumble-voip audio, syn_queue Discord pipeline, and MySQL 8 / oxmysql pooling',
            ],
        github: '',
        live: 'https://discord.gg/HPsAY3ZsYj',
        liveLabel: 'Discord',
      },
      {
        docId: 'FVM-02',
        year: '2026',
        title: 'syn_damage v3.0',
        subtitle: isTh.value
          ? 'ระบบคำนวณดาเมจอาวุธแบบ Flat Damage และป้องกัน Exploit ฝั่งเซิร์ฟเวอร์'
          : 'Authoritative Flat Weapon Damage, Headshot Criticals & Security Hardening',
        status: 'v3.0.0',
        visibility: 'private',
        metric: '0.00ms resmon',
        desc: isTh.value
          ? 'เอนจินคำนวณดาเมจคงที่ฝั่งเซิร์ฟเวอร์ แทนที่ตัวคูณเดิมของ GTA V พร้อมระบบเกราะรับก่อนเลือด คริติคอลยิงหัว และตรวจจับ Exploit ที่ Resmon 0.00ms'
          : 'Server-authoritative flat weapon damage engine replacing GTA V multipliers — with armor-first absorption, headshot crits, and anti-exploit logging at 0.00ms resmon.',
        stack: ['Lua 5.4', 'OneSync', 'Anomaly Detection', 'FiveM'],
        highlights: isTh.value
          ? [
              'Authoritative Flat Damage กำหนดเลือดที่ลดต่อฮิตชัดเจน ไม่ขึ้นกับตัวคูณเดิมของเกม',
              'Armor-First Absorption ให้เกราะดูดซับดาเมจก่อนลดเลือด พร้อมระบบสุ่ม Headshot Critical Instant Kill',
              'ป้องกัน Native Damage รั่วไหลเวลายิงรัว (Rapid-Fire Anti-Leak) และตรวจ Sanity Check ฝั่งเซิร์ฟเวอร์',
              'แยกโมดูล World, Logger, Anomaly และ Web Hook ชัดเจน พร้อม Resmon 0.00ms',
            ]
          : [
              'Server-authoritative flat damage per hit removing unpredictable native GTA V multipliers',
              'Armor-first absorption pipeline paired with configurable headshot critical instant-kill odds',
              'Rapid-fire anti-leak protection and multi-layer anti-exploit server sanity checks',
              'Modular server architecture (world, logger, anomaly detector, web reporting) at 0.00ms resmon',
            ],
        github: '',
        live: '',
        liveLabel: '',
      },
      {
        docId: 'FVM-03',
        year: '2026',
        title: 'syn_phone',
        subtitle: isTh.value
          ? 'สมาร์ทโฟนในเกม FiveM เขียนใหม่ด้วย Svelte 5 รองรับ ESX / QBCore / Qbox'
          : 'Enhanced Gaming Smartphone Rewritten in Svelte 5 for FiveM',
        status: 'v1.2.0',
        visibility: 'private',
        metric: 'Svelte 5 NUI',
        desc: isTh.value
          ? 'เขียนสมาร์ทโฟนในเกมใหม่ทั้งหมดด้วย Svelte 5 รองรับ ESX / QBCore / Qbox พร้อมธีม Dark & Matte Platinum, เสียง 3D และภาษาไทยครบชุด'
          : 'Ground-up Svelte 5 smartphone rewrite for ESX, QBCore, and Qbox with dual Dark/Platinum tokens, 3D voice, and full Thai localization.',
        stack: ['Svelte 5', 'Lua 5.4', 'TypeScript', 'CSS', 'xsound', 'mumble-voip'],
        highlights: isTh.value
          ? [
              'เขียน Frontend ใหม่ทั้งหมดด้วย Svelte 5 เพื่อความลื่นไหลและลดการใช้หน่วยความจำใน NUI',
              'ระบบ Design Tokens แบบ Monochromatic Charcoal สลับโหมด Dark / Matte Platinum Light ได้ทันที',
              'รองรับหลายเฟรมเวิร์ก (ESX / QBCore / Qbox) ผ่านตัวเชื่อมต่อ GetCore และระบบ Locale ภาษาไทย',
              'เชื่อมต่อเสียงเรียกเข้าและเพลงผ่าน xsound พร้อมระบบโทรด้วยเสียง 3D mumble-voip',
            ]
          : [
              'Complete NUI frontend rewrite in Svelte 5 for responsive animations and low memory footprint',
              'Monochromatic Charcoal & Matte Platinum dual-theme design token system',
              'Cross-framework bridge (ESX / QBCore / Qbox) with complete Thai & English locales',
              'Integrated camera, apps, widgets, xsound spatial audio, and 3D mumble-voip calling',
            ],
        github: '',
        live: '',
        liveLabel: '',
      },
      {
        docId: 'FVM-04',
        year: '2026',
        title: 'syn_world · healthstate · warzone',
        subtitle: isTh.value
          ? 'ชุดระบบสลับโลก Routing Bucket, แยกสถานะเลือด/เกราะ และโซน Warzone v2'
          : 'Multi-World Routing, Health State Isolation & Instanced Warzone Suite',
        status: 'v2.0.0',
        visibility: 'private',
        metric: '13 Worlds',
        desc: isTh.value
          ? 'ชุดโครงสร้างแยกโลก 13 โลกด้วย Routing Buckets (syn_world_core) คู่กับระบบแยกเลือด/เกราะในโซน Warzone (syn_healthstate) และวาปปลอดภัย Whitelist กับ syn_guard'
          : '13-world Routing Bucket manager (syn_world_core) paired with isolated arena Health/Armor persistence (syn_healthstate), safe warps, and Warzone v2.',
        stack: ['Lua 5.4', 'ox_lib', 'Routing Buckets', 'FiveM NUI'],
        highlights: isTh.value
          ? [
              'syn_world_core: จัดการ 13 โลก (default, farmworld0–5, warzone0–5) พร้อม Fade, Ghost-Freeze ตอนโหลดแมพ และคำสั่ง ACE',
              'syn_healthstate: แยกและคืนค่าเลือด/เกราะของผู้เล่นอย่างปลอดภัยเมื่อเข้า–ออก Warzone หรือมินิเกม',
              'syn_teleport: วาปพร้อมโหลด Collision, Fade จอ, Whitelist กับ syn_guard และสลับโลกอัตโนมัติ',
              'syn_pz_warzone & syn_combatguard: โซนสงครามเต็มรูปแบบร่วมกับตัวจับสแปม Dodge ระยะประชิด',
            ]
          : [
              'syn_world_core: 13 configured worlds (default, farmworld0–5, warzone0–5) with 400ms fades, Ghost spawn freeze, and ACE commands',
              'syn_healthstate: Isolates temporary arena/warzone Health & Armor without corrupting city persistence',
              'syn_teleport: Safe warp utility with fade transitions, collision streaming, syn_guard whitelist, and world switching',
              'syn_pz_warzone & syn_combatguard: Instanced battlezone core (PZ × Syn) plus native melee dodge-spam guard',
            ],
        github: '',
        live: '',
        liveLabel: '',
      },
      {
        docId: 'FVM-05',
        year: '2026',
        title: 'Syn Rhythm Game',
        subtitle: isTh.value
          ? 'มินิเกมดนตรี 4 เลนสไตล์ Guitar Hero / osu! สำหรับ FiveM'
          : 'Guitar Hero-Style 4-Lane Rhythm Minigame for FiveM',
        status: isTh.value ? 'เสร็จสมบูรณ์' : 'Built',
        visibility: 'private',
        metric: '60+ FPS Canvas',
        desc: isTh.value
          ? 'มินิเกมดนตรี 4 เลนบน HTML5 Canvas 60+ FPS แยกจากลูป Lua พร้อมเสียง Multi-track Stem และระบบรีเพลย์ตรวจคะแนนฝั่งเซิร์ฟเวอร์'
          : 'Standalone 60+ FPS HTML5 Canvas 4-lane rhythm minigame with dynamic Web Audio stems and server-side score replay verification.',
        stack: ['JavaScript', 'Lua', 'HTML5 Canvas', 'Web Audio API', 'FiveM NUI'],
        highlights: isTh.value
          ? [
              'ลูปการเล่นรันใน CEF Canvas เต็มรูปแบบที่ 60+ FPS โดยไม่มีภาระสื่อสารกับ Lua ทุกเฟรม',
              'Web Audio API เล่นเสียงแยกแทร็กแบบซิงก์ ตัดเสียงเครื่องดนตรีนำทันทีเมื่อกดพลาด',
              'ตรวจสอบฝั่งเซิร์ฟเวอร์: เช็กเวลาเล่นจริง, รีเพลย์ล็อกคะแนน, เพดานคะแนนสูงสุด และตรวจจังหวะผิดปกติ',
              'ดึงไฟล์เพลง (.ogg) และ Beatmap (.json) ผ่าน HTTP CDN พร้อมชุดทดสอบอัตโนมัติ Node.js',
            ]
          : [
              'Zero per-frame Lua↔NUI bridge — standalone 60+ FPS HTML5 Canvas rendering loop',
              'Synchronized Web Audio API multi-track stems that drop the lead track dynamically on missed notes',
              'Server-side verification: duration checks, event-log score replay, ceiling validation, and timing flags',
              'External HTTP CDN delivery for .ogg stems & .json beatmaps plus automated Node.js test suite',
            ],
        github: '',
        live: '',
        liveLabel: '',
      },
    ],
  },
  {
    id: 'web-apps',
    code: 'DIR 02',
    shortLabel: 'Web',
    icon: Globe,
    title: isTh.value ? 'เว็บแอปพลิเคชันและ Full-Stack' : 'Web & Full-Stack Apps',
    subtitle: isTh.value
      ? 'เว็บแอป Next.js, แดชบอร์ด, พอร์ตโฟลิโอ Vue 3 และส่วนติดต่อ NUI'
      : 'Next.js platforms, auth dashboards, Vue 3 editorial web & NUI',
    desc: isTh.value
      ? 'เว็บแอป Full-Stack 2 ภาษา, แดชบอร์ดแอดมิน, พอร์ตโฟลิโอเชื่อมต่อ GitHub API และเว็บอินเทอร์เฟซ NUI'
      : 'Bilingual full-stack web apps, admin dashboards, live GitHub-synced web tools, and lightweight NUI frontends.',
    projects: [
      {
        docId: 'WEB-01',
        year: '2026',
        title: 'Maison Ember',
        subtitle: isTh.value
          ? 'เว็บแอปพลิเคชันจองโต๊ะร้านอาหารและแดชบอร์ดแอดมิน (2 ภาษา)'
          : 'Full-Stack Restaurant Reservation Platform & Admin Dashboard',
        status: isTh.value ? 'ออนไลน์' : 'Live',
        visibility: 'public',
        metric: 'Next.js · MongoDB',
        desc: isTh.value
          ? 'ระบบจองโต๊ะร้านอาหาร Full-Stack 2 ภาษา (TH/EN) ด้วย Next.js, Better Auth และ MongoDB พร้อมโฟลว์จอง 4 ขั้นตอนและแดชบอร์ดแอดมิน'
          : 'Bilingual (TH/EN) Next.js restaurant reservation platform powered by Better Auth, MongoDB, a 4-step booking flow, and admin analytics.',
        stack: ['Next.js', 'TypeScript', 'React', 'MongoDB', 'Mongoose', 'Better Auth', 'Tailwind CSS'],
        highlights: isTh.value
          ? [
              'ระบบยืนยันตัวตนด้วย Better Auth + MongoDB เก็บ Session ผ่าน HttpOnly cookie พร้อมตรวจสิทธิ์ฝั่งเซิร์ฟเวอร์',
              'โฟลว์จองโต๊ะ 4 ขั้นตอนที่จำข้อมูลการเลือกข้ามขั้นตอนเข้าสู่ระบบ และรองรับหลายภาษา (/th, /en)',
              'แดชบอร์ดแอดมินสำหรับจัดการโต๊ะ การจอง ลูกค้า และวิเคราะห์สถิติร้าน',
              'จำกัดอัตราการเรียกใช้งาน (Rate Limit), ตรวจสอบข้อมูลด้วย Zod พร้อมเทสต์ Vitest และ Playwright E2E',
            ]
          : [
              'Better Auth + MongoDB HttpOnly session cookies with server-validated role guards & rate limiting',
              'Four-step reservation flow preserving booking state across auth with full TH/EN next-intl routing',
              'Admin analytics dashboard with reservation, table, customer, and metrics APIs',
              'Zod payload validation backed by Vitest unit tests and Playwright end-to-end tests',
            ],
        github: 'https://github.com/XILLIN/reservation-restaurant',
        live: 'https://reservation-restaurant-three.vercel.app',
        liveLabel: isTh.value ? 'ดูเว็บไซต์' : 'Live Demo',
      },
      {
        docId: 'WEB-02',
        year: '2026',
        title: 'SynOrigin Portfolio (MyPort)',
        subtitle: isTh.value
          ? 'เว็บพอร์ตโฟลิโอสไตล์ Editorial พร้อม 3D Orbit, แฟ้มผลงาน และ GitHub Sync'
          : 'Black-Cream Editorial Portfolio with 3D Orbit, Interactive Folders & GitHub Feed',
        status: isTh.value ? 'ออนไลน์' : 'Live',
        visibility: 'public',
        metric: 'Vue 3 · Tailwind v4',
        desc: isTh.value
          ? 'พอร์ตโฟลิโอ Vue 3 โทนดำ–ครีม พร้อม Hero วงแหวน 3D, แฟ้มผลงานอินเทอร์แอกทีฟ, แผนผัง SVG ซูมได้ และซิงก์ GitHub Commits สด'
          : 'Black-cream Vue 3 editorial portfolio featuring a 3D orbit hero, interactive project folders, zoomable SVG blueprints, and live GitHub commit sync.',
        stack: ['Vue 3', 'Vite', 'Tailwind CSS v4', 'GitHub REST API', 'Web Audio API'],
        highlights: isTh.value
          ? [
              'Hero วงแหวนตัวอักษร 3D รอบภาพ Portrait Cutout พร้อมเงาตัวละคร FiveM และ Mouse Parallax',
              'ระบบแฟ้มผลงาน 3D พร้อมโหมดกางเอกสาร, 3D Tilt Glare และแผนผัง SVG ซูมดูได้เต็มจอ',
              'โมดูลประวัติ GitHub Commits ดึงข้อมูลสดจากทุก Repo พร้อมแคช 15 นาทีและ Snapshot สำรอง',
              'รองรับ 2 ภาษา (EN / TH) เต็มรูปแบบและ Deploy อัตโนมัติขึ้น GitHub Pages',
            ]
          : [
              '3D cylindrical orbiting typography wrapping portrait cutout with ghostly FiveM backdrops & mouse parallax',
              'Interactive 3D portfolio folders with fan-out sheets, cursor glare tilt, and fullscreen zoomable SVG blueprints',
              'Live GitHub commit history explorer across repositories with 15-min cache & snapshot fallback',
              'Full bilingual EN / TH i18n with GitHub Pages production deployment workflow',
            ],
        github: 'https://github.com/XILLIN/MyPort',
        live: 'https://xillin.github.io/MyPort/',
        liveLabel: isTh.value ? 'ดูเว็บไซต์' : 'Live Site',
      },
      {
        docId: 'WEB-03',
        year: '2026',
        title: 'NUI Web Interface Suite',
        subtitle: isTh.value
          ? 'ชุดเว็บอินเทอร์เฟซ CEF/NUI (CarHUD, Queue UI, Loading Screen & Progress Bar)'
          : 'CEF/NUI Web Frontends (syn_carhud, syn_queue UI, syn_loading & syn_progbar)',
        status: isTh.value ? 'ใช้งานจริง' : 'Production',
        visibility: 'private',
        metric: 'Zero-Lag NUI',
        desc: isTh.value
          ? 'ชุดเว็บอินเทอร์เฟซ CEF/NUI น้ำหนักเบาสำหรับ FiveM ทั้งหน้าปัดความเร็วรถ, หน้าจอคิว Vue, วิดีโอ Loading และ Progress Bar'
          : 'Low-overhead CEF/NUI frontends for FiveM — speedometer HUD, Vue queue UI, MP4 video loading screen, and progress bar.',
        stack: ['Vue', 'Svelte 5', 'Tailwind CSS', 'HTML5', 'CSS3', 'JavaScript'],
        highlights: isTh.value
          ? [
              'syn_carhud: หน้าปัดความเร็วรถ ระดับน้ำมัน ไฟเลี้ยว และเข็มขัดนิรภัยแบบเรียลไทม์',
              'syn_queue UI: หน้าแสดงสถานะคิว 11 ขั้นตอนและคะแนน Priority ด้วย Vue + Tailwind CSS',
              'syn_loading: หน้าจอโหลดเซิร์ฟเวอร์เล่นวิดีโอ MP4 พร้อมเสียงบรรยากาศและ Manual Shutdown',
              'ออกแบบแยก Event สื่อสาร Lua↔NUI เฉพาะเมื่อค่าเปลี่ยนแปลงเพื่อลดโหลดเฟรมเรต',
            ]
          : [
              'syn_carhud: Real-time vehicle speedometer, fuel gauge, turn indicators, and seatbelt HUD',
              'syn_queue UI: Live 11-stage queue position & priority display built with Vue + Tailwind CSS',
              'syn_loading: Custom MP4 video & ambient audio loading screen with controlled shutdown',
              'Event-driven Lua↔NUI messaging that updates DOM only on state changes',
            ],
        github: '',
        live: '',
        liveLabel: '',
      },
    ],
  },
  {
    id: 'network-security',
    code: 'DIR 03',
    shortLabel: 'Net & Sec',
    icon: Network,
    title: isTh.value ? 'ระบบเครือข่าย ความปลอดภัย และคิว' : 'Network, Security & Queue',
    subtitle: isTh.value
      ? 'SAC Anti-Cheat (Rust/Axum), syn_guard, คิว 11 ขั้นตอน และ Linux Ops'
      : 'SAC Anti-Cheat (Rust/Axum), syn_guard, 11-stage queue & Linux ops',
    desc: isTh.value
      ? 'ระบบความปลอดภัย Anti-Cheat 5 ขั้นตอนด้วย Rust/Axum, คิวเชื่อมต่อ 11 ขั้นตอน, เครือข่าย Linux และระบบเสียง VoIP'
      : '5-stage Rust/Axum anti-cheat architecture, 11-stage connection queues, Linux server ops, and 3D VoIP pipelines.',
    projects: [
      {
        docId: 'NET-01',
        year: '2026',
        title: 'SAC — SYN Anti-Cheat System',
        subtitle: isTh.value
          ? 'ระบบ Anti-Cheat เต็มรูปแบบ 5 ขั้นตอน: Rust Ring-3 SAC-Core, WSS Crypto และ Axum Risk Authority'
          : 'Full 5-Stage Anti-Cheat Platform: Rust Ring-3 SAC-Core, WSS Crypto & Axum Risk Authority',
        status: isTh.value ? 'แผนผัง SVG' : 'SVG · REV 2.4',
        visibility: 'private',
        metric: 'Zero-Handle · Rust',
        desc: isTh.value
          ? 'ระบบ Anti-Cheat 5 ขั้นตอนที่ออกแบบเองทั้งระบบ: SYN Launcher (Tauri v2), Rust Ring-3 Zero-Handle (7 Detectors), WSS HMAC-SHA256 และ Axum Risk Engine'
          : 'End-to-end 5-stage anti-cheat platform: Tauri v2 launcher, zero-handle Rust Ring-3 monitor (7 detectors), HMAC-SHA256 WSS tunnel, and Axum risk authority.',
        stack: ['Rust', 'Axum', 'Tauri v2', 'WSS HMAC-SHA256', 'FNV-1a RAM Rules', 'DPAPI'],
        highlights: isTh.value
          ? [
              'SAC-Core (Ring-3): ตรวจจับด้วย Toolhelp32 แบบ Zero-Game-Handle (zero VM_READ / zero inject, ปลอดภัยกับ CFX Adhesive) พร้อม 7 ตัวตรวจจับ',
              'Shared-Protocol WSS: Challenge Handshake กัน Replay, Heartbeat ลงนาม HMAC-SHA256, อัปเดตกฎ FNV-1a ใน RAM ล้วน และผูก Discord OAuth2 ↔ HWID',
              'SAC-Backend (Axum): ตรวจ Binary SHA-256 & SemVer, คำนวณคะแนนความเสี่ยง (T2>=80 บล็อก/เตะ, T3>=160 แบนคู่ HWID+Discord) พร้อม bans.jsonl & audit store',
              'txAdmin Panel (/admin): ระบบสิทธิ์ RBAC (Owner · Admin · Viewer), HttpOnly cookie + CSRF guard และควบคุม Session/Rule แบบเรียลไทม์',
            ]
          : [
              'Ring-3 SAC-Core: Pure Toolhelp32 zero-game-handle monitor (zero VM_READ / zero inject, CFX Adhesive safe) with 7 active detectors & SHA-256 WinCatalog cache',
              'Shared-Protocol WSS Tunnel: Anti-replay challenge handshake, monotonic HMAC-SHA256 heartbeats, RAM-only FNV-1a stem rules, and Discord OAuth2 ↔ HWID binding',
              'Axum SAC-Backend Authority: Binary SHA-256 & SemVer gate, PID-deduped risk tiers (T2>=80 Block/Kick, T3>=160 Auto Dual Ban), and rotating audit stores',
              'Admin Panel (/admin): RBAC (Owner · Admin · Viewer), HttpOnly cookie + CSRF protection, and live session & rule orchestration',
            ],
        github: '',
        live: '',
        liveLabel: '',
      },
      {
        docId: 'NET-02',
        year: '2026',
        title: 'syn_guard & syn_watcher',
        subtitle: isTh.value
          ? 'ตัวเชื่อมต่อ FXServer ฝั่งเกม: /v1/verify, Anti-Stop Web Worker (0.01ms) และ OneSync Core'
          : 'FXServer Enforcement Pair: /v1/verify Bridge, 0.01ms NUI Worker Watchdog & OneSync Core',
        status: isTh.value ? 'แผนผัง SVG' : 'SVG · Active',
        visibility: 'private',
        metric: '0.00–0.01ms resmon',
        desc: isTh.value
          ? 'ตัวเชื่อมต่อฝั่ง FXServer ของระบบ SAC ตรวจสิทธิ์เข้าเซิร์ฟผ่าน /v1/verify ด้วย constant-time X-SAC-Token คู่กับ NUI Web Worker Anti-Stop (0.01ms)'
          : 'Stage 05 FXServer enforcement pair bridging SAC-Backend (/v1/verify via constant-time X-SAC-Token) with a 0.01ms NUI Web Worker anti-stop watchdog.',
        stack: ['Lua 5.4', 'OneSync', 'Web Worker', 'X-SAC-Token', 'FiveM NUI'],
        highlights: isTh.value
          ? [
              'Join & Batch Bridge: ด่าน Deferral POST /v1/verify และ POST /v1/status/batch ยืนยันตัวตนด้วย constant-time X-SAC-Token',
              'Enforce & Violation IO: รับคำสั่งลงโทษผ่าน Webhook POST /sac/enforce และส่งรายงาน POST /v1/report ซิงก์กับ ESX char_name',
              'syn_watcher (Client): NUI Web Worker Heartbeat 0.01ms ป้องกันการหยุดสคริปต์ พร้อมตรวจสถานะ GTA Native',
              'syn_guard Server Core: ตรวจจับ OneSync Entity, Explosion, Combat, Movement พร้อม Whitelist กับ syn_teleport (Quarantine → Kick → Ban)',
            ]
          : [
              'Join & Batch Bridge: Deferral POST /v1/verify & POST /v1/status/batch authenticated with constant-time X-SAC-Token',
              'Enforce & Violation IO: Webhook POST /sac/enforce execution and POST /v1/report telemetry synced with ESX char_name',
              'syn_watcher (Client): 0.01ms NUI Web Worker heartbeat, anti-stop resource watchdog, and GTA native state auditor',
              'syn_guard Server Core: OneSync entity, explosion, combat & movement protection with syn_teleport whitelist (Quarantine → Kick → Ban)',
            ],
        github: '',
        live: '',
        liveLabel: '',
      },
      {
        docId: 'NET-03',
        year: '2026',
        title: 'Syntax Queue (syn_queue)',
        subtitle: isTh.value
          ? 'ระบบจัดการคิวและการเชื่อมต่อ 11 ขั้นตอนสำหรับเซิร์ฟเวอร์ FiveM'
          : 'Event-Driven 11-Stage Queue & Connection Management System',
        status: isTh.value ? 'กำลังพัฒนา' : 'In Development',
        visibility: 'private',
        metric: '11-Stage Pipeline',
        desc: isTh.value
          ? 'ระบบคิวเชื่อมต่อแบบ Event-driven 11 ขั้นตอน พร้อมคะแนน Priority, แคชยศ Discord ทนระบบล่ม และปล่อยผู้เล่นแบบปรับตามโหลด FXServer'
          : 'Event-driven 11-stage FiveM queue with priority scoring, outage-tolerant Discord role caching, and adaptive FXServer load protection.',
        stack: ['Lua 5.4', 'FiveM', 'oxmysql', 'Discord API Cache', 'Telemetry'],
        highlights: isTh.value
          ? [
              'วงจรการเชื่อมต่อ 11 ขั้นตอนตั้งแต่ WAITING จนถึง CHARACTER_LOAD และ READY',
              'ระบบคะแนน Priority แบบถาวรและชั่วคราว พร้อมแคชยศ Discord ที่รองรับช่วงระบบล่ม',
              'กู้คืนการเชื่อมต่อเมื่อหลุด ควบคุมการดาวน์โหลด Resource และตอบสนองต่อ FXServer hitch',
              'Export ข้อมูล Telemetry สำหรับแดชบอร์ด และหน้าโหลดคิว Vue + Tailwind CSS',
            ]
          : [
              '11-stage session lifecycle from WAITING through PRIORITY_SCORING to READY',
              'Dynamic priority scoring (permanent & expiring points) with outage-tolerant Discord role cache',
              'Reconnect recovery, download concurrency throttling, and FXServer hitch/pressure response',
              'Cached oxmysql storage, dashboard telemetry exports, and Vue/Tailwind loading UI',
            ],
        github: '',
        live: '',
        liveLabel: '',
      },
      {
        docId: 'NET-04',
        year: '2026',
        title: isTh.value ? 'โครงสร้างเซิร์ฟเวอร์ Linux, VoIP และ CDN' : 'Linux Ops, 3D VoIP & CDN Delivery',
        subtitle: isTh.value
          ? 'การตั้งค่าเครือข่ายเซิร์ฟเวอร์, mumble-voip, rp-radio และระบบส่งไฟล์ผ่าน HTTP CDN'
          : 'Server Networking, mumble-voip Voice Architecture & External HTTP CDN Pipelines',
        status: isTh.value ? 'ปฏิบัติงานจริง' : 'Operational',
        visibility: 'public',
        metric: 'Linux · mumble-voip',
        desc: isTh.value
          ? 'ดูแลเซิร์ฟเวอร์ Linux สำหรับ FXServer, ระบบเสียง 3D mumble-voip + rp-radio, ส่งไฟล์สื่อผ่าน HTTP CDN และปรับจูน MySQL 8'
          : 'Linux server hosting, 3D mumble-voip & rp-radio integration, external HTTP CDN asset offloading, and pooled MySQL 8 operations.',
        stack: ['Linux', 'Networking', 'mumble-voip', 'HTTP CDN', 'MySQL 8', 'Firewall'],
        highlights: isTh.value
          ? [
              'ตั้งค่าพอร์ต ไฟร์วอลล์ และดูแลสภาพแวดล้อม Linux hosting สำหรับ FXServer และฐานข้อมูล',
              'เชื่อมต่อระบบเสียง 3D mumble-voip และคลื่นวิทยุ rp-radio ซิงก์กับสคริปต์โทรศัพท์และโซนโลก',
              'แยกไฟล์สื่อขนาดใหญ่ (.ogg / .json) ส่งผ่าน HTTP CDN ลดภาระแบนด์วิดท์ของเซิร์ฟเวอร์หลัก',
              'ปรับจูนการเชื่อมต่อ oxmysql pooling และตรวจสอบ Log ความผิดปกติของระบบเครือข่าย',
            ]
          : [
              'Linux server configuration, firewall/port routing, and service management for FXServer',
              '3D spatial mumble-voip and rp-radio integration bridged with phone and instanced worlds',
              'External HTTP CDN delivery offloading .ogg audio stems and JSON beatmaps from game hosts',
              'Connection pooling with MySQL 8 / oxmysql and network/API anomaly monitoring',
            ],
        github: 'https://github.com/XILLIN/mumble-voip-fivem',
        live: '',
        liveLabel: '',
      },
    ],
  },
  {
    id: 'desktop-tools',
    code: 'DIR 04',
    shortLabel: 'Desktop',
    icon: Cpu,
    title: isTh.value ? 'โปรแกรมเดสก์ท็อปและเครื่องมือ' : 'Desktop & Automation Tools',
    subtitle: isTh.value
      ? 'SYN Launcher (Tauri v2/Rust), แอป Python MIDI และชุดทดสอบอัตโนมัติ'
      : 'SYN Launcher (Tauri v2/Rust), Windows Python MIDI app & QA tooling',
    desc: isTh.value
      ? 'แอปเดสก์ท็อปและเครื่องมืออัตโนมัติ — ตั้งแต่ SYN Launcher (Tauri v2/Rust), โปรแกรมเล่น MIDI ไปจนถึงชุดทดสอบ E2E'
      : 'Desktop apps and engineering tools — from the Tauri v2/Rust SYN Launcher to Windows MIDI automation and E2E test suites.',
    projects: [
      {
        docId: 'APP-01',
        year: '2026',
        title: 'SYN Launcher (SAC Client)',
        subtitle: isTh.value
          ? 'Desktop Launcher สำหรับ FiveM สร้างด้วย Tauri v2, Svelte 5 และ Windows DPAPI'
          : 'Hardened FiveM Desktop Launcher Built with Tauri v2, Svelte 5 & Windows DPAPI',
        status: isTh.value ? 'แผนผัง SVG' : 'SVG · REV 2.4',
        visibility: 'private',
        metric: '0-RAM Tray · Tauri v2',
        desc: isTh.value
          ? 'Desktop Launcher ของระบบ SAC สร้างด้วย Tauri v2 + Svelte 5 เก็บ Token ด้วย Windows DPAPI, ตรวจลายเซ็น FiveM.exe และคืน RAM 0 ตอนเล่นเกม'
          : 'Hardened Tauri v2 + Svelte 5 desktop launcher for SAC with Windows DPAPI vaulting, WinVerifyTrust pinning, and Destroy-to-Tray 0-RAM mode.',
        stack: ['Tauri v2', 'Rust', 'Svelte 5', 'Windows DPAPI', 'WinVerifyTrust', 'IPC'],
        highlights: isTh.value
          ? [
              'WebView2 & IPC Shell: หน้าต่าง Svelte 5 ล็อก CSP พร้อม 24 คำสั่ง IPC ที่ตรวจสิทธิ์ใน Rust (ห้าม WebView ยิงเน็ตออกเอง)',
              'DPAPI Identity Vault: เข้ารหัส Token ด้วย CryptProtectData ผูก Entropy เฉพาะแอปและไม่ทิ้งค่าเปิดเผยบนดิสก์',
              'FiveM-Bridge Preflight: ตรวจลายเซ็น FiveM.exe ด้วย WinVerifyTrust, ซิงก์ CitizenFX.ini Pure/Pool และตรวจ Manifest ผ่าน HTTPS',
              'Protocol Launch Gate: บล็อกปุ่ม PLAY จนกว่าจะได้ SAC Ack แล้วเปิดเกมผ่าน fivem://connect พร้อม Destroy-to-Tray 0-RAM mode',
            ]
          : [
              'WebView2 & IPC Shell: CSP-locked Svelte 5 frontend communicating via 24 Rust-validated IPC commands with zero direct WebView network I/O',
              'DPAPI Identity Vault: CryptProtectData token sealing with app-scoped entropy binding and full redaction across IPC & disk',
              'FiveM-Bridge Preflight: WinVerifyTrust FiveM.exe signature pinning, CitizenFX.ini Pure/Pool sync, and HTTPS server manifest swap',
              'Protocol Launch Gate: Blocks PLAY until SAC Ack, hands off via fivem://connect, and enters Destroy-to-Tray 0-RAM mode',
            ],
        github: '',
        live: '',
        liveLabel: '',
      },
      {
        docId: 'APP-02',
        year: '2026',
        title: 'Heartopia BotMidi',
        subtitle: isTh.value
          ? 'โปรแกรมเดสก์ท็อปเล่นไฟล์ MIDI อัตโนมัติผ่านคีย์บอร์ด (Windows)'
          : 'Windows Desktop MIDI-to-Keyboard Auto-Player GUI',
        status: isTh.value ? 'พร้อมใช้งาน' : 'Released',
        visibility: 'private',
        metric: 'Python · 22+ Keys',
        desc: isTh.value
          ? 'โปรแกรมเดสก์ท็อป Python อ่านไฟล์ .mid และเล่นเปียโนในเกมผ่านคีย์บอร์ดแบบเรียลไทม์ ปรับคีย์/ความเร็วสด พร้อมคีย์ลัดหยุดฉุกเฉิน'
          : 'Windows Python GUI that parses .mid files and automates real-time 22-key piano playback with live transpose, tempo, and failsafe hotkeys.',
        stack: ['Python', 'CustomTkinter', 'mido', 'pydirectinput'],
        highlights: isTh.value
          ? [
              'อ่านและแสดงข้อมูล MIDI อัตโนมัติ: ช่วงคีย์, ค่า BPM จริง, Time Signature และจำนวนโน้ตทั้งหมด',
              'ปรับ Transpose (Shift) และความเร็ว Tempo ได้ทันทีจากหน้าจอ GUI',
              'ควบคุมผ่านคีย์ลัดทั่วระบบ (HOME เพื่อเริ่มเล่น, DELETE เพื่อหยุดทันที)',
              'ระบบ Failsafe ปล่อยปุ่มคีย์บอร์ดทั้งหมดอัตโนมัติเมื่อหยุดการทำงาน',
            ]
          : [
              'Automatic MIDI metadata inspector: note key range, BPM tempo, time signature, and total note count',
              'Real-time pitch transpose (shift) and playback tempo adjustments directly from the GUI',
              'Global playback hotkeys (HOME to start, DELETE for immediate stop)',
              'Failsafe key-release routine ensuring no stuck keys on stop or abort',
            ],
        github: '',
        live: 'https://youtu.be/pxXGbV-Qmos',
        liveLabel: isTh.value ? 'ดูวิดีโอตัวอย่าง' : 'Video Preview',
      },
      {
        docId: 'APP-03',
        year: '2026',
        title: isTh.value ? 'ชุดทดสอบและเครื่องมืออัตโนมัติ' : 'Verification & Automation Tooling',
        subtitle: isTh.value
          ? 'ชุดทดสอบอัตโนมัติ Node.js, Vitest / Playwright E2E และสคริปต์ Deploy'
          : 'Node.js Score Replay Tests, Vitest / Playwright E2E & Subtree Deploy Pipelines',
        status: isTh.value ? 'ใช้งานจริง' : 'Active',
        visibility: 'private',
        metric: 'Automated QA',
        desc: isTh.value
          ? 'ชุดทดสอบอัตโนมัติ Node.js ตรวจจับการโกงคะแนน, เทสต์ Vitest / Playwright E2E และสคริปต์ Deploy ขึ้น GitHub Pages'
          : 'Automated Node.js anti-cheat replay tests, Vitest & Playwright E2E suites, Zod validation, and one-command GitHub Pages deploys.',
        stack: ['Node.js', 'Vitest', 'Playwright', 'Zod', 'Git Subtree', 'Vite'],
        highlights: isTh.value
          ? [
              'ชุดทดสอบ Node.js จำลอง Event-log ตรวจจับการโกงคะแนนและจังหวะผิดปกติใน Syn Rhythm Game',
              'Unit Test ด้วย Vitest และ End-to-End Test ด้วย Playwright สำหรับระบบจองโต๊ะ Maison Ember',
              'ตรวจสอบความถูกต้องของข้อมูลฝั่งเซิร์ฟเวอร์ด้วย Zod Schema ก่อนเข้าฐานข้อมูล',
              'สคริปต์ Build & Deploy ขึ้น GitHub Pages (`git subtree push`) แบบคำสั่งเดียว',
            ]
          : [
              'Automated Node.js test harness verifying event-log score replay & ceiling rules for Syn Rhythm',
              'Vitest unit tests & Playwright browser E2E flows covering booking and auth in Maison Ember',
              'Strict Zod payload schema validation protecting backend API endpoints',
              'One-command Vite build and GitHub Pages subtree deployment automation',
            ],
        github: 'https://github.com/XILLIN',
        live: '',
        liveLabel: '',
      },
    ],
  },
])

const totalProjectCount = computed(() =>
  projectFolders.value.reduce((acc, f) => acc + f.projects.length, 0)
)

const activeFolder = computed(() => {
  if (!openFolderId.value) return null
  return projectFolders.value.find((f) => f.id === openFolderId.value) || null
})

const selectedDoc = computed(() => {
  if (activeDocIndex.value === null || !activeFolder.value) return null
  const proj = activeFolder.value.projects[activeDocIndex.value]
  if (!proj) return null
  return {
    ...proj,
    folderTitle: activeFolder.value.title,
    folderCode: activeFolder.value.code,
    index: activeDocIndex.value,
    total: activeFolder.value.projects.length,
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
  const total = activeFolder.value.projects.length
  activeDocIndex.value = (activeDocIndex.value + delta + total) % total
  playSound('paper')
}

function getFanStyle(idx, total) {
  const center = (total - 1) / 2
  const offset = idx - center
  const deskAngles = [-1.6, 0.9, -1.1, 1.5, -0.9]
  const deskY = [6, -3, 4, -4, 3]
  const restRot = viewMode.value === 'spread' ? (deskAngles[idx % deskAngles.length] ?? 0) : 0
  const restY = viewMode.value === 'spread' ? (deskY[idx % deskY.length] ?? 0) : 0

  return {
    '--doc-index': idx,
    '--fan-x': `${Math.round(-offset * 68)}px`,
    '--fan-rot': `${(offset * -5).toFixed(1)}deg`,
    '--rest-rot': `${restRot}deg`,
    '--rest-y': `${restY}px`,
  }
}

const synScripts = computed(() => [
  { name: 'syn_queue', group: '[RRC_StartUp]', role: isTh.value ? 'ระบบคิว 11 ขั้นตอน, Priority Points และ Discord Role Cache' : '11-stage queue, priority scoring & Discord role cache' },
  { name: 'syn_guard', group: '[Syntex_System]', role: isTh.value ? 'Anti-Cheat ฝั่งเซิร์ฟเวอร์, Ban Store และ SAC Gatekeeper' : 'Server-authoritative anti-cheat, ban store & SAC gatekeeper' },
  { name: 'syn_watcher', group: '[Syntex_System]', role: isTh.value ? 'Client Auditor และ Web Worker Anti-Stop Heartbeat (0.00–0.01ms)' : 'Companion client auditor & Web Worker anti-stop heartbeat (0.00–0.01ms)' },
  { name: 'syn_world_core', group: '[Syntex_System]', role: isTh.value ? 'ระบบสลับ 13 โลกด้วย Routing Buckets พร้อม Ghost Spawn Freeze' : '13-world Routing Bucket switcher with Ghost spawn freeze & ACE commands' },
  { name: 'syn_damage', group: '[Syntax_Combat]', role: isTh.value ? 'ระบบ Flat Damage v3 ฝั่งเซิร์ฟเวอร์, เกราะก่อนเลือด และ Headshot Crits' : 'v3.0 authoritative flat weapon damage, armor-first & headshot crits' },
  { name: 'syn_healthstate', group: '[Syntax_Combat]', role: isTh.value ? 'แยกสถานะเลือดและเกราะในโหมด Warzone / Arena ไม่กระทบเมืองหลัก' : 'Standalone Health/Armor isolation manager for warzones & arenas' },
  { name: 'syn_pz_warzone', group: '[Syntax_Combat]', role: isTh.value ? 'ระบบโซนสงคราม Warzone v2.0 (ร่วมพัฒนากับ PZ)' : 'Instanced battlezone system v2.0 (PZ × Syn)' },
  { name: 'syn_teleport', group: '[Syntax_Combat]', role: isTh.value ? 'ระบบวาปปลอดภัยพร้อม Fade, โหลด Collision และ Whitelist กับ syn_guard' : 'Safe teleport utility with fade, collision load & syn_guard whitelist' },
  { name: 'syn_combatguard', group: '[Syntax_Combat]', role: isTh.value ? 'ตรวจจับสแปมกด Dodge ระยะประชิดและล็อกการโจมตีชั่วคราว' : 'Native melee dodge-spam detector (INPUT_MELEE_BLOCK) & attack lock' },
  { name: 'syn_hole', group: '[Syntax_Combat]', role: isTh.value ? 'ระบบอุ้ม/แบกผู้เล่น (F9) พร้อมแอนิเมชัน .ycd แบบกำหนดเอง' : 'Interactive player carry/hold action system (F9, custom .ycd animations)' },
  { name: 'syn_progbar', group: '[Syntax_Combat]', role: isTh.value ? 'แถบสถานะ Progress Bar แบบ NUI น้ำหนักเบา' : 'Lightweight custom NUI progress bar component' },
  { name: 'syn_phone', group: '[Syntax_Phone]', role: isTh.value ? 'สมาร์ทโฟนเขียนใหม่ด้วย Svelte 5 รองรับ Dark/Platinum และภาษาไทย' : 'Svelte 5 smartphone rewrite with Dark/Platinum tokens & Thai locales' },
  { name: 'syn_carhud', group: '[Syntex_System]', role: isTh.value ? 'หน้าปัดความเร็วรถ น้ำมัน ไฟเลี้ยว และเข็มขัดนิรภัย' : 'Vehicle speedometer, fuel, indicator & seatbelt NUI HUD' },
  { name: 'syn_fpsboost', group: '[Syntex_System]', role: isTh.value ? 'คำสั่งปรับแต่งการเรนเดอร์เพิ่ม FPS ฝั่งไคลเอนต์' : 'Client-side render optimization & FPS boost command' },
  { name: 'syn_loading', group: '[Syntex_System]', role: isTh.value ? 'หน้าจอโหลดเซิร์ฟเวอร์แบบวิดีโอ MP4 และเสียงบรรยากาศ' : 'Custom MP4 video & audio loading screen with manual shutdown' },
  { name: 'syn_minimap', group: '[Syntex_System]', role: isTh.value ? 'มาสก์แผนที่ย่อและ Frontend Overlay แบบกำหนดเอง' : 'Custom minimap mask & frontend overlay' },
  { name: 'syn_hideradar', group: '[Syntex_System]', role: isTh.value ? 'ควบคุมการซ่อนเรดาร์, HUD Reticle และไฟล์ minimap.gfx' : 'Off-radar controller with custom HUD reticle & minimap.gfx stream' },
  { name: 'syn_marker', group: '[Syntex_System]', role: isTh.value ? 'ยูทิลิตี้วาดและจัดการจุด Marker ในโลกเกม' : 'Lightweight world marker rendering utility' },
  { name: 'syn_wcc', group: '[Syntex_System]', role: isTh.value ? 'Syntax WeatherControlCenter ควบคุมสภาพอากาศซิงก์ทั้งเซิร์ฟเวอร์' : 'Syntax WeatherControlCenter server-synced weather controller' },
])

const synGroups = computed(() => {
  const counts = synScripts.value.reduce((acc, s) => {
    acc[s.group] = (acc[s.group] || 0) + 1
    return acc
  }, {})
  return [
    { key: 'ALL', label: isTh.value ? 'ทั้งหมด' : 'All', count: synScripts.value.length },
    ...Object.entries(counts).map(([key, count]) => ({ key, label: key, count })),
  ]
})

const filteredSynScripts = computed(() => {
  if (activeSynGroup.value === 'ALL') return synScripts.value
  return synScripts.value.filter((s) => s.group === activeSynGroup.value)
})

const visibleSynScripts = computed(() => {
  if (synExpanded.value || activeSynGroup.value !== 'ALL') return filteredSynScripts.value
  return filteredSynScripts.value.slice(0, 8)
})

function jumpTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <section id="projects" class="py-20 sm:py-28 lg:py-32 font-hn text-cream">
    <div class="editorial-shell">
      <div :class="['editorial-rule h-0.5 w-full bg-cream/90 mb-12 lg:mb-16', visible && 'is-visible']" />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12">
        <!-- Left Index Rail -->
        <div class="lg:col-span-3 2xl:col-span-2">
          <div class="sticky top-24 space-y-5">
            <div class="space-y-2">
              <span class="block font-mono text-xs text-cream-muted tracking-wider">03</span>
              <p class="text-sm font-medium text-cream">
                {{ t.nav.work }}
              </p>
            </div>

            <div class="hidden lg:flex flex-col gap-2 pt-4 border-t border-cream/15 text-xs">
              <button type="button" @click="jumpTo('project-folders')" class="text-left cursor-pointer py-1 text-cream-soft hover:text-cream transition-colors">
                {{ isTh ? 'แฟ้มผลงาน 4 หมวด' : '4 Category Folders' }} ({{ totalProjectCount }})
              </button>
              <button type="button" @click="jumpTo('syn-index')" class="text-left cursor-pointer py-1 text-cream-soft hover:text-cream transition-colors">
                syn_* Modules ({{ synScripts.length }})
              </button>
              <button type="button" @click="jumpTo('github-commits')" class="text-left cursor-pointer py-1 text-cream-soft hover:text-cream transition-colors">
                {{ isTh ? 'ประวัติ GitHub Commits' : 'GitHub Commit Log' }}
              </button>
            </div>

            <div class="hidden lg:flex flex-col gap-1.5 pt-4 border-t border-cream/12">
              <button
                v-for="f in projectFolders"
                :key="`proj-rail-${f.id}`"
                type="button"
                @click="toggleFolder(f.id); jumpTo('project-folders')"
                class="text-left cursor-pointer py-1 text-xs transition-colors flex items-center justify-between gap-2"
                :class="openFolderId === f.id ? 'text-cream font-medium' : 'text-cream-muted hover:text-cream'"
              >
                <span>{{ f.shortLabel }}</span>
                <span class="font-mono text-[11px]">{{ openFolderId === f.id ? 'OPEN' : f.projects.length }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Right Content Area -->
        <div class="lg:col-span-9 2xl:col-span-10 space-y-20">
          <!-- Headline & Clear Controls -->
          <div :class="['editorial-reveal space-y-5', visible && 'is-visible']">
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.16] tracking-[-0.02em] text-cream max-w-4xl">
              {{ t.projects.headline }}
            </h2>

            <div class="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p class="text-sm text-cream-muted">
                {{
                  openFolderId
                    ? (isTh ? 'คลิกที่โปรเจกต์เพื่อเปิดดูพิมพ์เขียว แผนผังสถาปัตยกรรม และรายละเอียดเต็ม' : 'Click any project card to open its interactive architecture blueprint & full notes.')
                    : (isTh ? 'แบ่งหมวดหมู่ชัดเจน 4 แฟ้ม — คลิกเลือกแฟ้มที่สนใจเพื่อกระจายผลงานออกมา' : '4 clearly separated categories — select a folder to fan out its projects.')
                }}
              </p>

              <div class="flex items-center gap-4">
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

                <button
                  type="button"
                  @click="jumpTo('github-commits')"
                  class="hidden sm:inline-flex items-center gap-1.5 cursor-pointer text-xs font-medium text-cream-soft hover:text-cream transition-colors"
                >
                  <span>{{ isTh ? 'ดู GitHub Commits' : 'GitHub Commits' }}</span>
                  <ArrowUpRight :size="14" :stroke-width="1.6" />
                </button>
              </div>
            </div>
          </div>

          <!-- 4 Clean 3D Category Folders -->
          <div id="project-folders" :class="['editorial-reveal space-y-6', visible && 'is-visible']" style="transition-delay: 80ms">
            <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-7 pt-4">
              <div
                v-for="folder in projectFolders"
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
                      class="inline-flex items-center gap-2 px-3.5 py-1.5 border-t border-l border-r font-mono text-xs font-medium transition-colors duration-250"
                      :class="
                        openFolderId === folder.id
                          ? 'bg-cream text-[#0a0a0a] border-cream'
                          : 'bg-[#171715] text-cream-soft border-cream/20 group-hover:border-cream/55 group-hover:text-cream'
                      "
                    >
                      {{ folder.code }}
                    </span>
                    <span class="font-mono text-xs text-cream-muted pb-1">
                      {{ folder.projects.length }} {{ isTh ? 'โปรเจกต์' : 'items' }}
                    </span>
                  </div>

                  <!-- 3D Folder Pocket -->
                  <div class="folder-stage relative">
                    <div aria-hidden="true" class="absolute inset-0 border border-cream/20 bg-[#0d0d0c]" />

                    <!-- Clean Peeking Paper Layers -->
                    <div aria-hidden="true" class="folder-paper folder-paper-1 pointer-events-none absolute inset-x-4 top-0 h-12 border border-cream/20 bg-[#1d1c19]" />
                    <div aria-hidden="true" class="folder-paper folder-paper-2 pointer-events-none absolute inset-x-3 top-0 h-12 border border-cream/30 bg-[#272622]" />
                    <div aria-hidden="true" class="folder-paper folder-paper-3 pointer-events-none absolute inset-x-2 top-0 h-12 border border-cream/40 bg-[#32302b]" />

                    <!-- Front Cover -->
                    <div
                      class="folder-flap tilt-surface relative z-20 overflow-hidden border p-6 min-h-[230px] flex flex-col justify-between gap-5"
                      :class="
                        openFolderId === folder.id
                          ? 'bg-[#1a1917] border-cream/85 shadow-[0_22px_44px_rgba(0,0,0,0.6)]'
                          : 'bg-[#131311] border-cream/20 group-hover:border-cream/55 group-hover:bg-[#171614]'
                      "
                    >
                      <div aria-hidden="true" class="t-tilt-glare" />

                      <div class="relative z-10 space-y-3.5">
                        <div class="flex items-center justify-between gap-2 text-cream-muted">
                          <component :is="folder.icon" :size="18" :stroke-width="1.6" class="text-cream-soft" />
                          <FolderOpen v-if="openFolderId === folder.id" :size="18" :stroke-width="1.6" class="text-cream shrink-0" />
                          <Folder v-else :size="18" :stroke-width="1.6" class="group-hover:text-cream transition-colors shrink-0" />
                        </div>

                        <div class="space-y-1.5">
                          <h3 class="text-lg lg:text-xl font-medium text-cream leading-snug">
                            {{ folder.title }}
                          </h3>
                          <p class="text-sm text-cream-soft leading-relaxed">
                            {{ folder.subtitle }}
                          </p>
                        </div>
                      </div>

                      <div class="relative z-10 pt-3.5 border-t border-cream/15 flex items-center justify-between text-xs font-medium">
                        <span :class="openFolderId === folder.id ? 'text-cream' : 'text-cream-soft group-hover:text-cream'">
                          {{
                            openFolderId === folder.id
                              ? (isTh ? 'กำลังเปิดแฟ้ม' : 'Folder open')
                              : (isTh ? 'เปิดดูโปรเจกต์' : 'Open folder')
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

            <!-- Opened Project Folder Dossier Workspace -->
            <div class="dossier-drawer" :class="activeFolder && 'is-open'">
              <div class="dossier-drawer-inner">
                <div
                  v-if="activeFolder"
                  :key="activeFolder.id"
                  class="mt-3 border border-cream/25 bg-[#10100f] p-6 sm:p-8 lg:p-10 space-y-8"
                >
                  <!-- Header & Mode Controls -->
                  <div class="flex flex-col xl:flex-row xl:items-start justify-between gap-6 pb-6 border-b border-cream/15">
                    <div class="space-y-3 max-w-3xl">
                      <div class="flex flex-wrap items-center gap-3 text-xs">
                        <span class="font-mono font-medium bg-cream text-[#0a0a0a] px-2.5 py-0.5">{{ activeFolder.code }}</span>
                        <span class="text-cream-soft">{{ activeFolder.projects.length }} {{ isTh ? 'โปรเจกต์ในหมวดนี้' : 'projects in folder' }}</span>
                      </div>

                      <h3 class="text-2xl sm:text-3xl font-medium text-cream">
                        {{ activeFolder.title }}
                      </h3>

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

                  <!-- Spacious 2-Column Fanned Project Cards (Clean & Effortless to Read) -->
                  <div
                    :key="`${activeFolder.id}-${dealVersion}`"
                    class="grid grid-cols-1 md:grid-cols-2 gap-6"
                  >
                    <div
                      v-for="(proj, pIdx) in activeFolder.projects"
                      :key="`${activeFolder.id}-${proj.docId}-${dealVersion}`"
                      :style="getFanStyle(pIdx, activeFolder.projects.length)"
                      class="t-tilt doc-fan-slot"
                      :class="viewMode === 'spread' && 'is-spread-mode'"
                      @pointermove="onTiltMove($event, 8)"
                      @pointerleave="onTiltLeave"
                    >
                      <article
                        @click="openDoc(pIdx)"
                        class="doc-sheet tilt-surface group relative h-full cursor-pointer overflow-hidden border border-cream/20 bg-[#161513] p-6 sm:p-7 flex flex-col justify-between gap-6"
                      >
                        <div aria-hidden="true" class="t-tilt-glare" />

                        <div class="relative z-10 space-y-4">
                          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span class="inline-flex items-center gap-1.5 font-mono text-cream-muted">
                              <FileCode2 :size="13" :stroke-width="1.6" />
                              {{ proj.docId }} · {{ proj.metric }}
                            </span>
                            <span class="font-mono text-xs border border-cream/25 bg-[#0a0a0a]/60 px-2.5 py-0.5 text-cream">
                              {{ proj.status }}
                            </span>
                          </div>

                          <div class="space-y-2">
                            <h4 class="text-xl sm:text-2xl font-medium text-cream leading-snug">
                              {{ proj.title }}
                            </h4>
                            <p class="text-sm font-medium text-cream-muted">
                              {{ proj.subtitle }}
                            </p>
                          </div>

                          <p class="text-sm sm:text-[15px] leading-[1.75] text-cream-soft">
                            {{ proj.desc }}
                          </p>
                        </div>

                        <div class="relative z-10 space-y-4 pt-4 border-t border-cream/12">
                          <div class="flex flex-wrap gap-1.5">
                            <span
                              v-for="tech in proj.stack.slice(0, 4)"
                              :key="tech"
                              class="font-mono text-xs text-cream-soft border border-cream/15 bg-[#0a0a0a]/45 px-2.5 py-0.5"
                            >
                              {{ tech }}
                            </span>
                          </div>

                          <div class="flex flex-wrap items-center justify-between gap-3 text-xs font-medium">
                            <div class="flex items-center gap-4">
                              <a
                                v-if="proj.github"
                                :href="proj.github"
                                target="_blank"
                                rel="noopener noreferrer"
                                @click.stop
                                class="inline-flex items-center gap-1 text-cream border-b border-cream/40 pb-0.5 hover:opacity-75"
                              >
                                <span>{{ t.projects.sourceCode }}</span>
                                <ArrowUpRight :size="13" :stroke-width="1.6" />
                              </a>
                              <a
                                v-if="proj.live"
                                :href="proj.live"
                                target="_blank"
                                rel="noopener noreferrer"
                                @click.stop
                                class="inline-flex items-center gap-1 text-cream border-b border-cream/40 pb-0.5 hover:opacity-75"
                              >
                                <span>{{ proj.liveLabel || t.projects.liveDemo }}</span>
                                <ArrowUpRight :size="13" :stroke-width="1.6" />
                              </a>
                              <span v-if="!proj.github && !proj.live" class="text-cream-muted font-normal">
                                {{ t.projects.privateRepo }}
                              </span>
                            </div>

                            <span class="text-cream inline-flex items-center gap-1 shrink-0">
                              {{ isTh ? 'เปิดพิมพ์เขียว' : 'Open blueprint' }}
                              <ArrowUpRight :size="14" :stroke-width="1.6" class="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </div>
                        </div>
                      </article>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Clean Collapsible syn_* 19-Module Resource Index -->
          <div id="syn-index" :class="['editorial-reveal pt-4 space-y-6', visible && 'is-visible']">
            <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div class="space-y-1">
                <h3 class="text-base font-medium text-cream">
                  {{ isTh ? 'สารบัญสคริปต์ FiveM ภายใน RERUN COMMU2' : 'RERUN COMMU2 — syn_* Resource Index' }}
                </h3>
                <p class="text-sm text-cream-muted">
                  {{ isTh
                    ? 'โมดูลตระกูล syn_* ทั้งหมด 19 สคริปต์ แยกตามโฟลเดอร์การทำงาน'
                    : 'All 19 custom syn_* modules grouped by bracket.'
                  }}
                </p>
              </div>

              <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
                <button
                  v-for="g in synGroups"
                  :key="g.key"
                  type="button"
                  @click="activeSynGroup = g.key; playSound('click')"
                  class="cursor-pointer border px-3 py-1 transition-colors duration-200"
                  :class="
                    activeSynGroup === g.key
                      ? 'bg-cream text-[#0a0a0a] border-cream font-medium'
                      : 'border-cream/20 text-cream-soft hover:border-cream/55 hover:text-cream'
                  "
                >
                  {{ g.label }} ({{ g.count }})
                </button>
              </div>
            </div>

            <div class="grid grid-cols-1 xl:grid-cols-2 border-t border-l border-cream/15">
              <div
                v-for="(script, idx) in visibleSynScripts"
                :key="script.name"
                @pointermove="onSpotlightMove"
                class="spot-surface p-5 border-r border-b border-cream/15 space-y-1.5"
              >
                <div class="relative z-10 flex items-baseline justify-between gap-3">
                  <div class="flex items-baseline gap-2.5 min-w-0">
                    <span class="font-mono text-xs text-cream-muted shrink-0">{{ String(idx + 1).padStart(2, '0') }}</span>
                    <span class="font-mono text-sm font-medium text-cream truncate">{{ script.name }}</span>
                  </div>
                  <span class="font-mono text-xs text-cream-muted shrink-0">
                    {{ script.group }}
                  </span>
                </div>

                <p class="relative z-10 text-sm text-cream-soft leading-relaxed pl-7">
                  {{ script.role }}
                </p>
              </div>
            </div>

            <div v-if="activeSynGroup === 'ALL'" class="flex justify-center pt-1">
              <button
                type="button"
                @click="synExpanded = !synExpanded; playSound('click')"
                class="cursor-pointer border border-cream/25 px-5 py-2 text-xs font-medium text-cream-soft hover:border-cream hover:text-cream transition-colors"
              >
                {{
                  synExpanded
                    ? (isTh ? 'ย่อรายการสคริปต์' : 'Show fewer modules')
                    : (isTh ? `ดูครบทั้งหมด ${synScripts.length} โมดูล` : `Show all ${synScripts.length} modules`)
                }}
              </button>
            </div>
          </div>

          <!-- GitHub Commit History Across Repositories -->
          <div :class="['editorial-reveal', visible && 'is-visible']" style="transition-delay: 120ms">
            <GithubCommitHistory />
          </div>
        </div>
      </div>
    </div>

    <!-- Full Project Blueprint Modal -->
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
                  {{ selectedDoc.folderCode }} / {{ selectedDoc.docId }} · {{ selectedDoc.year }}
                </p>
                <h3 class="text-xl sm:text-2xl font-medium text-cream">
                  {{ selectedDoc.title }}
                </h3>
                <p class="text-sm text-cream-soft">
                  {{ selectedDoc.subtitle }}
                </p>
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
                  <span class="font-mono text-cream-muted">
                    {{ selectedDoc.metric }} · {{ selectedDoc.visibility === 'public' ? 'Public' : t.projects.privateRepo }}
                  </span>
                </div>

                <!-- Interactive Architecture Blueprint / SVG / Metrics / Terminal -->
                <ProjectBlueprintVisual :doc-id="selectedDoc.docId" />

                <p class="text-[15px] sm:text-base leading-[1.8] text-cream-soft">
                  {{ selectedDoc.desc }}
                </p>

                <div class="space-y-3 pt-4 border-t border-cream/15">
                  <p class="text-sm font-medium text-cream">
                    {{ t.projects.highlightsLabel }}
                  </p>
                  <ul class="space-y-2.5 text-[15px] leading-[1.7] text-cream-soft">
                    <li
                      v-for="pt in selectedDoc.highlights"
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

                  <div class="flex flex-wrap items-center gap-5">
                    <a
                      v-if="selectedDoc.github"
                      :href="selectedDoc.github"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1.5 text-sm font-medium text-cream border-b border-cream/50 pb-0.5 hover:opacity-75"
                    >
                      <span>{{ t.projects.sourceCode }}</span>
                      <ArrowUpRight :size="15" :stroke-width="1.6" />
                    </a>
                    <a
                      v-if="selectedDoc.live"
                      :href="selectedDoc.live"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1.5 text-sm font-medium text-cream border-b border-cream/50 pb-0.5 hover:opacity-75"
                    >
                      <span>{{ selectedDoc.liveLabel || t.projects.liveDemo }}</span>
                      <ArrowUpRight :size="15" :stroke-width="1.6" />
                    </a>
                  </div>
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
                <span>{{ isTh ? 'โปรเจกต์ก่อนหน้า' : 'Previous' }}</span>
              </button>

              <span class="font-mono text-xs text-cream-muted">
                {{ selectedDoc.index + 1 }} / {{ selectedDoc.total }}
              </span>

              <button
                type="button"
                @click="stepDoc(1)"
                class="inline-flex items-center gap-1.5 cursor-pointer text-cream-soft hover:text-cream transition-colors"
              >
                <span>{{ isTh ? 'โปรเจกต์ถัดไป' : 'Next' }}</span>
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
