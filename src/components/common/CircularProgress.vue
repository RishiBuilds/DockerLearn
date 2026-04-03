<template>
  <div class="circular-progress relative inline-flex items-center justify-center">
    <svg :width="size" :height="size" class="transform -rotate-90">
      <!-- Track -->
      <circle
        :cx="center"
        :cy="center"
        :r="radius"
        fill="none"
        :stroke="trackColor"
        :stroke-width="strokeWidth"
        class="opacity-20"
      />
      <!-- Progress -->
      <circle
        :cx="center"
        :cy="center"
        :r="radius"
        fill="none"
        :stroke-width="strokeWidth"
        stroke-linecap="round"
        class="progress-ring"
        :style="{
          strokeDasharray: circumference,
          strokeDashoffset: dashOffset,
          stroke: 'url(#gradient-' + uniqueId + ')',
          '--circumference': circumference,
          '--dash-offset': dashOffset,
        }"
      />
      <!-- Gradient Definition -->
      <defs>
        <linearGradient :id="'gradient-' + uniqueId" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" :stop-color="gradientStart" />
          <stop offset="100%" :stop-color="gradientEnd" />
        </linearGradient>
      </defs>
    </svg>
    <!-- Center Content -->
    <div class="absolute inset-0 flex flex-col items-center justify-center">
      <span class="font-bold tabular-nums" :class="valueClasses" :style="{ fontSize: valueFontSize }">
        {{ displayValue }}%
      </span>
      <span v-if="label" class="text-gray-500 dark:text-gray-400 mt-0.5" :style="{ fontSize: labelFontSize }">
        {{ label }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

interface Props {
  percentage: number
  size?: number
  strokeWidth?: number
  color?: 'blue' | 'green' | 'purple' | 'cyan'
  label?: string
  showValue?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  percentage: 0,
  size: 120,
  strokeWidth: 8,
  color: 'blue',
  showValue: true,
})

const uniqueId = ref(Math.random().toString(36).substring(2, 8))

const center = computed(() => props.size / 2)
const radius = computed(() => (props.size - props.strokeWidth) / 2)
const circumference = computed(() => 2 * Math.PI * radius.value)
const dashOffset = computed(() => circumference.value - (circumference.value * Math.min(props.percentage, 100)) / 100)

const displayValue = computed(() => Math.round(props.percentage))

const trackColor = computed(() => {
  const colors = {
    blue: 'rgba(36, 150, 237, 0.15)',
    green: 'rgba(16, 185, 129, 0.15)',
    purple: 'rgba(139, 92, 246, 0.15)',
    cyan: 'rgba(6, 182, 212, 0.15)',
  }
  return colors[props.color]
})

const gradientStart = computed(() => {
  const colors = {
    blue: '#2496ED',
    green: '#10b981',
    purple: '#8b5cf6',
    cyan: '#06b6d4',
  }
  return colors[props.color]
})

const gradientEnd = computed(() => {
  const colors = {
    blue: '#06b6d4',
    green: '#34d399',
    purple: '#a78bfa',
    cyan: '#22d3ee',
  }
  return colors[props.color]
})

const valueClasses = computed(() => {
  const colors = {
    blue: 'text-docker-blue',
    green: 'text-accent-emerald',
    purple: 'text-accent-purple',
    cyan: 'text-accent-cyan',
  }
  return colors[props.color]
})

const valueFontSize = computed(() => `${props.size * 0.22}px`)
const labelFontSize = computed(() => `${Math.max(props.size * 0.1, 10)}px`)
</script>

<style scoped>
.progress-ring {
  transition: stroke-dashoffset 1s ease-out;
  filter: drop-shadow(0 0 6px currentColor);
}
</style>
