<template>
  <div class="module-view py-8 px-4">
    <div class="max-w-4xl mx-auto">
      <!-- Breadcrumb -->
      <div class="flex items-center gap-2 text-sm mb-8 animate-fade-in"
           :class="isDark ? 'text-gray-500' : 'text-gray-400'"
      >
        <RouterLink to="/" class="hover:text-docker-blue transition-colors">Home</RouterLink>
        <ChevronRight class="w-3.5 h-3.5" />
        <span :class="isDark ? 'text-gray-300' : 'text-gray-700'">{{ module?.title }}</span>
      </div>

      <!-- Module Header -->
      <div v-if="module" class="mb-10 animate-fade-in-up">
        <div class="flex items-center gap-3 mb-4">
          <span class="px-3 py-1.5 rounded-full text-xs font-semibold border"
                :class="isDark 
                  ? 'bg-docker-blue/10 border-docker-blue/20 text-docker-blue-light' 
                  : 'bg-docker-blue/5 border-docker-blue/15 text-docker-blue'"
          >
            Module {{ module.order }}
          </span>
          <span class="text-sm flex items-center gap-1.5" :class="isDark ? 'text-gray-500' : 'text-gray-400'">
            <Clock class="w-3.5 h-3.5" />
            {{ module.estimatedTime }} minutes
          </span>
        </div>
        <h1 class="text-3xl md:text-4xl font-bold mb-3" :class="isDark ? 'text-white' : 'text-gray-900'">
          {{ module.title }}
        </h1>
        <p class="text-lg" :class="isDark ? 'text-gray-400' : 'text-gray-600'">
          {{ module.description }}
        </p>
      </div>

      <!-- Progress -->
      <div v-if="module" class="mb-10 animate-fade-in-up delay-100">
        <ProgressBar 
          :percentage="moduleProgress" 
          label="Module Progress"
          color="blue"
        />
      </div>

      <!-- Tabs -->
      <div class="flex gap-1 p-1 rounded-xl mb-10 animate-fade-in-up delay-200"
           :class="isDark ? 'bg-white/[0.03]' : 'bg-gray-100'"
      >
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          class="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-200"
          :class="activeTab === tab.id 
            ? (isDark ? 'bg-docker-navy text-white shadow-md' : 'bg-white text-gray-900 shadow-md') 
            : (isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700')"
        >
          <component :is="tab.icon" class="w-4 h-4" />
          {{ tab.name }}
        </button>
      </div>

      <!-- Concepts Tab -->
      <div v-if="activeTab === 'concepts' && module" class="space-y-5">
        <div 
          v-for="(concept, index) in module.concepts" 
          :key="concept.id"
          class="rounded-2xl p-6 border transition-all duration-300 animate-fade-in-up"
          :class="isDark 
            ? 'bg-docker-navy-mid/60 border-white/[0.04] hover:border-docker-blue/15' 
            : 'bg-white border-gray-200/60 hover:border-docker-blue/20'"
          :style="{ animationDelay: `${index * 0.08}s` }"
        >
          <div class="flex items-start gap-4">
            <div class="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
                 :class="isDark ? 'bg-docker-blue/10 text-docker-blue' : 'bg-docker-blue/8 text-docker-blue'"
            >
              {{ index + 1 }}
            </div>
            <div class="flex-1 min-w-0">
              <h3 class="text-lg font-semibold mb-3" :class="isDark ? 'text-white' : 'text-gray-900'">
                {{ concept.title }}
              </h3>
              <p class="mb-5 leading-relaxed" :class="isDark ? 'text-gray-400' : 'text-gray-600'">
                {{ concept.content }}
              </p>
              
              <!-- Key Points -->
              <div class="rounded-xl p-4 border"
                   :class="isDark ? 'bg-white/[0.02] border-white/[0.04]' : 'bg-gray-50 border-gray-100'"
              >
                <h4 class="font-medium mb-3 flex items-center gap-2 text-sm"
                    :class="isDark ? 'text-gray-300' : 'text-gray-700'"
                >
                  <Lightbulb class="w-4 h-4 text-accent-amber" />
                  Key Points
                </h4>
                <ul class="space-y-2">
                  <li 
                    v-for="point in concept.keyPoints" 
                    :key="point"
                    class="text-sm flex items-start gap-2.5"
                    :class="isDark ? 'text-gray-400' : 'text-gray-600'"
                  >
                    <Check class="w-4 h-4 text-accent-emerald flex-shrink-0 mt-0.5" />
                    {{ point }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Exercise Tab -->
      <div v-if="activeTab === 'exercise'">
        <div v-if="exercise" class="space-y-6">
          <!-- Exercise Info -->
          <div class="rounded-2xl p-6 border animate-fade-in-up"
               :class="isDark 
                 ? 'bg-docker-navy-mid/60 border-white/[0.04]' 
                 : 'bg-white border-gray-200/60'"
          >
            <h3 class="text-xl font-semibold mb-2" :class="isDark ? 'text-white' : 'text-gray-900'">
              {{ exercise.title }}
            </h3>
            <p class="mb-5" :class="isDark ? 'text-gray-400' : 'text-gray-600'">
              {{ exercise.objective }}
            </p>

            <!-- Steps -->
            <div class="space-y-3">
              <div v-for="step in exercise.steps" :key="step.id" 
                   class="flex items-start gap-3 p-4 rounded-xl border transition-all"
                   :class="isDark 
                     ? 'bg-white/[0.02] border-white/[0.04]' 
                     : 'bg-gray-50 border-gray-100'"
              >
                <span class="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold bg-gradient-to-br from-docker-blue to-accent-cyan text-white shadow-sm">
                  {{ step.order }}
                </span>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium" :class="isDark ? 'text-gray-300' : 'text-gray-700'">
                    {{ step.instruction }}
                  </p>
                  <code class="mt-2 inline-block text-xs px-2.5 py-1 rounded-lg font-mono"
                        :class="isDark ? 'bg-black/30 text-accent-cyan' : 'bg-gray-100 text-docker-blue'"
                  >
                    {{ step.expectedCommand }}
                  </code>
                </div>
              </div>
            </div>
          </div>

          <!-- Terminal -->
          <div class="animate-fade-in-up delay-200">
            <div class="flex items-center gap-2 mb-3">
              <TerminalIcon class="w-4 h-4 text-docker-blue" />
              <span class="text-sm font-medium" :class="isDark ? 'text-gray-300' : 'text-gray-700'">
                Practice Terminal
              </span>
            </div>
            <TerminalSimulator 
              :exercise-id="exercise.id"
              :expected-commands="exercise.steps.map((s: any) => s.expectedCommand)"
              @command-executed="onCommandExecuted"
            />
          </div>

          <BaseButton class="mt-4" @click="markExerciseComplete">
            <CheckCircle class="w-4 h-4" />
            Mark as Complete
          </BaseButton>
        </div>

        <!-- No Exercise -->
        <div v-else class="text-center py-16 animate-fade-in">
          <Package class="w-16 h-16 mx-auto mb-4" :class="isDark ? 'text-gray-700' : 'text-gray-300'" />
          <h3 class="text-lg font-medium mb-2" :class="isDark ? 'text-gray-300' : 'text-gray-700'">
            No Exercise Available
          </h3>
          <p :class="isDark ? 'text-gray-500' : 'text-gray-400'">
            This module doesn't have a practical exercise yet.
          </p>
        </div>
      </div>

      <!-- Quiz Tab -->
      <div v-if="activeTab === 'quiz'">
        <!-- Quiz In Progress -->
        <div v-if="quizQuestions.length > 0 && !quizCompleted" class="animate-fade-in-up">
          <div class="rounded-2xl p-8 border"
               :class="isDark 
                 ? 'bg-docker-navy-mid/60 border-white/[0.04]' 
                 : 'bg-white border-gray-200/60'"
          >
            <!-- Question Counter -->
            <div class="flex items-center justify-between mb-6">
              <span class="text-sm font-medium" :class="isDark ? 'text-gray-500' : 'text-gray-400'">
                Question {{ currentQuestionIndex + 1 }} of {{ quizQuestions.length }}
              </span>
              <ProgressBar 
                :percentage="((currentQuestionIndex + 1) / quizQuestions.length) * 100" 
                :show-label="false" 
                size="sm" 
                color="cyan"
                class="w-32"
              />
            </div>

            <!-- Question -->
            <h3 class="text-lg font-semibold mb-6" :class="isDark ? 'text-white' : 'text-gray-900'">
              {{ currentQuestion?.question }}
            </h3>

            <!-- Options -->
            <div class="space-y-3">
              <button
                v-for="option in currentQuestion?.options"
                :key="option"
                @click="selectAnswer(option)"
                class="w-full p-4 text-left rounded-xl border-2 transition-all duration-200"
                :class="selectedAnswer === option 
                  ? 'border-docker-blue bg-docker-blue/5 dark:bg-docker-blue/10 shadow-glow-blue' 
                  : (isDark 
                    ? 'border-white/[0.06] hover:border-docker-blue/30 bg-white/[0.02] hover:bg-white/[0.04]' 
                    : 'border-gray-200 hover:border-docker-blue/40 bg-white hover:bg-gray-50')"
              >
                <span class="text-sm font-medium" :class="isDark ? 'text-gray-300' : 'text-gray-700'">
                  {{ option }}
                </span>
              </button>
            </div>

            <!-- Navigation -->
            <div class="mt-8 flex justify-end">
              <BaseButton 
                v-if="currentQuestionIndex < quizQuestions.length - 1"
                :disabled="!selectedAnswer"
                @click="nextQuestion"
              >
                Next
                <ChevronRight class="w-4 h-4" />
              </BaseButton>
              <BaseButton 
                v-else
                :disabled="!selectedAnswer"
                @click="finishQuiz"
              >
                Finish Quiz
              </BaseButton>
            </div>
          </div>
        </div>

        <!-- Quiz Results -->
        <div v-else-if="quizCompleted" class="animate-scale-in">
          <div class="rounded-2xl p-8 border text-center"
               :class="isDark 
                 ? 'bg-docker-navy-mid/60 border-white/[0.04]' 
                 : 'bg-white border-gray-200/60'"
          >
            <CircularProgress 
              :percentage="quizScore" 
              :size="160" 
              :stroke-width="12"
              :color="quizScore >= 70 ? 'green' : 'blue'"
              label="Score"
              class="mx-auto mb-6"
            />
            <h3 class="text-2xl font-bold mb-2" :class="isDark ? 'text-white' : 'text-gray-900'">
              {{ quizScore >= 70 ? '🎉 Great job!' : 'Keep practicing!' }}
            </h3>
            <p class="mb-6" :class="isDark ? 'text-gray-400' : 'text-gray-600'">
              You scored {{ quizScore }}% — {{ correctAnswers }} of {{ quizQuestions.length }} correct.
            </p>
            <div class="flex gap-3 justify-center">
              <BaseButton variant="outline" @click="resetQuiz">
                Try Again
              </BaseButton>
              <BaseButton @click="markModuleComplete" v-if="quizScore >= 70">
                Complete Module
              </BaseButton>
            </div>
          </div>
        </div>

        <!-- No Quiz -->
        <div v-else class="text-center py-16 animate-fade-in">
          <HelpCircle class="w-16 h-16 mx-auto mb-4" :class="isDark ? 'text-gray-700' : 'text-gray-300'" />
          <h3 class="text-lg font-medium mb-2" :class="isDark ? 'text-gray-300' : 'text-gray-700'">
            No Quiz Available
          </h3>
          <p :class="isDark ? 'text-gray-500' : 'text-gray-400'">
            This module doesn't have a quiz yet.
          </p>
        </div>
      </div>

      <!-- Module Navigation -->
      <div v-if="module" class="mt-12 flex items-center justify-between pt-8 border-t"
           :class="isDark ? 'border-white/[0.04]' : 'border-gray-200/60'"
      >
        <RouterLink 
          v-if="prevModule" 
          :to="`/modules/${prevModule.id}`"
          class="flex items-center gap-2 text-sm font-medium transition-colors"
          :class="isDark ? 'text-gray-400 hover:text-docker-blue' : 'text-gray-500 hover:text-docker-blue'"
        >
          <ArrowLeft class="w-4 h-4" />
          {{ prevModule.title }}
        </RouterLink>
        <div v-else></div>
        <RouterLink 
          v-if="nextModule" 
          :to="`/modules/${nextModule.id}`"
          class="flex items-center gap-2 text-sm font-medium transition-colors"
          :class="isDark ? 'text-gray-400 hover:text-docker-blue' : 'text-gray-500 hover:text-docker-blue'"
        >
          {{ nextModule.title }}
          <ArrowRight class="w-4 h-4" />
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ChevronRight, Clock, Lightbulb, Check, Package, HelpCircle, BookOpen, Dumbbell, Brain, Terminal as TerminalIcon, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-vue-next'
import { useProgressStore } from '@/stores/progress'
import { useUserStore } from '@/stores/user'
import { modules } from '../data/modules'
import { exercises } from '../data/exercises'
import { getQuizForModule } from '../data/quizQuestions'
import type { Question } from '@/types'
import ProgressBar from '@/components/common/ProgressBar.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import CircularProgress from '@/components/common/CircularProgress.vue'
import TerminalSimulator from '@/components/terminal/TerminalSimulator.vue'

const route = useRoute()
const router = useRouter()
const progressStore = useProgressStore()
const userStore = useUserStore()
const isDark = computed(() => userStore.isDarkMode)

const activeTab = ref('concepts')
const tabs = [
  { id: 'concepts', name: 'Concepts', icon: BookOpen },
  { id: 'exercise', name: 'Exercise', icon: Dumbbell },
  { id: 'quiz', name: 'Quiz', icon: Brain }
]

const moduleId = computed(() => route.params.id as string)
const module = computed(() => modules.find((m: { id: string }) => m.id === moduleId.value))
const exercise = computed(() => exercises.find((e: { moduleId: string }) => e.moduleId === moduleId.value))

const moduleProgress = computed(() => {
  return progressStore.getModuleProgress(moduleId.value)
})

const prevModule = computed(() => {
  if (!module.value) return null
  return modules.find((m: { order: number }) => m.order === module.value!.order - 1) || null
})

const nextModule = computed(() => {
  if (!module.value) return null
  return modules.find((m: { order: number }) => m.order === module.value!.order + 1) || null
})

// Quiz state
const quizQuestions = ref<Question[]>([])
const currentQuestionIndex = ref(0)
const quizCompleted = ref(false)
const quizScore = ref(0)
const correctAnswers = ref(0)
const answers = ref<Map<string, string>>(new Map())

const currentQuestion = computed(() => quizQuestions.value[currentQuestionIndex.value])
const selectedAnswer = ref('')

const selectAnswer = (option: string) => {
  selectedAnswer.value = option
  const question = currentQuestion.value
  if (question && option === question.correctAnswer) {
    correctAnswers.value++
  }
}

const loadQuiz = () => {
  quizQuestions.value = getQuizForModule(moduleId.value)
  currentQuestionIndex.value = 0
  quizCompleted.value = false
  quizScore.value = 0
  correctAnswers.value = 0
  answers.value = new Map()
}

const nextQuestion = () => {
  if (currentQuestionIndex.value < quizQuestions.value.length - 1) {
    currentQuestionIndex.value++
    selectedAnswer.value = ''
  }
}

const finishQuiz = () => {
  quizScore.value = Math.round((correctAnswers.value / quizQuestions.value.length) * 100)
  quizCompleted.value = true
  
  progressStore.saveQuizResult({
    quizId: `${moduleId.value}-quiz`,
    moduleId: moduleId.value,
    score: quizScore.value,
    answers: answers.value,
    completedAt: new Date(),
    passed: quizScore.value >= 70
  })
}

const resetQuiz = () => {
  loadQuiz()
  selectedAnswer.value = ''
}

const markModuleComplete = () => {
  progressStore.markModuleComplete(moduleId.value)
  router.push('/')
}

const markExerciseComplete = () => {
  if (exercise.value) {
    progressStore.markExerciseComplete(exercise.value.id)
  }
}

const onCommandExecuted = (command: string, output: string) => {
  // Track command execution for exercise
}

watch(moduleId, () => {
  activeTab.value = 'concepts'
  loadQuiz()
}, { immediate: true })
</script>
