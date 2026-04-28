import { reactive, computed, watch } from 'vue'

const state = reactive({
  dark: localStorage.getItem('theme') === 'dark'
})

watch(() => state.dark, (val) => {
  localStorage.setItem('theme', val ? 'dark' : 'light')
  document.documentElement.setAttribute('data-theme', val ? 'dark' : 'light')
}, { immediate: true })

export function useTheme() {
  const isDark = computed(() => state.dark)
  function toggle() { state.dark = !state.dark }
  return { isDark, toggle }
}
