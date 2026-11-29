<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from '../../composables/useI18n'
import { onTiltMove, onTiltLeave, onSpotlightMove } from '../../composables/useTactile'

const { t, isTh } = useI18n()
const baseUrl = import.meta.env.BASE_URL

const visible = ref(false)
const activeFocusIdx = ref(0)
let observer

onMounted(() => {
  const el = document.getElementById('about')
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
})

const timeline = computed(() => [
  {
    year: isTh.value ? 'วัยเด็ก' : 'Childhood',
    event: isTh.value
      ? 'เริ่มคลุกคลีกับคอมพิวเตอร์และเกม จนสงสัยว่าระบบเบื้องหลังทำงานอย่างไร'
      : 'Grew up around computers and games, sparking curiosity in how systems work underneath.',
  },
  {
    year: isTh.value ? 'วัยรุ่นตอนต้น' : 'Early Teens',
    event: isTh.value
      ? 'หัดเขียนโค้ดสายเว็บ, IoT, PHP, Python และ C# ควบคู่พื้นฐานอิเล็กทรอนิกส์'
      : 'Started coding across web, IoT, PHP, Python, and C# alongside electronics.',
  },
  {
    year: '2018',
    event: isTh.value
      ? 'ลองสร้างเซิร์ฟเวอร์ FiveM ครั้งแรก และได้บทเรียนสำคัญเรื่อง Scripting และ Security'
      : 'Built my first FiveM server — a tough early lesson in scripting and security.',
  },
  {
    year: '2019–2024',
    event: isTh.value
      ? 'ฝึกพัฒนา FiveM Resources, การแก้บั๊ก, ระบบเซิร์ฟเวอร์ Linux และปรับจูนประสิทธิภาพ'
      : 'Honed FiveM scripting, debugging, Linux hosting, and server optimization.',
  },
  {
    year: '2025',
    event: isTh.value
      ? 'ก่อตั้ง SynOrigin รวมผลงานและระบบซอฟต์แวร์อิสระไว้ในที่เดียว'
      : 'Launched SynOrigin to organize independent systems and engineering work.',
  },
  {
    year: '2026',
    event: isTh.value
      ? 'วางสถาปัตยกรรมหลักให้ RERUN Community พร้อมพัฒนา SAC Anti-Cheat ด้วย Rust'
      : 'Architecting RERUN Community and building the Rust-powered SAC anti-cheat stack.',
  },
])

const education = computed(() => [
  {
    period: isTh.value ? 'ปัจจุบัน · ปี 3' : 'Current · Year 3',
    level: isTh.value ? 'ปริญญาตรี' : "Bachelor's Degree",
    school: isTh.value
      ? 'มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา ตาก'
      : 'RMUTL Tak',
    major: isTh.value ? 'วิศวกรรมซอฟต์แวร์' : 'Software Engineering',
    description: isTh.value
      ? 'โฟกัสการออกแบบระบบ, Backend และวิศวกรรมซอฟต์แวร์ที่ดูแลต่อได้จริง'
      : 'Focused on backend engineering, system design, and maintainable software.',
    current: true,
  },
  {
    period: isTh.value ? '2 ปี' : '2 Years',
    level: isTh.value ? 'ปวส.' : 'Higher Vocational',
    school: isTh.value ? 'วิทยาลัยเทคนิคกำแพงเพชร' : 'Kamphaeng Phet Technical College',
    major: isTh.value ? 'เทคโนโลยีสารสนเทศ' : 'Information Technology',
    description: isTh.value
      ? 'ต่อยอดด้านไอที ฐานข้อมูล และการเขียนโปรแกรมประยุกต์'
      : 'Built practical foundations in IT, databases, and software development.',
    current: false,
  },
  {
    period: isTh.value ? '3 ปี' : '3 Years',
    level: isTh.value ? 'ปวช.' : 'Vocational Cert.',
    school: isTh.value ? 'วิทยาลัยเทคนิคพิษณุโลก' : 'Phitsanulok Technical College',
    major: isTh.value ? 'ช่างอิเล็กทรอนิกส์' : 'Electronics',
    description: isTh.value
      ? 'ปูพื้นฐานฮาร์ดแวร์ วงจร และตรรกะเชิงวิศวกรรม'
      : 'Built early grounding in hardware, circuits, and engineering logic.',
    current: false,
  },
])
</script>

