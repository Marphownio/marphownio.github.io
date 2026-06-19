// stores/theme.js
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  // 用户是否手动设置了主题（null 表示跟随时间）
  const userPreference = ref(JSON.parse(localStorage.getItem('themePreference')))

  // 当前系统时间
  const currentTime = ref(new Date())
  let timer = null

  // 是否为夜间模式（基于时间或用户设置）
  const isNight = computed(() => {
    if (userPreference.value !== null) {
      return userPreference.value === 'dark'
    }
    const hour = currentTime.value.getHours()
    // return false // 18:00 ～ 06:00 为夜间
    return hour >= 18 || hour < 6
  })

  // 主题类型（用于 class 或 CSS 变量）
  const theme = computed(() => isNight.value ? 'dark' : 'light')

  // 应用 CSS 变量（全局生效）
  function applyCSSVariables() {
    const root = document.documentElement
    if (isNight.value) {
      root.style.setProperty('--bg-color', '#213555')
      root.style.setProperty('--text-color', '#D8C4B6')
      root.style.setProperty('--head-color', '#F5EFE7')
      root.style.setProperty('--a-color', '#D8C4B6')
      root.style.setProperty('--need-a-color', '#60a5fa')
      root.style.setProperty('--code-color','#25314785')
    } else {
      root.style.setProperty('--bg-color', '#ffffff')
      root.style.setProperty('--text-color', '#333333')
      root.style.setProperty('--head-color', '#333333')
      root.style.setProperty('--a-color', '#333333')
      root.style.setProperty('--need-a-color', '#2563eb')
      root.style.setProperty('--code-color','#e3e7ee85')
    }
  }

  // 切换主题（用户手动操作）
  function toggleTheme() {
    const newPref = userPreference.value === 'dark' ? 'light' : 'dark'
    userPreference.value = newPref
    localStorage.setItem('themePreference', JSON.stringify(newPref))
    applyCSSVariables()
  }

  // 重置为自动（跟随时间）
  function setAutoTheme() {
    userPreference.value = null
    localStorage.removeItem('themePreference')
    applyCSSVariables()
  }

  // 初始化定时器 & 监听变化
  function startTimer() {
    updateTime()
    timer = setInterval(updateTime, 60 * 1000) // 每分钟更新一次
  }

  function stopTimer() {
    if (timer) clearInterval(timer)
  }

  function updateTime() {
    currentTime.value = new Date()
    applyCSSVariables() // 时间变了也要更新样式
  }

  // 监听 isNight 变化，自动应用 CSS
  watch(isNight, applyCSSVariables, { immediate: true })

  return {
    isNight,
    theme,
    userPreference,
    toggleTheme,
    setAutoTheme,
    startTimer,
    stopTimer
  }
})