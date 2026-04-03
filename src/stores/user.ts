import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { UserPreferences, UserState } from '@/types'

const STORAGE_KEY = 'docker-learning-user'

export const useUserStore = defineStore('user', () => {
  // State
  const preferences = ref<UserPreferences>({
    theme: 'dark',
    fontSize: 'medium',
    showHints: true,
    autoSave: true
  })
  const sessionStart = ref<Date>(new Date())
  const totalTimeSpent = ref<number>(0)

  // Getters
  const isDarkMode = computed(() => preferences.value.theme === 'dark')

  // Actions
  const setTheme = (theme: 'light' | 'dark') => {
    preferences.value.theme = theme
    saveToStorage()
    applyTheme()
  }

  const toggleTheme = () => {
    preferences.value.theme = preferences.value.theme === 'light' ? 'dark' : 'light'
    saveToStorage()
    applyTheme()
  }

  const setFontSize = (size: 'small' | 'medium' | 'large') => {
    preferences.value.fontSize = size
    saveToStorage()
    applyFontSize()
  }

  const toggleHints = () => {
    preferences.value.showHints = !preferences.value.showHints
    saveToStorage()
  }

  const applyTheme = () => {
    if (preferences.value.theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  const applyFontSize = () => {
    const sizes = {
      small: '14px',
      medium: '16px',
      large: '18px'
    }
    document.documentElement.style.fontSize = sizes[preferences.value.fontSize]
  }

  const saveToStorage = () => {
    const data = {
      preferences: preferences.value,
      totalTimeSpent: totalTimeSpent.value
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }

  const loadFromStorage = () => {
    const data = localStorage.getItem(STORAGE_KEY)
    if (data) {
      const parsed = JSON.parse(data)
      preferences.value = { ...preferences.value, ...parsed.preferences }
      totalTimeSpent.value = parsed.totalTimeSpent || 0
    }
    applyTheme()
    applyFontSize()
  }

  const updateTimeSpent = (minutes: number) => {
    totalTimeSpent.value += minutes
    saveToStorage()
  }

  // Initialize
  loadFromStorage()

  return {
    preferences,
    sessionStart,
    totalTimeSpent,
    isDarkMode,
    setTheme,
    toggleTheme,
    setFontSize,
    toggleHints,
    updateTimeSpent
  }
})
