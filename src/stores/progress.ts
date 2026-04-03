import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { QuizResult, ExerciseProgress } from '@/types'

const STORAGE_KEY = 'docker-learning-progress'

export const useProgressStore = defineStore('progress', () => {
  // State
  const completedModules = ref<string[]>([])
  const completedExercises = ref<string[]>([])
  const quizResults = ref<QuizResult[]>([])
  const exerciseProgress = ref<Map<string, ExerciseProgress>>(new Map())

  // Getters
  const isModuleComplete = computed(() => (moduleId: string) =>
    completedModules.value.includes(moduleId)
  )

  const isExerciseComplete = computed(() => (exerciseId: string) =>
    completedExercises.value.includes(exerciseId)
  )

  const overallProgress = computed(() => {
    const totalModules = 5
    return Math.round((completedModules.value.length / totalModules) * 100)
  })

  const getModuleProgress = computed(() => (moduleId: string) => {
    const moduleExercises = Array.from(exerciseProgress.value.values()).filter(
      (ep) => ep.exerciseId.startsWith(moduleId)
    )
    if (moduleExercises.length === 0) return 0
    const completed = moduleExercises.filter((ep) => ep.completed).length
    return Math.round((completed / moduleExercises.length) * 100)
  })

  // Actions
  const markModuleComplete = (moduleId: string) => {
    if (!completedModules.value.includes(moduleId)) {
      completedModules.value.push(moduleId)
      saveToStorage()
    }
  }

  const markExerciseComplete = (exerciseId: string) => {
    if (!completedExercises.value.includes(exerciseId)) {
      completedExercises.value.push(exerciseId)
      saveToStorage()
    }
  }

  const saveQuizResult = (result: QuizResult) => {
    quizResults.value.push(result)
    saveToStorage()
  }

  const updateExerciseProgress = (exerciseId: string, stepId: string) => {
    const current = exerciseProgress.value.get(exerciseId)
    if (current) {
      if (!current.completedSteps.includes(stepId)) {
        current.completedSteps.push(stepId)
      }
      current.currentStep = stepId
      exerciseProgress.value.set(exerciseId, current)
      saveToStorage()
    } else {
      exerciseProgress.value.set(exerciseId, {
        exerciseId,
        completedSteps: [stepId],
        currentStep: stepId,
        completed: false
      })
      saveToStorage()
    }
  }

  const completeExerciseProgress = (exerciseId: string) => {
    const current = exerciseProgress.value.get(exerciseId)
    if (current) {
      current.completed = true
      exerciseProgress.value.set(exerciseId, current)
      markExerciseComplete(exerciseId)
    }
  }

  const saveToStorage = () => {
    const data = {
      completedModules: completedModules.value,
      completedExercises: completedExercises.value,
      quizResults: quizResults.value,
      exerciseProgress: Array.from(exerciseProgress.value.entries())
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }

  const loadFromStorage = () => {
    const data = localStorage.getItem(STORAGE_KEY)
    if (data) {
      const parsed = JSON.parse(data)
      completedModules.value = parsed.completedModules || []
      completedExercises.value = parsed.completedExercises || []
      quizResults.value = parsed.quizResults || []
      exerciseProgress.value = new Map(parsed.exerciseProgress || [])
    }
  }

  const exportProgress = (): string => {
    return JSON.stringify({
      completedModules: completedModules.value,
      completedExercises: completedExercises.value,
      quizResults: quizResults.value,
      exerciseProgress: Array.from(exerciseProgress.value.entries()),
      exportedAt: new Date().toISOString()
    })
  }

  const importProgress = (data: string): boolean => {
    try {
      const parsed = JSON.parse(data)
      completedModules.value = parsed.completedModules || []
      completedExercises.value = parsed.completedExercises || []
      quizResults.value = parsed.quizResults || []
      exerciseProgress.value = new Map(parsed.exerciseProgress || [])
      saveToStorage()
      return true
    } catch {
      return false
    }
  }

  const resetProgress = () => {
    completedModules.value = []
    completedExercises.value = []
    quizResults.value = []
    exerciseProgress.value = new Map()
    localStorage.removeItem(STORAGE_KEY)
  }

  // Initialize
  loadFromStorage()

  return {
    completedModules,
    completedExercises,
    quizResults,
    exerciseProgress,
    isModuleComplete,
    isExerciseComplete,
    overallProgress,
    getModuleProgress,
    markModuleComplete,
    markExerciseComplete,
    saveQuizResult,
    updateExerciseProgress,
    completeExerciseProgress,
    exportProgress,
    importProgress,
    resetProgress
  }
})
