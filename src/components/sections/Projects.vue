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
import { useTactile, onSpotlightMove } from '../../composables/useTactile'
import GithubCommitHistory from '../GithubCommitHistory.vue'
import ProjectBlueprintVisual from '../ProjectBlueprintVisual.vue'

const { t, isTh } = useI18n()
const { soundEnabled, playTactileSound: playSound } = useTactile()

const visible = ref(false)
const openFolderId = ref(null)
const viewMode = ref('spread') // 'spread' | 'grid'
const dealVersion = ref(0)
const activeDocIndex = ref(null)
const hoveredDocIdx = ref(null)
const activeSynGroup = ref('ALL')

let observer

function getReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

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
    code: 'DIR-01',
    stamp: 'FIVEM LUA',
    icon: Terminal,
    title: isTh.value ? 'สคริปต์ FiveM และระบบเกม' : 'FiveM Scripts & Gameplay',
    subtitle: isTh.value
      ? 'ระบบเซิร์ฟเวอร์ ESX Legacy, ดาเมจ, โลกแยก, สมาร์ทโฟน และมินิเกม'
      : 'ESX Legacy core, combat engines, routing worlds, NUI phone & minigames',
    desc: isTh.value
      ? 'รวมผลงานสคริปต์ FiveM ที่พัฒนาขึ้นเองสำหรับเซิร์ฟเวอร์ RERUN COMMU2 และระบบแบบ Standalone โฟกัสที่โครงสร้างโมดูลาร์ ประสิทธิภาพ Resmon ต่ำ และตรรกะฝั่งเซิร์ฟเวอร์ที่แม่นยำ'
      : 'Custom FiveM scripts built for RERUN COMMU2 and standalone servers — engineered for modular architecture, ultra-low client resmon, and authoritative server logic.',
    stack: ['Lua 5.4', 'ESX Legacy', 'OneSync', 'Svelte 5', 'ox_lib', 'HTML5 Canvas'],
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
          ? 'โครงสร้าง Resource ครบวงจรสำหรับเซิร์ฟเวอร์ RERUN COMMU2 พัฒนาร่วมกันโดย PZ × XL (Syn DEV) บน ESX Legacy (Game Build 3095) ขับเคลื่อนด้วยระบบฝั่งเซิร์ฟเวอร์ ความปลอดภัย คอมแบต และ UI ตระกูล syn_* กว่า 19 สคริปต์'
          : 'Complete modular ESX Legacy (Game Build 3095) server architecture powering RERUN COMMU2, co-developed by PZ × XL (Syn DEV) and driven by 19 custom syn_* security, combat, world, phone, and UI resources.',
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
          ? 'ระบบจัดการดาเมจอาวุธสำหรับ FiveM OneSync ที่แทนที่ตัวคูณดั้งเดิมของ GTA V ด้วยค่าดาเมจคงที่ฝั่งเซิร์ฟเวอร์ พร้อมระบบเกราะรับดาเมจก่อนเลือด คริติคอลยิงหัว และระบบตรวจจับความผิดปกติที่ Resmon 0.00ms'
          : 'OneSync weapon damage engine replacing GTA V native multipliers with server-authoritative flat hit values, armor-first absorption, configurable headshot criticals, rapid-fire anti-leak, and anomaly logging at 0.00ms resmon.',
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
          ? 'นำต้นฉบับ oph3z-phone มาเขียนใหม่ทั้งหมดด้วย Svelte 5 พร้อมออกแบบ UI/UX ใหม่ในสไตล์ Dark Premium Neumorphic รองรับทั้ง Dark และ Matte Platinum Light Mode ระบบเสียง กล้อง แอป และภาษาไทยสมบูรณ์'
          : 'Full Svelte 5 rewrite of oph3z-phone supporting ESX, QBCore, and Qbox — featuring monochromatic Dark & Matte Platinum design tokens, camera, messaging, calling, widgets, spatial audio (xsound), and complete Thai localization.',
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
          ? 'ชุดโครงสร้างพื้นฐานที่ทำงานประสานกันสำหรับโหมดการเล่นแยกโลกใน RERUN: สลับ 13 โลกด้วย Routing Buckets (syn_world_core), แยกสถานะเลือด/เกราะไม่ให้ข้อมูลเมืองหลักเสียหาย (syn_healthstate), วาปปลอดภัย (syn_teleport) และระบบโซนต่อสู้ syn_pz_warzone'
          : 'Interconnected infrastructure powering instanced gameplay in RERUN: 13-world Routing Bucket manager (syn_world_core), isolated arena Health/Armor persistence (syn_healthstate), anti-cheat whitelisted safe warps (syn_teleport), and PZ × Syn Warzone v2.0.',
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
          ? 'มินิเกมจังหวะดนตรี 4 เลนบน FiveM NUI ที่ใช้เอนจิน HTML5 Canvas ระดับ 60+ FPS แยกการทำงานอิสระจาก Lua พร้อมระบบเสียง Multi-track Stem และระบบตรวจสอบคะแนนฝั่งเซิร์ฟเวอร์'
          : 'High-performance 4-lane rhythm minigame for FiveM powered by a standalone 60+ FPS HTML5 Canvas engine, Web Audio API dynamic stem playback, and server-side score verification.',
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
    code: 'DIR-02',
    stamp: 'WEB / APP',
    icon: Globe,
    title: isTh.value ? 'เว็บแอปพลิเคชันและ Full-Stack' : 'Web & Full-Stack Apps',
    subtitle: isTh.value
      ? 'เว็บแอป Next.js, แดชบอร์ด, พอร์ตโฟลิโอ Vue 3 และส่วนติดต่อ NUI'
      : 'Next.js platforms, auth dashboards, Vue 3 editorial web & NUI interfaces',
    desc: isTh.value
      ? 'โปรเจกต์ฝั่งเว็บตั้งแต่ระบบจองโต๊ะร้านอาหาร Full-Stack 2 ภาษา พร้อมระบบยืนยันตัวตนและแดชบอร์ด ไปจนถึงเว็บพอร์ตโฟลิโอที่เชื่อมต่อ GitHub API สด และระบบ UI สมัยใหม่'
      : 'Full-stack web platforms and interactive frontends — spanning bilingual Next.js reservation systems with Better Auth and MongoDB to live GitHub-integrated Vue 3 applications.',
    stack: ['Next.js', 'TypeScript', 'Vue 3', 'Svelte 5', 'MongoDB', 'Tailwind CSS'],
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
          ? 'ระบบเว็บไซต์และจองโต๊ะร้านอาหารแบบ Full-Stack รองรับภาษาไทยและอังกฤษ พัฒนาส่วนยืนยันตัวตนด้วย Better Auth, โฟลว์จองโต๊ะ 4 ขั้นตอน, API และหน้าแดชบอร์ดวิเคราะห์ข้อมูลสำหรับแอดมิน'
          : 'Bilingual (TH/EN) restaurant website and reservation system built with Next.js App Router, TypeScript, MongoDB/Mongoose, Better Auth, and next-intl — featuring member booking flows and admin analytics.',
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
          ? 'เว็บพอร์ตโฟลิโอส่วนตัวที่ออกแบบในโทนดำ–ครีมสไตล์สิ่งพิมพ์ Swiss Editorial ผสมลูกเล่น 3D Orbit Text, แฟ้มผลงานกางเอกสาร 3D Tilt และระบบซิงก์ประวัติ Commit จาก GitHub REST API สดแบบ 2 ภาษา'
          : 'Personal developer portfolio crafted in black-cream Swiss editorial design with a 3D orbiting typography hero, interactive tactile dossier folders, and live GitHub REST API commit history explorer.',
        stack: ['Vue 3', 'Vite', 'Tailwind CSS v4', 'GitHub REST API', 'Web Audio API'],
        highlights: isTh.value
          ? [
              'Hero วงแหวนตัวอักษร 3D รอบภาพ Portrait Cutout พร้อม Mouse Parallax ที่ลื่นไหล',
              'ระบบแฟ้มผลงาน 3D พร้อมโหมดกางเอกสารบนโต๊ะ, Pointer-tracked Tilt Glare และเสียง SFX',
              'โมดูลประวัติ GitHub Commits ดึงข้อมูลสดจากทุก Repo พร้อมแคช 15 นาทีและ Snapshot สำรอง',
              'รองรับ 2 ภาษา (EN / TH) เต็มรูปแบบและ Deploy อัตโนมัติขึ้น GitHub Pages',
            ]
          : [
              '3D cylindrical orbiting typography wrapping portrait cutout with responsive mouse parallax',
              'Interactive 3D portfolio folders with desk-spread fan-out, cursor glare tilt, and Web Audio SFX',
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
          ? 'ชุดเว็บอินเทอร์เฟซสำหรับทำงานภายใน CEF Browser ของ FiveM ออกแบบให้กินทรัพยากรต่ำและตอบสนองทันที ทั้งหน้าปัดความเร็วรถ หน้าจอโหลดวิดีโอ MP4 หน้าจอคิว Vue และ Progress Bar'
          : 'Lightweight browser-rendered NUI frontends tailored for FiveM CEF — including speedometer HUD, Vue/Tailwind queue dashboard, MP4 video loading screen, and reactive progress overlays.',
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
    code: 'DIR-03',
    stamp: 'NET / SEC',
    icon: Network,
    title: isTh.value ? 'ระบบเครือข่าย ความปลอดภัย และคิว' : 'Network, Security & Queue',
    subtitle: isTh.value
      ? 'ระบบป้องกันการโกง, คิวเชื่อมต่อ 11 ขั้นตอน, เครือข่าย และเซิร์ฟเวอร์ Linux'
      : 'Anti-cheat enforcement, 11-stage connection queues, networking & Linux ops',
    desc: isTh.value
      ? 'งานวิศวกรรมฝั่งระบบเครือข่าย ความปลอดภัย และโครงสร้างพื้นฐานเซิร์ฟเวอร์ ตั้งแต่ Gatekeeper ตรวจสอบสิทธิ์ การจัดการคิวรองรับผู้เล่นหนาแน่น ไปจนถึงการตั้งค่า Linux และ VoIP'
      : 'Infrastructure, network resilience, and server-authoritative security engineering — covering anti-cheat gatekeepers, high-concurrency connection queues, Linux ops, and 3D VoIP.',
    stack: ['Rust', 'Axum', 'WSS HMAC', 'OneSync', 'Linux', 'MySQL 8'],
    projects: [
      {
        docId: 'NET-01',
        year: '2026',
        title: 'SAC — SYN Anti-Cheat System',
        subtitle: isTh.value
          ? 'ระบบ Anti-Cheat เต็มรูปแบบ 5 ขั้นตอน: Rust Ring-3 SAC-Core, WSS Crypto และ Axum Risk Authority'
          : 'Full 5-Stage Anti-Cheat Platform: Rust Ring-3 SAC-Core, WSS Crypto & Axum Risk Authority',
        status: isTh.value ? 'แผนผัง REV 2.4' : 'REV 2.4 · SVG',
        visibility: 'private',
        metric: 'Zero-Handle · Rust',
        desc: isTh.value
          ? 'สถาปัตยกรรม Anti-Cheat ระดับโปรดักชันที่ออกแบบเองทั้งระบบ (Repo: SAC) ครอบคลุมตั้งแต่ SYN Launcher (Tauri v2 + DPAPI), เอนจินตรวจจับ Rust Ring-3 แบบไม่เปิด Handle เกม (Zero-Game-Handle 7 Detectors), ช่องสื่อสาร WSS ลงนาม HMAC-SHA256 พร้อมกฎ FNV-1a ใน RAM ล้วน จนถึงเซิร์ฟเวอร์ตัดสินความเสี่ยง Rust Axum (T2>=80 / T3>=160) และแผง RBAC /admin'
          : 'Production-grade 5-stage anti-cheat platform (SAC) spanning SYN Launcher (Tauri v2 + DPAPI), Zero-Game-Handle Rust Ring-3 SAC-Core (7 active detectors), HMAC-SHA256 WSS crypto tunnel with RAM-only FNV-1a rules, Axum risk-scoring authority (T2>=80 / T3>=160), and RBAC /admin control panel.',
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
        status: isTh.value ? 'ระบบหลัก · SVG' : 'Active · SVG',
        visibility: 'private',
        metric: '0.00–0.01ms resmon',
        desc: isTh.value
          ? 'ส่วนบังคับใช้ฝั่งเซิร์ฟเวอร์และไคลเอนต์ FiveM ที่เชื่อมต่อกับ SAC-Backend (Stage 05) ผ่าน Deferral /v1/verify และ Batch /v1/status/batch ด้วย constant-time X-SAC-Token คู่กับ syn_watcher ที่รัน Web Worker แยกเธรดกินทรัพยากรเพียง 0.01ms'
          : 'Stage 05 FXServer & client enforcement pair integrated with SAC-Backend via constant-time X-SAC-Token (/v1/verify & /v1/status/batch), paired with syn_watcher — an ultra-thin 0.01ms NUI Web Worker anti-stop watchdog.',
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
          ? 'ระบบจัดการคิวและการเชื่อมต่อแบบ Event-driven สำหรับ FiveM ออกแบบรอบวงจรการเชื่อมต่อ 11 ขั้นตอน พร้อมระบบปล่อยผู้เล่นแบบปรับตัว คะแนนลำดับความสำคัญ และการป้องกันภาระโหลดของ FXServer'
          : 'Next-generation event-driven queue and connection manager for high-concurrency FiveM servers, built around an 11-stage session lifecycle with adaptive staged player release and pressure protection.',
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
          ? 'วางระบบโครงสร้างพื้นฐานฝั่งเครือข่ายสำหรับเซิร์ฟเวอร์เกมและเว็บ ทั้งการดูแลสภาพแวดล้อม Linux, ระบบเสียง 3D mumble-voip + rp-radio, การส่งไฟล์เพลง/แผนที่ผ่าน HTTP CDN และมาตรการความปลอดภัยเครือข่าย'
          : 'Network and hosting architecture combining Linux server administration, 3D mumble-voip & rp-radio voice pipelines, external HTTP CDN asset delivery, and firewall/rate-limit hardening.',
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
    code: 'DIR-04',
    stamp: 'DESKTOP / LAB',
    icon: Cpu,
    title: isTh.value ? 'โปรแกรมเดสก์ท็อปและเครื่องมือ' : 'Desktop & Automation Tools',
    subtitle: isTh.value
      ? 'SYN Launcher (Tauri v2/Rust), แอป Python MIDI และชุดทดสอบอัตโนมัติ'
      : 'SYN Launcher (Tauri v2/Rust), Windows Python MIDI app & automated QA tooling',
    desc: isTh.value
      ? 'โปรแกรมฝั่งเดสก์ท็อปและเครื่องมือวิศวกรรมที่สร้างขึ้นเพื่อแก้ปัญหาจริง ตั้งแต่ Desktop Launcher ของระบบ SAC (Tauri v2 + Rust + Svelte 5) ไปจนถึงโปรแกรมเล่น MIDI อัตโนมัติและสคริปต์ทดสอบ'
      : 'Native desktop software and engineering utilities — from the Tauri v2 + Rust SYN Launcher powering SAC to real-time Windows MIDI automation and automated verification suites.',
    stack: ['Tauri v2', 'Rust', 'Svelte 5', 'Python', 'CustomTkinter', 'Playwright'],
    projects: [
      {
        docId: 'APP-01',
        year: '2026',
        title: 'SYN Launcher (SAC Client)',
        subtitle: isTh.value
          ? 'Desktop Launcher สำหรับ FiveM สร้างด้วย Tauri v2, Svelte 5 และ Windows DPAPI'
          : 'Hardened FiveM Desktop Launcher Built with Tauri v2, Svelte 5 & Windows DPAPI',
        status: isTh.value ? 'REV 2.4 · SVG' : 'REV 2.4 · SVG',
        visibility: 'private',
        metric: '0-RAM Tray · Tauri v2',
        desc: isTh.value
          ? 'แอปพลิเคชันเดสก์ท็อปฝั่งผู้เล่นของระบบ SAC พัฒนาด้วย Tauri v2 (Rust) + Svelte 5 ใช้ WebView2 ที่ล็อก CSP เข้มงวด, เก็บ Token ผ่าน Windows DPAPI, ตรวจลายเซ็น FiveM.exe ก่อนเข้าเกม และรองรับโหมด Destroy-to-Tray เพื่อคืน RAM ทั้งหมดขณะเล่นเกม'
          : 'Desktop client shell of the SAC ecosystem built with Tauri v2 (Rust) and CSP-locked Svelte 5 — featuring DPAPI token sealing, WinVerifyTrust FiveM.exe pinning, CitizenFX.ini sync, and Destroy-to-Tray 0-RAM mode.',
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
          ? 'แอปพลิเคชันเดสก์ท็อป Python (CustomTkinter) สำหรับอ่านไฟล์ .mid และจำลองการกดคีย์บอร์ดเล่นเปียโนในเกมแบบเรียลไทม์ พร้อมตัวแสดงข้อมูลเพลง ปรับคีย์ ปรับความเร็ว และปุ่มหยุดฉุกเฉิน'
          : 'Python desktop application (CustomTkinter) that parses .mid files and automates real-time keyboard playback for 22-key + half-key in-game pianos with live tempo, transpose, and failsafe controls.',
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
          ? 'ชุดเครื่องมือช่วยตรวจสอบความถูกต้องของซอฟต์แวร์และลดความผิดพลาดตอนปล่อยงาน ตั้งแต่ตัวจำลองเทสต์คะแนนเกมดนตรีด้วย Node.js, เทสต์ E2E ของเว็บจองโต๊ะ ไปจนถึงสคริปต์ Deploy GitHub Pages'
          : 'Engineering tooling built to verify system correctness before shipping — spanning automated Node.js rhythm score verifiers, Vitest/Playwright E2E suites, and streamlined Git deployment scripts.',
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
  const total = activeFolder.value.projects.length
  activeDocIndex.value = (activeDocIndex.value + delta + total) % total
  playSound('paper')
}

function getFanStyle(idx, total) {
  const center = (total - 1) / 2
  const offset = idx - center
  const deskAngles = [-2.2, 1.1, -1.4, 2.0, -1.2]
  const deskY = [8, -4, 5, -6, 4]
  const restRot = viewMode.value === 'spread' ? (deskAngles[idx % deskAngles.length] ?? 0) : 0
  const restY = viewMode.value === 'spread' ? (deskY[idx % deskY.length] ?? 0) : 0

  return {
    '--doc-index': idx,
    '--fan-x': `${Math.round(-offset * 78)}px`,
    '--fan-rot': `${(offset * -6.5).toFixed(1)}deg`,
    '--rest-rot': `${restRot}deg`,
    '--rest-y': `${restY}px`,
  }
}

const synScripts = computed(() => [
  {
    name: 'syn_queue',
    group: '[RRC_StartUp]',
    role: isTh.value ? 'ระบบคิว 11 ขั้นตอน, Priority Points และ Discord Role Cache' : '11-stage queue, priority scoring & Discord role cache',
  },
  {
    name: 'syn_guard',
    group: '[Syntex_System]',
    role: isTh.value ? 'Anti-Cheat ฝั่งเซิร์ฟเวอร์, Ban Store และ SAC Gatekeeper' : 'Server-authoritative anti-cheat, ban store & SAC gatekeeper',
  },
  {
    name: 'syn_watcher',
    group: '[Syntex_System]',
    role: isTh.value ? 'Client Auditor และ Web Worker Anti-Stop Heartbeat (0.00–0.01ms)' : 'Companion client auditor & Web Worker anti-stop heartbeat (0.00–0.01ms)',
  },
  {
    name: 'syn_world_core',
    group: '[Syntex_System]',
    role: isTh.value ? 'ระบบสลับ 13 โลกด้วย Routing Buckets พร้อม Ghost Spawn Freeze' : '13-world Routing Bucket switcher with Ghost spawn freeze & ACE commands',
  },
  {
    name: 'syn_damage',
    group: '[Syntax_Combat]',
    role: isTh.value ? 'ระบบ Flat Damage v3 ฝั่งเซิร์ฟเวอร์, เกราะก่อนเลือด และ Headshot Crits' : 'v3.0 authoritative flat weapon damage, armor-first & headshot crits',
  },
  {
    name: 'syn_healthstate',
    group: '[Syntax_Combat]',
    role: isTh.value ? 'แยกสถานะเลือดและเกราะในโหมด Warzone / Arena ไม่กระทบเมืองหลัก' : 'Standalone Health/Armor isolation manager for warzones & arenas',
  },
  {
    name: 'syn_pz_warzone',
    group: '[Syntax_Combat]',
    role: isTh.value ? 'ระบบโซนสงคราม Warzone v2.0 (ร่วมพัฒนากับ PZ)' : 'Instanced battlezone system v2.0 (PZ × Syn)',
  },
  {
    name: 'syn_teleport',
    group: '[Syntax_Combat]',
    role: isTh.value ? 'ระบบวาปปลอดภัยพร้อม Fade, โหลด Collision และ Whitelist กับ syn_guard' : 'Safe teleport utility with fade, collision load & syn_guard whitelist',
  },
  {
    name: 'syn_combatguard',
    group: '[Syntax_Combat]',
    role: isTh.value ? 'ตรวจจับสแปมกด Dodge ระยะประชิดและล็อกการโจมตีชั่วคราว' : 'Native melee dodge-spam detector (INPUT_MELEE_BLOCK) & attack lock',
  },
  {
    name: 'syn_hole',
    group: '[Syntax_Combat]',
    role: isTh.value ? 'ระบบอุ้ม/แบกผู้เล่น (F9) พร้อมแอนิเมชัน .ycd แบบกำหนดเอง' : 'Interactive player carry/hold action system (F9, custom .ycd animations)',
  },
  {
    name: 'syn_progbar',
    group: '[Syntax_Combat]',
    role: isTh.value ? 'แถบสถานะ Progress Bar แบบ NUI น้ำหนักเบา' : 'Lightweight custom NUI progress bar component',
  },
  {
    name: 'syn_phone',
    group: '[Syntax_Phone]',
    role: isTh.value ? 'สมาร์ทโฟนเขียนใหม่ด้วย Svelte 5 รองรับ Dark/Platinum และภาษาไทย' : 'Svelte 5 smartphone rewrite with Dark/Platinum tokens & Thai locales',
  },
  {
    name: 'syn_carhud',
    group: '[Syntex_System]',
    role: isTh.value ? 'หน้าปัดความเร็วรถ น้ำมัน ไฟเลี้ยว และเข็มขัดนิรภัย' : 'Vehicle speedometer, fuel, indicator & seatbelt NUI HUD',
  },
  {
    name: 'syn_fpsboost',
    group: '[Syntex_System]',
    role: isTh.value ? 'คำสั่งปรับแต่งการเรนเดอร์เพิ่ม FPS ฝั่งไคลเอนต์' : 'Client-side render optimization & FPS boost command',
  },
  {
    name: 'syn_loading',
    group: '[Syntex_System]',
    role: isTh.value ? 'หน้าจอโหลดเซิร์ฟเวอร์แบบวิดีโอ MP4 และเสียงบรรยากาศ' : 'Custom MP4 video & audio loading screen with manual shutdown',
  },
  {
    name: 'syn_minimap',
    group: '[Syntex_System]',
    role: isTh.value ? 'มาสก์แผนที่ย่อและ Frontend Overlay แบบกำหนดเอง' : 'Custom minimap mask & frontend overlay',
  },
  {
    name: 'syn_hideradar',
    group: '[Syntex_System]',
    role: isTh.value ? 'ควบคุมการซ่อนเรดาร์, HUD Reticle และไฟล์ minimap.gfx' : 'Off-radar controller with custom HUD reticle & minimap.gfx stream',
  },
  {
    name: 'syn_marker',
    group: '[Syntex_System]',
    role: isTh.value ? 'ยูทิลิตี้วาดและจัดการจุด Marker ในโลกเกม' : 'Lightweight world marker rendering utility',
  },
  {
    name: 'syn_wcc',
    group: '[Syntex_System]',
    role: isTh.value ? 'Syntax WeatherControlCenter ควบคุมสภาพอากาศซิงก์ทั้งเซิร์ฟเวอร์' : 'Syntax WeatherControlCenter server-synced weather controller',
  },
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

function jumpTo(id) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<template>
  <section id="projects" class="py-20 sm:py-28 lg:py-28 font-hn text-cream">
    <div class="editorial-shell">
      <div :class="['editorial-rule h-0.5 w-full bg-cream mb-12 lg:mb-14', visible && 'is-visible']" />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12">
        <!-- Left Index Column -->
        <div class="lg:col-span-3 2xl:col-span-2">
          <div class="sticky top-24 space-y-6">
            <p class="text-xs uppercase tracking-[0.2em] text-cream/55">
              {{ t.projects.index }}
            </p>

            <div class="hidden lg:flex flex-col gap-2.5 pt-5 border-t border-cream/15 text-xs">
              <button
                type="button"
                @click="jumpTo('project-folders')"
                class="text-left cursor-pointer font-mono text-cream/55 hover:text-cream transition-colors"
              >
                01 · {{ isTh ? 'แฟ้มผลงาน 4 หมวด' : '4 Category Folders' }} ({{ totalProjectCount }})
              </button>
              <button
                type="button"
                @click="jumpTo('syn-index')"
                class="text-left cursor-pointer font-mono text-cream/55 hover:text-cream transition-colors"
              >
                02 · syn_* Index ({{ synScripts.length }})
              </button>
              <button
                type="button"
                @click="jumpTo('github-commits')"
                class="text-left cursor-pointer font-mono text-cream/55 hover:text-cream transition-colors"
              >
                03 · {{ isTh ? 'ประวัติ GitHub Commits' : 'GitHub Commit Log' }}
              </button>
            </div>

            <!-- Direct Folder Switchers in Left Rail -->
            <div class="hidden lg:flex flex-col gap-2 pt-4 border-t border-cream/10">
              <button
                v-for="f in projectFolders"
                :key="`proj-rail-${f.id}`"
                type="button"
                @click="toggleFolder(f.id); jumpTo('project-folders')"
                class="text-left cursor-pointer font-mono text-[11px] transition-colors flex items-center justify-between gap-2"
                :class="openFolderId === f.id ? 'text-cream' : 'text-cream/40 hover:text-cream/80'"
              >
                <span class="truncate">{{ f.code }} · {{ f.stamp }}</span>
                <span class="text-[10px] shrink-0">{{ openFolderId === f.id ? 'OPEN' : f.projects.length }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Right Content Column -->
        <div class="lg:col-span-9 2xl:col-span-10 space-y-16 lg:space-y-20">
          <!-- Headline + Quick Controls -->
          <div :class="['editorial-reveal space-y-6', visible && 'is-visible']">
            <h2 class="text-3xl sm:text-5xl xl:text-[3.4rem] font-normal leading-[1.1] tracking-[-0.02em] text-cream max-w-5xl">
              {{ t.projects.headline }}
            </h2>

            <div class="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p class="font-mono text-[11px] uppercase tracking-[0.16em] text-cream/45">
                {{
                  openFolderId
                    ? (isTh ? 'คลิกแฟ้มเดิมเพื่อปิด · ชี้และคลิกเอกสารโปรเจกต์เพื่อเปิดอ่านเต็มหน้า' : 'Click active folder to close · Hover & click project sheets to inspect')
                    : (isTh ? 'แยกหมวดชัดเจน: สคริปต์ FiveM · เว็บ · เครือข่าย/ความปลอดภัย · เดสก์ท็อป — คลิกแฟ้มเพื่อกระจายผลงาน' : 'Organized by discipline: FiveM Scripts · Web · Network & Security · Desktop — Click a folder to fan out')
                }}
              </p>

              <div class="flex items-center gap-4">
                <button
                  type="button"
                  @click="soundEnabled = !soundEnabled; if (soundEnabled) playSound('click')"
                  class="inline-flex items-center gap-1.5 cursor-pointer font-mono text-[11px] uppercase tracking-[0.16em] border border-cream/20 px-2.5 py-1 transition-colors duration-200"
                  :class="soundEnabled ? 'text-cream/85 hover:border-cream/50' : 'text-cream/35 border-cream/10 hover:text-cream/65'"
                >
                  <Volume2 v-if="soundEnabled" :size="13" :stroke-width="1.5" />
                  <VolumeX v-else :size="13" :stroke-width="1.5" />
                  <span>SFX {{ soundEnabled ? 'ON' : 'OFF' }}</span>
                </button>

                <button
                  type="button"
                  @click="jumpTo('github-commits')"
                  class="hidden sm:inline-flex items-center gap-1.5 cursor-pointer font-mono text-[11px] uppercase tracking-[0.16em] text-cream/55 hover:text-cream transition-colors"
                >
                  <span>{{ isTh ? 'ข้ามไปดู GitHub Commits' : 'GitHub Commits' }}</span>
                  <ArrowUpRight :size="13" :stroke-width="1.5" />
                </button>
              </div>
            </div>
          </div>

          <!-- 4-Category 3D Portfolio Folder Shelf -->
          <div id="project-folders" :class="['editorial-reveal space-y-6', visible && 'is-visible']" style="transition-delay: 80ms">
            <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-7 pt-5">
              <div
                v-for="folder in projectFolders"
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
                  <!-- Archival Top Tab -->
                  <div class="flex items-end justify-between pr-2 relative z-10">
                    <div
                      class="folder-tab inline-flex items-center gap-2 px-3.5 py-1.5 border-t border-l border-r text-[11px] font-mono uppercase tracking-[0.16em] transition-all duration-300"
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
                    <span class="font-mono text-[10px] uppercase tracking-[0.14em] text-cream/45 pb-1">
                      {{ folder.projects.length }} {{ isTh ? 'โปรเจกต์' : 'ITEMS' }}
                    </span>
                  </div>

                  <!-- 3D Folder Pocket Assembly -->
                  <div class="folder-stage relative">
                    <div aria-hidden="true" class="absolute inset-0 border border-cream/20 bg-[#0d0d0c]" />

                    <!-- 3 Labeled Peeking Project Sheets -->
                    <div
                      aria-hidden="true"
                      class="folder-paper folder-paper-1 pointer-events-none absolute inset-x-4 top-0 h-16 border border-cream/25 bg-[#1e1d1a] px-2.5 pt-1.5 flex items-start justify-between font-mono text-[9px] text-cream/45"
                    >
                      <span>{{ folder.projects[0]?.docId }}</span>
                      <span class="truncate max-w-[62%] opacity-70">{{ folder.projects[0]?.title }}</span>
                    </div>
                    <div
                      aria-hidden="true"
                      class="folder-paper folder-paper-2 pointer-events-none absolute inset-x-3 top-0 h-16 border border-cream/35 bg-[#262521] px-2.5 pt-1.5 flex items-start justify-between font-mono text-[9px] text-cream/60"
                    >
                      <span>{{ folder.projects[1]?.docId || folder.projects[0]?.docId }}</span>
                      <span class="truncate max-w-[62%] opacity-75">{{ folder.projects[1]?.title || folder.projects[0]?.title }}</span>
                    </div>
                    <div
                      aria-hidden="true"
                      class="folder-paper folder-paper-3 pointer-events-none absolute inset-x-2 top-0 h-16 border border-cream/45 bg-[#2f2e29] px-2.5 pt-1.5 flex items-start justify-between font-mono text-[9px] text-cream/75"
                    >
                      <span>{{ folder.projects[2]?.docId || folder.projects[0]?.docId }}</span>
                      <span class="truncate max-w-[62%] opacity-80">{{ folder.projects[2]?.title || folder.projects[0]?.title }}</span>
                    </div>

                    <!-- 3D Hinged Front Cover -->
                    <div
                      class="folder-flap tilt-surface relative z-20 overflow-hidden border p-5 lg:p-6 min-h-[245px] flex flex-col justify-between gap-5"
                      :class="
                        openFolderId === folder.id
                          ? 'bg-[#1a1917] border-cream/80 shadow-[0_24px_48px_rgba(0,0,0,0.65)]'
                          : 'bg-[#121210] border-cream/25 group-hover:border-cream/55 group-hover:bg-[#171614]'
                      "
                    >
                      <div aria-hidden="true" class="t-tilt-glare" />

                      <!-- Diagonal Category Stamp -->
                      <span
                        aria-hidden="true"
                        class="folder-stamp pointer-events-none absolute right-3.5 bottom-12 font-mono text-[9px] uppercase tracking-[0.2em] border border-cream/15 px-1.5 py-0.5 text-cream/15 select-none"
                      >
                        {{ folder.stamp }}
                      </span>

                      <div class="relative z-10 space-y-3">
                        <div class="flex items-center justify-between gap-2">
                          <span class="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/55">
                            <component :is="folder.icon" :size="13" :stroke-width="1.5" />
                            <span>{{ folder.stamp }}</span>
                          </span>
                          <FolderOpen
                            v-if="openFolderId === folder.id"
                            :size="17"
                            :stroke-width="1.5"
                            class="text-cream shrink-0"
                          />
                          <Folder
                            v-else
                            :size="17"
                            :stroke-width="1.5"
                            class="text-cream/45 group-hover:text-cream transition-colors shrink-0"
                          />
                        </div>

                        <div>
                          <h3 class="text-lg lg:text-[1.25rem] font-normal text-cream leading-snug">
                            {{ folder.title }}
                          </h3>
                          <p class="text-xs text-cream/60 mt-1.5 leading-relaxed">
                            {{ folder.subtitle }}
                          </p>
                        </div>
                      </div>

                      <div class="relative z-10 space-y-3.5">
                        <div class="flex flex-wrap gap-1">
                          <span
                            v-for="tech in folder.stack.slice(0, 3)"
                            :key="tech"
                            class="font-mono text-[10px] text-cream/55 border border-cream/15 px-1.5 py-0.5 bg-[#0a0a0a]/45"
                          >
                            {{ tech }}
                          </span>
                        </div>

                        <div class="pt-3 border-t border-cream/15 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                          <span :class="openFolderId === folder.id ? 'text-cream' : 'text-cream/55 group-hover:text-cream'">
                            {{
                              openFolderId === folder.id
                                ? (isTh ? 'กำลังเปิดแฟ้ม' : 'Folder Opened')
                                : (isTh ? 'คลิกกระจายผลงาน' : 'Open Category')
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

            <!-- Opened Project Folder Dossier Desk -->
            <div class="dossier-drawer" :class="activeFolder && 'is-open'">
              <div class="dossier-drawer-inner">
                <div
                  v-if="activeFolder"
                  :key="activeFolder.id"
                  class="mt-3 border border-cream/30 bg-[#0e0e0d] relative overflow-hidden"
                >
                  <div aria-hidden="true" class="desk-dots pointer-events-none absolute inset-0 opacity-40" />

                  <div class="relative z-10 p-6 sm:p-8 lg:p-10 space-y-8">
                    <!-- Dossier Header & Controls -->
                    <div class="flex flex-col xl:flex-row xl:items-start justify-between gap-6 pb-6 border-b border-cream/15">
                      <div class="space-y-3 max-w-3xl">
                        <div class="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-cream/55">
                          <span class="bg-cream text-[#0a0a0a] px-2 py-0.5">{{ activeFolder.code }}</span>
                          <span>{{ activeFolder.stamp }}</span>
                          <span class="text-cream/25">/</span>
                          <span>{{ activeFolder.projects.length }} {{ isTh ? 'เอกสารโปรเจกต์ในหมวดนี้' : 'Project Sheets' }}</span>
                        </div>

                        <h3 class="text-2xl sm:text-3xl font-normal text-cream">
                          {{ activeFolder.title }}
                        </h3>

                        <p class="text-sm sm:text-[15px] leading-relaxed text-cream/70">
                          {{ activeFolder.desc }}
                        </p>
                      </div>

                      <!-- Interactive Controls: Spread/Grid + Re-deal + Close -->
                      <div class="flex flex-wrap items-center gap-2.5 shrink-0">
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

                        <button
                          type="button"
                          @click="redealDocuments"
                          class="inline-flex items-center gap-1.5 cursor-pointer border border-cream/25 bg-[#0a0a0a] px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-cream/75 hover:border-cream hover:text-cream transition-colors"
                        >
                          <RotateCcw :size="12" :stroke-width="1.6" />
                          <span>{{ isTh ? 'แจกใหม่' : 'Re-deal' }}</span>
                        </button>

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

                    <!-- Fanned-Out Project Sheets -->
                    <div class="py-2">
                      <div class="flex items-center justify-between mb-6">
                        <p class="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/50">
                          {{
                            viewMode === 'spread'
                              ? (isTh ? 'เอกสารโปรเจกต์ที่กางกระจาย — ชี้เพื่อเอียง 3 มิติ · คลิกเพื่อเปิดอ่านพิมพ์เขียวเต็ม' : 'Project Desk Spread — Hover for 3D tilt · Click for full blueprint')
                              : (isTh ? 'รายการโปรเจกต์ในแฟ้มนี้' : 'Aligned Project Grid')
                          }}
                        </p>
                        <span class="hidden sm:inline font-mono text-[11px] text-cream/40">
                          {{ activeFolder.projects.length }} {{ isTh ? 'โปรเจกต์' : 'projects' }}
                        </span>
                      </div>

                      <div
                        :key="`${activeFolder.id}-${dealVersion}`"
                        class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7"
                        :class="
                          activeFolder.projects.length === 2
                            ? 'xl:grid-cols-2'
                            : 'xl:grid-cols-3'
                        "
                      >
                        <div
                          v-for="(proj, pIdx) in activeFolder.projects"
                          :key="`${activeFolder.id}-${proj.docId}-${dealVersion}`"
                          :style="getFanStyle(pIdx, activeFolder.projects.length)"
                          class="t-tilt doc-fan-slot"
                          :class="[
                            viewMode === 'spread' && 'is-spread-mode',
                            hoveredDocIdx !== null && hoveredDocIdx !== pIdx && 'is-dimmed',
                          ]"
                          @pointermove="handleTiltMove($event, 11)"
                          @pointerenter="hoveredDocIdx = pIdx"
                          @pointerleave="hoveredDocIdx = null; handleTiltLeave($event)"
                        >
                          <article
                            @click="openDoc(pIdx)"
                            class="doc-sheet tilt-surface group relative h-full cursor-pointer overflow-hidden border border-cream/25 bg-[#161513] p-6 flex flex-col justify-between gap-5 shadow-[0_14px_32px_rgba(0,0,0,0.45)]"
                          >
                            <div aria-hidden="true" class="t-tilt-glare" />
                            <span
                              aria-hidden="true"
                              class="doc-dogear pointer-events-none absolute top-0 right-0 h-5 w-5 border-b border-l border-cream/25 bg-[#0e0e0d] transition-transform duration-300"
                            />

                            <div class="relative z-10 space-y-4">
                              <!-- Meta Header -->
                              <div class="flex items-center justify-between gap-2 pr-5 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/50">
                                <span class="inline-flex items-center gap-1.5 text-cream/85">
                                  <FileCode2 :size="12" :stroke-width="1.5" />
                                  {{ proj.docId }} · {{ proj.year }}
                                </span>
                                <span class="border border-cream/25 px-1.5 py-0.5 text-cream/80 bg-[#0a0a0a]/50">
                                  {{ proj.status }}
                                </span>
                              </div>

                              <div class="space-y-1.5">
                                <div class="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/45">
                                  <span>{{ proj.metric }}</span>
                                  <span>{{ proj.visibility === 'public' ? 'PUBLIC' : 'PRIVATE' }}</span>
                                </div>
                                <h4 class="text-xl font-normal text-cream leading-snug">
                                  {{ proj.title }}
                                </h4>
                                <p class="text-xs text-cream/60 leading-relaxed">
                                  {{ proj.subtitle }}
                                </p>
                              </div>

                              <p class="text-xs sm:text-[13px] leading-relaxed text-cream/75">
                                {{ proj.desc }}
                              </p>

                              <ul class="space-y-1.5 pt-2.5 border-t border-cream/10 text-xs leading-relaxed text-cream/60">
                                <li
                                  v-for="pt in proj.highlights.slice(0, 2)"
                                  :key="pt"
                                  class="flex items-baseline gap-2"
                                >
                                  <span class="text-cream/35 select-none">&mdash;</span>
                                  <span>{{ pt }}</span>
                                </li>
                              </ul>
                            </div>

                            <!-- Footer: Stack + Direct Links / Inspect -->
                            <div class="relative z-10 space-y-3 pt-3 border-t border-cream/15">
                              <div class="flex flex-wrap gap-1">
                                <span
                                  v-for="tech in proj.stack.slice(0, 4)"
                                  :key="tech"
                                  class="font-mono text-[10px] text-cream/60 border border-cream/15 px-1.5 py-0.5 bg-[#0a0a0a]/40"
                                >
                                  {{ tech }}
                                </span>
                              </div>

                              <div class="flex items-center justify-between gap-3 pt-1 font-mono text-[10px] uppercase tracking-[0.14em]">
                                <div class="flex items-center gap-3.5">
                                  <a
                                    v-if="proj.github"
                                    :href="proj.github"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    @click.stop
                                    class="inline-flex items-center gap-1 text-cream/80 hover:text-cream border-b border-cream/35 pb-0.5"
                                  >
                                    <span>Code</span>
                                    <ArrowUpRight :size="11" :stroke-width="1.5" />
                                  </a>
                                  <a
                                    v-if="proj.live"
                                    :href="proj.live"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    @click.stop
                                    class="inline-flex items-center gap-1 text-cream/80 hover:text-cream border-b border-cream/35 pb-0.5"
                                  >
                                    <span>{{ proj.liveLabel || t.projects.liveDemo }}</span>
                                    <ArrowUpRight :size="11" :stroke-width="1.5" />
                                  </a>
                                  <span v-if="!proj.github && !proj.live" class="text-cream/40">
                                    {{ t.projects.privateRepo }}
                                  </span>
                                </div>

                                <span class="text-cream/65 group-hover:text-cream inline-flex items-center gap-1 shrink-0">
                                  {{ isTh ? 'อ่านละเอียด' : 'Blueprint' }}
                                  <ArrowUpRight
                                    :size="12"
                                    :stroke-width="1.5"
                                    class="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                  />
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
            </div>
          </div>

          <!-- Complete syn_* Script Index inside RERUN COMMU2 (With Bracket Filter) -->
          <div id="syn-index" :class="['editorial-reveal pt-4 space-y-6', visible && 'is-visible']">
            <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <p class="text-xs uppercase tracking-[0.2em] text-cream/50">
                  {{ isTh ? 'สารบัญสคริปต์ FiveM ภายใน RERUN COMMU2' : 'RERUN COMMU2 — Complete syn_* FiveM Resource Index' }}
                </p>
                <p class="text-sm text-cream/65 mt-1.5">
                  {{ isTh
                    ? 'สคริปต์ตระกูล syn_* ทั้งหมด 19 โมดูล แยกตามหมวดโฟลเดอร์ภายใน reruncommu-resources'
                    : 'All 19 custom syn_* modules grouped by bracket inside reruncommu-resources.'
                  }}
                </p>
              </div>

              <!-- Bracket Filter Pills -->
              <div class="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <button
                  v-for="g in synGroups"
                  :key="g.key"
                  type="button"
                  @click="activeSynGroup = g.key; playSound('click')"
                  class="cursor-pointer border px-2.5 py-1 transition-colors duration-200"
                  :class="
                    activeSynGroup === g.key
                      ? 'bg-cream text-[#0a0a0a] border-cream'
                      : 'border-cream/20 text-cream/60 hover:border-cream/50 hover:text-cream'
                  "
                >
                  {{ g.label }} <span class="opacity-60">({{ g.count }})</span>
                </button>
              </div>
            </div>

            <div class="grid grid-cols-1 xl:grid-cols-2 border-t border-l border-cream/15">
              <div
                v-for="(script, idx) in filteredSynScripts"
                :key="script.name"
                @pointermove="onSpotlightMove"
                class="spot-surface p-4 sm:px-5 border-r border-b border-cream/15 space-y-1.5 transition-colors duration-200"
              >
                <div class="flex items-baseline justify-between gap-3">
                  <div class="flex items-baseline gap-2.5 min-w-0">
                    <span class="font-mono text-[11px] text-cream/35 shrink-0">{{ String(idx + 1).padStart(2, '0') }}</span>
                    <span class="font-mono text-sm text-cream truncate">{{ script.name }}</span>
                  </div>
                  <span class="font-mono text-[11px] text-cream/45 shrink-0">
                    {{ script.group }}
                  </span>
                </div>

                <p class="text-xs sm:text-[13px] text-cream/70 leading-relaxed pl-6">
                  {{ script.role }}
                </p>
              </div>
            </div>
          </div>

          <!-- GitHub Commit History Across Repositories -->
          <div :class="['editorial-reveal', visible && 'is-visible']" style="transition-delay: 140ms">
            <GithubCommitHistory />
          </div>
        </div>
      </div>
    </div>

    <!-- Full Project Blueprint Modal with Prev/Next Flipping -->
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
            <div class="flex items-start justify-between gap-6 px-6 py-5 border-b border-cream/15 bg-[#10100e]">
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cream/50">
                  <span class="text-cream">{{ selectedDoc.folderCode }}</span>
                  <span>/</span>
                  <span>{{ selectedDoc.docId }}</span>
                  <span>·</span>
                  <span>{{ selectedDoc.year }}</span>
                </div>
                <h3 class="text-xl sm:text-2xl font-normal text-cream">
                  {{ selectedDoc.title }}
                </h3>
                <p class="text-xs text-cream/60">
                  {{ selectedDoc.subtitle }}
                </p>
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

            <Transition name="doc-swap" mode="out-in">
              <div :key="`${selectedDoc.folderCode}-${selectedDoc.docId}`" class="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
                <div class="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                  <span class="border border-cream/25 px-2 py-0.5 text-cream/85">{{ selectedDoc.status }}</span>
                  <span class="text-cream/55">
                    {{ selectedDoc.metric }} · {{ selectedDoc.visibility === 'public' ? 'PUBLIC' : t.projects.privateRepo }}
                  </span>
                </div>

                <!-- Interactive Backend Architecture / Telemetry / Terminal Blueprint -->
                <ProjectBlueprintVisual :doc-id="selectedDoc.docId" />

                <p class="text-sm sm:text-base leading-relaxed text-cream/80">
                  {{ selectedDoc.desc }}
                </p>

                <div class="space-y-3 pt-4 border-t border-cream/15">
                  <p class="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/45">
                    {{ t.projects.highlightsLabel }}
                  </p>
                  <ul class="space-y-2 text-sm leading-relaxed text-cream/75">
                    <li
                      v-for="pt in selectedDoc.highlights"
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

                  <div class="flex flex-wrap items-center gap-4">
                    <a
                      v-if="selectedDoc.github"
                      :href="selectedDoc.github"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-cream border-b border-cream/40 pb-0.5 hover:opacity-65 transition-opacity"
                    >
                      <span>{{ t.projects.sourceCode }}</span>
                      <ArrowUpRight :size="14" :stroke-width="1.5" />
                    </a>
                    <a
                      v-if="selectedDoc.live"
                      :href="selectedDoc.live"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-cream border-b border-cream/40 pb-0.5 hover:opacity-65 transition-opacity"
                    >
                      <span>{{ selectedDoc.liveLabel || t.projects.liveDemo }}</span>
                      <ArrowUpRight :size="14" :stroke-width="1.5" />
                    </a>
                  </div>
                </div>
              </div>
            </Transition>

            <div class="flex items-center justify-between gap-4 px-6 py-3.5 border-t border-cream/15 bg-[#10100e] font-mono text-xs">
              <button
                type="button"
                @click="stepDoc(-1)"
                class="inline-flex items-center gap-1.5 cursor-pointer uppercase tracking-[0.14em] text-cream/65 hover:text-cream transition-colors"
              >
                <ChevronLeft :size="15" :stroke-width="1.6" />
                <span>{{ isTh ? 'โปรเจกต์ก่อนหน้า' : 'Prev' }}</span>
              </button>

              <span class="text-cream/45 text-[11px] tracking-[0.18em]">
                {{ selectedDoc.index + 1 }} / {{ selectedDoc.total }}
              </span>

              <button
                type="button"
                @click="stepDoc(1)"
                class="inline-flex items-center gap-1.5 cursor-pointer uppercase tracking-[0.14em] text-cream/65 hover:text-cream transition-colors"
              >
                <span>{{ isTh ? 'โปรเจกต์ถัดไป' : 'Next' }}</span>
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
.desk-dots {
  background-image: radial-gradient(rgba(239, 238, 233, 0.14) 1px, transparent 1px);
  background-size: 20px 20px;
}

.folder-stage {
  perspective: 1100px;
}

.folder-paper {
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

.folder-card:hover .folder-paper-1 {
  transform: translateY(-28px) translateX(-7px) rotate(-4.5deg);
}
.folder-card:hover .folder-paper-2 {
  transform: translateY(-35px) rotate(0.8deg);
}
.folder-card:hover .folder-paper-3 {
  transform: translateY(-26px) translateX(7px) rotate(4.2deg);
}

.folder-card.is-open .folder-paper-1 {
  transform: translateY(-32px) translateX(-9px) rotate(-5.5deg);
}
.folder-card.is-open .folder-paper-2 {
  transform: translateY(-40px) rotate(0.5deg);
}
.folder-card.is-open .folder-paper-3 {
  transform: translateY(-30px) translateX(9px) rotate(5deg);
}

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
