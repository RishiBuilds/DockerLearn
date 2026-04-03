<template>
  <div :class="cardClasses">
    <div v-if="$slots.header || title" class="px-6 py-4 border-b border-gray-200/10 dark:border-white/5">
      <slot name="header">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">{{ title }}</h3>
        <p v-if="subtitle" class="mt-1 text-sm text-gray-500 dark:text-gray-400">{{ subtitle }}</p>
      </slot>
    </div>
    <div :class="bodyClasses">
      <slot />
    </div>
    <div v-if="$slots.footer" class="px-6 py-4 border-t border-gray-200/10 dark:border-white/5">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  title?: string
  subtitle?: string
  padding?: 'none' | 'sm' | 'md' | 'lg'
  shadow?: 'none' | 'sm' | 'md' | 'lg'
  hover?: boolean
  glow?: boolean
  gradient?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  padding: 'md',
  shadow: 'md',
  hover: false,
  glow: false,
  gradient: false,
})

const cardClasses = computed(() => {
  const baseClasses = 'rounded-2xl overflow-hidden transition-all duration-300'
  
  const bgClasses = props.gradient
    ? 'bg-gradient-to-br from-white to-gray-50 dark:from-docker-navy-mid dark:to-docker-navy-light border border-white/10 dark:border-white/[0.04]'
    : 'bg-white dark:bg-docker-navy-mid border border-gray-200/60 dark:border-white/[0.04]'
  
  const shadowClasses = {
    none: '',
    sm: 'shadow-sm dark:shadow-card-dark',
    md: 'shadow-card dark:shadow-card-dark',
    lg: 'shadow-lg dark:shadow-card-dark'
  }
  
  const hoverClasses = props.hover 
    ? 'hover:shadow-card-hover dark:hover:shadow-card-dark-hover hover:-translate-y-1 cursor-pointer hover:border-docker-blue/20 dark:hover:border-docker-blue/15' 
    : ''
  
  const glowClasses = props.glow ? 'shadow-glow-blue' : ''
  
  return [baseClasses, bgClasses, shadowClasses[props.shadow], hoverClasses, glowClasses].join(' ')
})

const bodyClasses = computed(() => {
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  }
  
  return paddingClasses[props.padding]
})
</script>
