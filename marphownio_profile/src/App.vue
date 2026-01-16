<template>
  <div id="app">
    <router-view></router-view>
  </div>
</template>



<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useThemeStore } from '@/views/theme'

const themeStore = useThemeStore()

onMounted(() => {
  themeStore.startTimer()
})

onUnmounted(() => {
  themeStore.stopTimer()
})
</script>


<style scoped>
#app{
  padding: 0;
}

body {
  transition: background-color 0.3s, color 0.3s;
}

.backcardl {
  background-color: var(--bg-color);
}

</style>