<template>
  <section id="about" class="py-20 sm:py-28 lg:py-32 font-hn text-cream">
    <div class="editorial-shell">
      <div :class="['editorial-rule h-0.5 w-full bg-cream/90 mb-12 lg:mb-16', visible && 'is-visible']" />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12">
        <!-- Left Index Rail -->
        <div class="lg:col-span-3 2xl:col-span-2">
          <div class="sticky top-24 space-y-4">
            <span class="block font-mono text-xs text-cream-muted tracking-wider">01</span>
            <p class="text-sm font-medium text-cream">
              {{ t.nav.story }}
            </p>
            <p class="hidden lg:block text-xs text-cream-muted leading-relaxed pt-3 border-t border-cream/15">
              {{ isTh ? 'ประวัติ · โฟกัสปัจจุบัน · เส้นทางการเรียนรู้ · การศึกษา' : 'Biography · Current Focus · Timeline · Education' }}
            </p>
          </div>
        </div>

        <!-- Right Content Area -->
        <div class="lg:col-span-9 2xl:col-span-10 space-y-16 lg:space-y-24">
          <!-- Headline -->
          <div :class="['editorial-reveal', visible && 'is-visible']">
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.16] tracking-[-0.02em] text-cream max-w-4xl">
              {{ t.about.headline }}
            </h2>
          </div>

          <!-- Bio + Portrait & Focus -->
          <div
            :class="['editorial-reveal grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-12 lg:gap-x-16 pt-10 border-t border-cream/15', visible && 'is-visible']"
            style="transition-delay: 80ms"
          >
            <div class="md:col-span-7 space-y-6 max-w-[65ch]">
              <p class="text-lg sm:text-xl leading-[1.7] text-cream font-normal">
                {{ t.about.bioP1 }}
              </p>
              <div class="space-y-5 text-[15px] sm:text-base leading-[1.85] text-cream-soft">
                <p>{{ t.about.bioP2 }}</p>
                <p>{{ t.about.bioP3 }}</p>
              </div>
            </div>

            <div class="md:col-span-5 flex flex-col justify-between gap-10">
              <!-- 3D Tiltable Editorial Portrait -->
              <div
                class="portrait-wrap group"
                @pointermove="onTiltMove($event, 9)"
                @pointerleave="onTiltLeave"
              >
                <figure class="portrait-card tilt-surface relative overflow-hidden bg-panel border border-cream/15">
                  <img
                    :src="`${baseUrl}profile.jpg`"
                    alt="SynOrigin portrait"
                    class="portrait-img w-full aspect-[4/4.5] object-cover grayscale contrast-115 brightness-95"
                  />
                  <div aria-hidden="true" class="portrait-glare" />
                  <figcaption class="pointer-events-none absolute bottom-3 left-3.5 font-mono text-xs text-cream bg-[#0a0a0a]/75 backdrop-blur-xs px-2.5 py-1 border border-cream/20">
                    SYN // 2026
                  </figcaption>
                </figure>
              </div>

              <!-- Clean Numbered Current Focus -->
              <div class="border-t border-cream/15 pt-6">
                <h3 class="text-sm font-medium text-cream mb-4">
                  {{ t.about.focusHeading }}
                </h3>
                <ul class="space-y-2 text-[15px]">
                  <li
                    v-for="(item, idx) in t.about.focusItems"
                    :key="item"
                    @pointerenter="activeFocusIdx = idx"
                    class="flex items-baseline gap-3.5 py-2 px-3 -mx-3 transition-colors duration-200 cursor-default"
                    :class="activeFocusIdx === idx ? 'bg-cream/[0.06] text-cream' : 'text-cream-soft hover:text-cream'"
                  >
                    <span class="font-mono text-xs text-cream-muted shrink-0">0{{ idx + 1 }}</span>
                    <span>{{ item }}</span>
                  </li>
                </ul>
                <p class="mt-5 text-xs text-cream-muted">
                  {{ t.about.focusNote }}
                </p>
              </div>
            </div>
          </div>

          <!-- 2-Column Spread: Timeline & Education -->
          <div
            :class="['editorial-reveal grid grid-cols-1 xl:grid-cols-12 gap-y-16 xl:gap-x-14 pt-12 border-t border-cream/15', visible && 'is-visible']"
            style="transition-delay: 140ms"
          >
            <!-- Timeline -->
            <div class="xl:col-span-6 space-y-6">
              <h3 class="text-base font-medium text-cream">
                {{ t.about.timelineHeading }}
              </h3>

              <ol class="border-t border-cream/15 divide-y divide-cream/12">
                <li
                  v-for="item in timeline"
                  :key="item.year"
                  @pointermove="onSpotlightMove"
                  class="spot-surface group py-5 px-3 -mx-3 grid grid-cols-1 sm:grid-cols-12 gap-y-2 sm:gap-x-5 items-baseline"
                >
                  <div class="relative z-10 sm:col-span-4 flex items-center gap-2.5">
                    <span class="inline-block h-1.5 w-1.5 rounded-full bg-cream/40 transition-all duration-200 group-hover:bg-cream group-hover:scale-125 shrink-0" />
                    <span class="font-mono text-xs font-medium text-cream">
                      {{ item.year }}
                    </span>
                  </div>
                  <p class="relative z-10 sm:col-span-8 text-sm sm:text-[15px] leading-[1.7] text-cream-soft group-hover:text-cream transition-colors">
                    {{ item.event }}
                  </p>
                </li>
              </ol>
            </div>

            <!-- Education -->
            <div class="xl:col-span-6 space-y-6">
              <h3 class="text-base font-medium text-cream">
                {{ t.about.educationHeading }}
              </h3>

              <div class="border-t border-cream/15 divide-y divide-cream/12">
                <article
                  v-for="edu in education"
                  :key="edu.school"
                  @pointermove="onSpotlightMove"
                  class="spot-surface group py-6 px-3 -mx-3 space-y-2.5"
                >
                  <div class="relative z-10 flex flex-wrap items-center justify-between gap-2">
                    <span class="font-mono text-xs text-cream-muted">
                      {{ edu.period }} · {{ edu.level }}
                    </span>
                    <span
                      v-if="edu.current"
                      class="inline-flex items-center gap-2 font-mono text-xs text-cream bg-cream/[0.08] border border-cream/30 px-2.5 py-0.5"
                    >
                      <span class="relative flex h-1.5 w-1.5">
                        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-cream opacity-60" />
                        <span class="relative inline-flex rounded-full h-1.5 w-1.5 bg-cream" />
                      </span>
                      {{ t.about.studyingLabel }}
                    </span>
                  </div>

                  <h4 class="relative z-10 text-lg font-medium text-cream leading-snug">
                    {{ edu.school }}
                  </h4>
                  <p class="relative z-10 text-sm font-medium text-cream/90">
                    {{ edu.major }}
                  </p>
                  <p class="relative z-10 text-sm sm:text-[15px] leading-[1.7] text-cream-soft">
                    {{ edu.description }}
                  </p>
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.portrait-card.tilt-surface {
  transform:
    perspective(1000px)
    rotateX(var(--tilt-rx, 0deg))
    rotateY(var(--tilt-ry, 0deg));
  transform-style: preserve-3d;
  transition: transform 700ms var(--ease-smooth-out),
              border-color var(--duration-fast) ease,
              box-shadow var(--duration-medium) ease;
  will-change: transform;
}

.portrait-card.tilt-surface.is-tilting {
  transition: transform 260ms var(--ease-smooth-out),
              border-color var(--duration-fast) ease,
              box-shadow var(--duration-medium) ease;
}

.portrait-wrap.is-hover .portrait-card {
  border-color: rgba(245, 244, 239, 0.45);
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.55);
}

.portrait-img {
  transition: transform 600ms var(--ease-smooth-out),
              filter 450ms var(--ease-smooth-out);
}

.portrait-wrap.is-hover .portrait-img {
  transform: scale(1.03);
  filter: grayscale(15%) contrast(1.05) brightness(1);
}

.portrait-glare {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  mix-blend-mode: screen;
  background: radial-gradient(
    circle 190px at var(--tilt-gx, 50%) var(--tilt-gy, 50%),
    rgba(245, 244, 239, 0.22),
    rgba(245, 244, 239, 0) 75%
  );
  transition: opacity var(--duration-fast) var(--ease-smooth-out);
}

.portrait-wrap.is-hover .portrait-glare {
  opacity: 0.85;
}

@media (prefers-reduced-motion: reduce) {
  .portrait-card.tilt-surface,
  .portrait-img,
  .portrait-glare {
    transform: none !important;
    transition: none !important;
  }
}
</style>
