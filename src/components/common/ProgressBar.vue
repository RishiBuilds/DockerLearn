<template>
  <div class="w-full">
    <div v-if="showLabel" class="flex justify-between mb-2">
      <span class="text-sm font-medium text-gray-600 dark:text-gray-400">{{ label }}</span>
      <span class="text-sm font-semibold" :class="colorTextClass">{{ percentage }}%</span>
    </div>
    <div class="w-full rounded-full overflow-hidden" :class="[trackClasses, sizeClasses]">
      <div
        class="rounded-full transition-all duration-700 ease-out relative"
        :class="[fillClasses]"
        :style="{ width: `${Math.min(percentage, 100)}%` }"
      >
        <div v-if="percentage > 0" class="absolute inset-0 rounded-full overflow-hidden">
          <div class="shimmer-effect absolute inset-0"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  percentage: number
  label?: string
  showLabel?: boolean
  size?: 'sm' | 'md' | 'lg'
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'cyan'
  animated?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  percentage: 0,
  showLabel: true,
  size: 'md',
  color: 'blue',
  animated: false
})

const sizeClasses = computed(() => {
  const sizes = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4'
  }
  return sizes[props.size]
})

const trackClasses = computed(() => {
  return 'bg-gray-200/60 dark:bg-white/[0.06]'
})

const fillClasses = computed(() => {
  const colors = {
    blue: 'bg-gradient-to-r from-docker-blue to-accent-cyan h-full',
    green: 'bg-gradient-to-r from-accent-emerald to-emerald-400 h-full',
    yellow: 'bg-gradient-to-r from-accent-amber to-amber-400 h-full',
    red: 'bg-gradient-to-r from-accent-rose to-rose-400 h-full',
    purple: 'bg-gradient-to-r from-accent-purple to-violet-400 h-full',
    cyan: 'bg-gradient-to-r from-accent-cyan to-cyan-300 h-full',
  }
  return colors[props.color]
})

const colorTextClass = computed(() => {
  const colors = {
    blue: 'text-docker-blue',
    green: 'text-accent-emerald',
    yellow: 'text-accent-amber',
    red: 'text-accent-rose',
    purple: 'text-accent-purple',
    cyan: 'text-accent-cyan',
  }
  return colors[props.color]
})
</script>

<style scoped>
.shimmer-effect {
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.2) 50%,
    transparent 100%
  );
  background-size: 200% 100%;
  animation: shimmer 2s ease-in-out infinite;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>
