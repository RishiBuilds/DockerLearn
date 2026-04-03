<template>
  <div class="home-view">
    <!-- Hero Section -->
    <section class="relative overflow-hidden py-20 md:py-28 px-4">
      <!-- Background Effects -->
      <div class="absolute inset-0 bg-hero-pattern dark:bg-hero-pattern pointer-events-none"></div>
      <div class="absolute top-20 left-10 w-72 h-72 bg-docker-blue/5 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute bottom-10 right-10 w-96 h-96 bg-accent-cyan/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <!-- Dot Pattern -->
      <div class="absolute inset-0 dot-pattern opacity-30 dark:opacity-20 pointer-events-none"></div>

      <div class="max-w-4xl mx-auto text-center relative z-10">
        <!-- Badge -->
        <div class="animate-fade-in-up inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8 border"
             :class="isDark 
               ? 'bg-docker-blue/10 border-docker-blue/20 text-docker-blue-light' 
               : 'bg-docker-blue/5 border-docker-blue/15 text-docker-blue'"
        >
          <Sparkles class="w-4 h-4" />
          Interactive Learning Platform
        </div>

        <!-- Headline -->
        <h1 class="animate-fade-in-up delay-100 text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] mb-6"
            :class="isDark ? 'text-white' : 'text-gray-900'"
        >
          Learn Docker with
          <span class="gradient-text-vivid"> Hands-On</span>
          <br class="hidden sm:block">Practice
        </h1>

        <!-- Subtitle -->
        <p class="animate-fade-in-up delay-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
           :class="isDark ? 'text-gray-400' : 'text-gray-600'"
        >
          Master Docker fundamentals through interactive exercises, terminal simulations, and real-world scenarios. No setup required — learn entirely in your browser.
        </p>

        <!-- CTAs -->
        <div class="animate-fade-in-up delay-300 flex flex-col sm:flex-row gap-4 justify-center">
          <RouterLink to="/modules/module-01-intro">
            <BaseButton size="lg">
              Start Learning
              <ArrowRight class="w-5 h-5" />
            </BaseButton>
          </RouterLink>
          <RouterLink to="/progress">
            <BaseButton variant="outline" size="lg">
              <BarChart3 class="w-5 h-5" />
              View Progress
            </BaseButton>
          </RouterLink>
        </div>

        <!-- Stats Bar -->
        <div class="animate-fade-in-up delay-400 mt-14 flex flex-wrap items-center justify-center gap-8 md:gap-12">
          <div class="text-center" v-for="stat in heroStats" :key="stat.label">
            <div class="text-2xl md:text-3xl font-bold" :class="isDark ? 'text-white' : 'text-gray-900'">
              {{ stat.value }}
            </div>
            <div class="text-xs font-medium mt-1" :class="isDark ? 'text-gray-500' : 'text-gray-400'">
              {{ stat.label }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-20 px-4 relative">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-14">
          <h2 class="text-3xl md:text-4xl font-bold mb-4" :class="isDark ? 'text-white' : 'text-gray-900'">
            What You'll Learn
          </h2>
          <p class="text-lg max-w-2xl mx-auto" :class="isDark ? 'text-gray-400' : 'text-gray-600'">
            Everything you need to go from Docker beginner to proficient, all in your browser.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <BaseCard 
            v-for="(feature, index) in features" 
            :key="feature.title" 
            hover
            gradient
            padding="none"
            class="animate-fade-in-up"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="p-7">
              <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                   :class="isDark 
                     ? 'bg-gradient-to-br from-docker-blue/20 to-accent-cyan/10' 
                     : 'bg-gradient-to-br from-docker-blue/10 to-accent-cyan/5'"
              >
                <component :is="feature.icon" class="w-6 h-6 text-docker-blue" />
              </div>
              <h3 class="text-lg font-semibold mb-2" :class="isDark ? 'text-white' : 'text-gray-900'">
                {{ feature.title }}
              </h3>
              <p class="text-sm leading-relaxed" :class="isDark ? 'text-gray-400' : 'text-gray-600'">
                {{ feature.description }}
              </p>
            </div>
          </BaseCard>
        </div>
      </div>
    </section>

    <!-- Modules Preview -->
    <section class="py-20 px-4">
      <div class="max-w-4xl mx-auto">
        <div class="flex items-center justify-between mb-10">
          <div>
            <h2 class="text-3xl font-bold mb-2" :class="isDark ? 'text-white' : 'text-gray-900'">
              Learning Modules
            </h2>
            <p class="text-sm" :class="isDark ? 'text-gray-500' : 'text-gray-400'">
              5 modules · ~2 hours total
            </p>
          </div>
        </div>

        <div class="space-y-3">
          <RouterLink 
            v-for="(module, index) in modules" 
            :key="module.id"
            :to="`/modules/${module.id}`"
            class="block"
          >
            <div 
              class="group relative rounded-2xl p-5 transition-all duration-300 border animate-fade-in-up"
              :class="isDark 
                ? 'bg-docker-navy-mid/60 border-white/[0.04] hover:border-docker-blue/20 hover:bg-docker-navy-mid' 
                : 'bg-white border-gray-200/60 hover:border-docker-blue/30 hover:shadow-card'"
              :style="{ animationDelay: `${index * 0.08}s` }"
            >
              <!-- Gradient left accent -->
              <div class="absolute left-0 top-4 bottom-4 w-1 rounded-full bg-gradient-to-b from-docker-blue to-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div class="flex items-center gap-4 pl-2">
                <div class="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-sm font-bold"
                     :class="progressStore.isModuleComplete(module.id) 
                       ? 'bg-accent-emerald/15 text-accent-emerald' 
                       : (isDark ? 'bg-docker-blue/10 text-docker-blue' : 'bg-docker-blue/8 text-docker-blue')"
                >
                  <CheckCircle v-if="progressStore.isModuleComplete(module.id)" class="w-5 h-5" />
                  <span v-else>{{ module.order }}</span>
                </div>

                <div class="flex-1 min-w-0">
                  <h3 class="font-semibold" :class="isDark ? 'text-white' : 'text-gray-900'">
                    {{ module.title }}
                  </h3>
                  <p class="text-sm truncate" :class="isDark ? 'text-gray-500' : 'text-gray-500'">
                    {{ module.description }}
                  </p>
                </div>

                <div class="flex items-center gap-4 flex-shrink-0">
                  <span class="text-xs font-medium flex items-center gap-1.5 px-2.5 py-1 rounded-lg"
                        :class="isDark ? 'text-gray-500 bg-white/[0.03]' : 'text-gray-400 bg-gray-50'"
                  >
                    <Clock class="w-3.5 h-3.5" />
                    {{ module.estimatedTime }}m
                  </span>
                  <ChevronRight class="w-4 h-4 text-gray-400 group-hover:text-docker-blue group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Progress Summary -->
    <section v-if="progressStore.overallProgress > 0" class="py-20 px-4">
      <div class="max-w-4xl mx-auto">
        <BaseCard gradient>
          <div class="flex flex-col md:flex-row items-center gap-8">
            <CircularProgress 
              :percentage="progressStore.overallProgress" 
              :size="140"
              :stroke-width="10"
              color="blue"
              label="Complete"
            />
            
            <div class="flex-1 w-full">
              <h2 class="text-2xl font-bold mb-6" :class="isDark ? 'text-white' : 'text-gray-900'">
                Your Progress
              </h2>
              <div class="grid grid-cols-3 gap-4">
                <div class="text-center p-4 rounded-xl" :class="isDark ? 'bg-white/[0.03]' : 'bg-gray-50'">
                  <div class="text-2xl font-bold text-accent-emerald">{{ progressStore.completedModules.length }}</div>
                  <div class="text-xs font-medium mt-1" :class="isDark ? 'text-gray-500' : 'text-gray-400'">Modules</div>
                </div>
                <div class="text-center p-4 rounded-xl" :class="isDark ? 'bg-white/[0.03]' : 'bg-gray-50'">
                  <div class="text-2xl font-bold text-docker-blue">{{ progressStore.completedExercises.length }}</div>
                  <div class="text-xs font-medium mt-1" :class="isDark ? 'text-gray-500' : 'text-gray-400'">Exercises</div>
                </div>
                <div class="text-center p-4 rounded-xl" :class="isDark ? 'bg-white/[0.03]' : 'bg-gray-50'">
                  <div class="text-2xl font-bold text-accent-amber">{{ progressStore.quizResults.length }}</div>
                  <div class="text-xs font-medium mt-1" :class="isDark ? 'text-gray-500' : 'text-gray-400'">Quizzes</div>
                </div>
              </div>
            </div>
          </div>
        </BaseCard>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Sparkles, ArrowRight, BarChart3, Terminal, Layers, Container, CheckCircle, ChevronRight, Clock } from 'lucide-vue-next'
import { useProgressStore } from '@/stores/progress'
import { useUserStore } from '@/stores/user'
import { modules } from '@/data/modules'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseCard from '@/components/common/BaseCard.vue'
import CircularProgress from '@/components/common/CircularProgress.vue'

const progressStore = useProgressStore()
const userStore = useUserStore()
const isDark = computed(() => userStore.isDarkMode)

const heroStats = [
  { value: '5', label: 'Modules' },
  { value: '3', label: 'Exercises' },
  { value: '25', label: 'Quiz Questions' },
  { value: '~2h', label: 'Total Time' },
]

const features = [
  {
    title: 'Interactive Terminal',
    description: 'Practice Docker commands in a realistic terminal simulator with auto-completion and command history.',
    icon: Terminal
  },
  {
    title: 'Visual Learning',
    description: 'Understand concepts through interactive diagrams showing Docker architecture and workflows.',
    icon: Layers
  },
  {
    title: 'Hands-On Exercises',
    description: 'Complete real-world scenarios like building images and deploying multi-container apps.',
    icon: Container
  }
]
</script>
