<script setup>
import { ref } from 'vue'
import AppPreloader from './components/AppPreloader.vue'

const appReady = ref(false)
const showPreloader = ref(true)
</script>

<template>
  <div class="min-h-screen bg-[#0a0a0a] text-cream font-hn">
    <AppPreloader
      v-if="showPreloader"
      @ready="appReady = true"
      @done="showPreloader = false"
    />
    <router-view v-if="appReady" />
  </div>
</template>
