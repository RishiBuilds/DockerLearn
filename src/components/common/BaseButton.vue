<template>
  <button
    :class="buttonClasses"
    :disabled="disabled || loading"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="mr-2 animate-spin">
      <svg class="h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
    </span>
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  block?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  block: false
})

defineEmits<{
  click: [event: MouseEvent]
}>()

const buttonClasses = computed(() => {
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-[0.97] cursor-pointer'
  
  const variantClasses = {
    primary: 'bg-gradient-to-r from-docker-blue to-accent-cyan text-white shadow-glow-blue hover:shadow-glow-blue-lg hover:brightness-110 focus:ring-docker-blue dark:focus:ring-offset-docker-navy',
    secondary: 'bg-gray-700 hover:bg-gray-600 text-white focus:ring-gray-500 dark:focus:ring-offset-docker-navy',
    success: 'bg-gradient-to-r from-accent-emerald to-emerald-400 text-white shadow-sm hover:shadow-glow-cyan focus:ring-emerald-500 dark:focus:ring-offset-docker-navy',
    danger: 'bg-gradient-to-r from-accent-rose to-rose-400 text-white hover:brightness-110 focus:ring-rose-500 dark:focus:ring-offset-docker-navy',
    outline: 'border-2 border-docker-blue/40 text-docker-blue hover:bg-docker-blue/10 hover:border-docker-blue/70 focus:ring-docker-blue dark:focus:ring-offset-docker-navy dark:border-docker-blue/30 dark:hover:bg-docker-blue/10',
    ghost: 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5 focus:ring-gray-500 dark:focus:ring-offset-docker-navy'
  }
  
  const sizeClasses = {
    sm: 'px-3.5 py-1.5 text-sm gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-7 py-3.5 text-base gap-2.5'
  }
  
  const stateClasses = (props.disabled || props.loading) ? 'opacity-50 cursor-not-allowed !active:scale-100' : ''
  const blockClass = props.block ? 'w-full' : ''
  
  return [
    baseClasses,
    variantClasses[props.variant],
    sizeClasses[props.size],
    stateClasses,
    blockClass
  ].join(' ')
})
</script>
