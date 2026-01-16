<!-- FixedWidget.vue -->
<template>
  <div class="fixed-widget">
    <slot>  <svg
      v-if="!themeStore.isNight"
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      @click="toggleTheme"
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
      <svg
      v-else
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      @click="toggleTheme"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg></slot>
  </div>
</template>

<script setup>
import { useThemeStore } from '@/views/theme'

// 2. 调用 store（必须在 setup 中调用）
const themeStore = useThemeStore()

// 3. 解构你需要的状态或方法（可选）
const {
  theme,
  toggleTheme,
  setAutoTheme
} = themeStore
</script>

<style scoped>
.fixed-widget {
  position: fixed;
  bottom: 0.2rem;    /* 距离屏幕底部 20px */
  right: 0.3rem;     /* 距离屏幕右侧 20px */
  z-index: 1000;   /* 确保在其他内容之上 */
  color: var(--text-color);

  /* 可选样式美化 */
  border-radius: 50%;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  font-size: 0.2rem;
  cursor: pointer;
  user-select: none;
}

@media (max-width: 850px) {
.fixed-widget {
  bottom: 0.1rem;    /* 距离屏幕底部 20px */
  right: 0.15rem;
}
}
</style>