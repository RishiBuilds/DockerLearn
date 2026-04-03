<template>
  <div class="progress-view py-8 px-4">
    <div class="max-w-4xl mx-auto">
      <!-- Header -->
      <div class="mb-10 animate-fade-in-up">
        <h1 class="text-3xl md:text-4xl font-bold mb-2" :class="isDark ? 'text-white' : 'text-gray-900'">
          Your Learning Progress
        </h1>
        <p :class="isDark ? 'text-gray-400' : 'text-gray-600'">
          Track your journey through Docker fundamentals
        </p>
      </div>

      <!-- Overall Progress Card -->
      <BaseCard gradient class="mb-8 animate-fade-in-up delay-100">
        <div class="flex flex-col md:flex-row items-center gap-8">
          <CircularProgress 
            :percentage="progressStore.overallProgress" 
            :size="160"
            :stroke-width="10"
            color="blue"
            label="Complete"
          />
          <div class="flex-1 w-full">
            <h2 class="text-xl font-bold mb-2" :class="isDark ? 'text-white' : 'text-gray-900'">
              Overall Progress
            </h2>
            <p class="text-sm mb-6" :class="isDark ? 'text-gray-400' : 'text-gray-500'">
              {{ progressStore.completedModules.length }} of 5 modules completed
            </p>
            <ProgressBar 
              :percentage="progressStore.overallProgress" 
              :show-label="false"
              color="blue"
              size="lg"
            />
          </div>
        </div>
      </BaseCard>

      <!-- Stats Grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 animate-fade-in-up delay-200">
        <div v-for="stat in stats" :key="stat.label"
             class="rounded-2xl p-5 text-center border transition-all duration-300"
             :class="isDark 
               ? 'bg-docker-navy-mid/60 border-white/[0.04] hover:border-docker-blue/15' 
               : 'bg-white border-gray-200/60 hover:border-docker-blue/20 hover:shadow-card'"
        >
          <div class="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3"
               :class="stat.bgClass"
          >
            <component :is="stat.icon" class="w-5 h-5" :class="stat.iconClass" />
          </div>
          <div class="text-2xl font-bold" :class="stat.valueClass">
            {{ stat.value }}
          </div>
          <div class="text-xs font-medium mt-1" :class="isDark ? 'text-gray-500' : 'text-gray-400'">
            {{ stat.label }}
          </div>
        </div>
      </div>

      <!-- Module Progress -->
      <div class="mb-10">
        <h2 class="text-xl font-bold mb-5" :class="isDark ? 'text-white' : 'text-gray-900'">
          Module Progress
        </h2>
        <div class="space-y-3">
          <div 
            v-for="(module, index) in modules" 
            :key="module.id"
            class="rounded-2xl p-5 border transition-all duration-300 animate-fade-in-up"
            :class="isDark 
              ? 'bg-docker-navy-mid/60 border-white/[0.04] hover:border-docker-blue/15' 
              : 'bg-white border-gray-200/60 hover:border-docker-blue/20 hover:shadow-card'"
            :style="{ animationDelay: `${index * 0.06}s` }"
          >
            <div class="flex items-center gap-4">
              <div class="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
                   :class="progressStore.isModuleComplete(module.id) 
                     ? 'bg-accent-emerald/15 text-accent-emerald' 
                     : (isDark ? 'bg-docker-blue/10 text-docker-blue' : 'bg-docker-blue/8 text-docker-blue')"
              >
                <CheckCircle v-if="progressStore.isModuleComplete(module.id)" class="w-5 h-5" />
                <span v-else>{{ module.order }}</span>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between mb-2">
                  <h3 class="font-semibold text-sm" :class="isDark ? 'text-white' : 'text-gray-900'">
                    {{ module.title }}
                  </h3>
                  <span v-if="progressStore.isModuleComplete(module.id)"
                        class="text-xs font-medium px-2 py-0.5 rounded-full bg-accent-emerald/10 text-accent-emerald"
                  >
                    Done
                  </span>
                </div>
                <ProgressBar 
                  :percentage="getModuleProgress(module.id)" 
                  :show-label="false"
                  size="sm"
                />
              </div>
              <RouterLink :to="`/modules/${module.id}`">
                <BaseButton variant="ghost" size="sm">
                  {{ progressStore.isModuleComplete(module.id) ? 'Review' : 'Continue' }}
                </BaseButton>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>

      <!-- Quiz Results -->
      <div v-if="progressStore.quizResults.length > 0" class="mb-10">
        <h2 class="text-xl font-bold mb-5" :class="isDark ? 'text-white' : 'text-gray-900'">
          Quiz Results
        </h2>
        <div class="space-y-3">
          <div 
            v-for="result in progressStore.quizResults" 
            :key="result.quizId"
            class="rounded-2xl p-5 border"
            :class="isDark 
              ? 'bg-docker-navy-mid/60 border-white/[0.04]' 
              : 'bg-white border-gray-200/60'"
          >
            <div class="flex items-center justify-between">
              <div>
                <h3 class="font-semibold text-sm" :class="isDark ? 'text-white' : 'text-gray-900'">
                  {{ getModuleTitle(result.moduleId) }}
                </h3>
                <p class="text-xs mt-1" :class="isDark ? 'text-gray-500' : 'text-gray-400'">
                  {{ formatDate(result.completedAt) }}
                </p>
              </div>
              <div class="flex items-center gap-4">
                <span 
                  class="px-3 py-1 rounded-full text-xs font-semibold"
                  :class="result.passed 
                    ? 'bg-accent-emerald/10 text-accent-emerald' 
                    : 'bg-accent-rose/10 text-accent-rose'"
                >
                  {{ result.passed ? 'Passed' : 'Failed' }}
                </span>
                <span class="text-xl font-bold tabular-nums" :class="result.passed ? 'text-accent-emerald' : 'text-accent-rose'">
                  {{ result.score }}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex flex-col sm:flex-row gap-3 animate-fade-in-up">
        <BaseButton variant="outline" @click="exportProgress">
          <Download class="w-4 h-4" />
          Export Progress
        </BaseButton>
        <BaseButton variant="danger" @click="showResetConfirm = true">
          <Trash2 class="w-4 h-4" />
          Reset All Progress
        </BaseButton>
      </div>

      <!-- Reset Confirmation Modal -->
      <Teleport to="body">
        <div v-if="showResetConfirm" class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="showResetConfirm = false"></div>
          <div class="relative rounded-2xl p-8 max-w-md w-full border animate-scale-in"
               :class="isDark 
                 ? 'bg-docker-navy-mid border-white/[0.06]' 
                 : 'bg-white border-gray-200'"
          >
            <div class="w-12 h-12 rounded-xl bg-accent-rose/10 flex items-center justify-center mx-auto mb-4">
              <Trash2 class="w-6 h-6 text-accent-rose" />
            </div>
            <h3 class="text-lg font-bold text-center mb-2" :class="isDark ? 'text-white' : 'text-gray-900'">
              Reset Progress?
            </h3>
            <p class="text-center text-sm mb-6" :class="isDark ? 'text-gray-400' : 'text-gray-600'">
              This will permanently delete all your learning progress, quiz results, and exercise completions. This action cannot be undone.
            </p>
            <div class="flex gap-3 justify-center">
              <BaseButton variant="ghost" @click="showResetConfirm = false">Cancel</BaseButton>
              <BaseButton variant="danger" @click="resetProgress">Reset Progress</BaseButton>
            </div>
          </div>
        </div>
      </Teleport>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { CheckCircle, Download, Trash2, BookOpen, Dumbbell, Brain, Trophy } from 'lucide-vue-next'
import { useProgressStore } from '@/stores/progress'
import { useUserStore } from '@/stores/user'
import { modules } from '../data/modules'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import ProgressBar from '@/components/common/ProgressBar.vue'
import CircularProgress from '@/components/common/CircularProgress.vue'

const progressStore = useProgressStore()
const userStore = useUserStore()
const isDark = computed(() => userStore.isDarkMode)
const showResetConfirm = ref(false)

const averageScore = computed(() => {
  if (progressStore.quizResults.length === 0) return 0
  const total = progressStore.quizResults.reduce((sum, r) => sum + r.score, 0)
  return Math.round(total / progressStore.quizResults.length)
})

const stats = computed(() => [
  {
    value: progressStore.completedModules.length,
    label: 'Modules Done',
    icon: BookOpen,
    bgClass: isDark.value ? 'bg-accent-emerald/10' : 'bg-accent-emerald/8',
    iconClass: 'text-accent-emerald',
    valueClass: 'text-accent-emerald',
  },
  {
    value: progressStore.completedExercises.length,
    label: 'Exercises Done',
    icon: Dumbbell,
    bgClass: isDark.value ? 'bg-docker-blue/10' : 'bg-docker-blue/8',
    iconClass: 'text-docker-blue',
    valueClass: 'text-docker-blue',
  },
  {
    value: progressStore.quizResults.length,
    label: 'Quizzes Passed',
    icon: Brain,
    bgClass: isDark.value ? 'bg-accent-amber/10' : 'bg-accent-amber/8',
    iconClass: 'text-accent-amber',
    valueClass: 'text-accent-amber',
  },
  {
    value: `${averageScore.value}%`,
    label: 'Avg Score',
    icon: Trophy,
    bgClass: isDark.value ? 'bg-accent-purple/10' : 'bg-accent-purple/8',
    iconClass: 'text-accent-purple',
    valueClass: 'text-accent-purple',
  },
])

const getModuleProgress = (moduleId: string) => {
  return progressStore.getModuleProgress(moduleId)
}

const getModuleTitle = (moduleId: string) => {
  const mod = modules.find((m: { id: string }) => m.id === moduleId)
  return mod?.title || moduleId
}

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const exportProgress = () => {
  const data = progressStore.exportProgress()
  const blob = new Blob([data], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `docker-learning-progress-${new Date().toISOString().split('T')[0]}.json`
  a.click()
  URL.revokeObjectURL(url)
}

const resetProgress = () => {
  progressStore.resetProgress()
  showResetConfirm.value = false
}
</script>
