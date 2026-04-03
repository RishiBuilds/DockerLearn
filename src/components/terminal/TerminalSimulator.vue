<template>
  <div class="terminal-simulator rounded-2xl overflow-hidden border border-white/[0.06] shadow-lg">
    <!-- Terminal Header -->
    <div class="terminal-header bg-[#1a1b2e] px-4 py-3 flex items-center justify-between border-b border-white/[0.04]">
      <div class="flex items-center gap-2">
        <div class="flex items-center gap-1.5">
          <div class="w-3 h-3 rounded-full bg-[#ff5f57] shadow-[0_0_6px_rgba(255,95,87,0.4)]"></div>
          <div class="w-3 h-3 rounded-full bg-[#febc2e] shadow-[0_0_6px_rgba(254,188,46,0.4)]"></div>
          <div class="w-3 h-3 rounded-full bg-[#28c840] shadow-[0_0_6px_rgba(40,200,64,0.4)]"></div>
        </div>
        <span class="ml-3 text-gray-400 text-xs font-mono tracking-wide">docker-terminal</span>
      </div>
      <div class="flex items-center gap-2">
        <button 
          @click="resetTerminal" 
          class="p-1.5 rounded-lg text-gray-500 hover:text-docker-blue hover:bg-white/5 transition-all"
          title="Reset Terminal"
        >
          <RefreshCw class="w-3.5 h-3.5" />
        </button>
      </div>
    </div>

    <!-- Terminal Output -->
    <div 
      ref="outputRef"
      class="terminal-output p-4 h-80 overflow-y-auto bg-[#0d0e1a] font-mono text-sm leading-relaxed"
    >
      <div class="mb-4 text-gray-500">
        <p class="text-docker-blue/70">╭─ Docker Learning Terminal v1.0</p>
        <p class="text-gray-500">╰─ Type <span class="text-accent-cyan">'help'</span> for available commands or <span class="text-accent-cyan">'docker --help'</span> for Docker commands.</p>
      </div>
      
      <div 
        v-for="entry in currentHistory" 
        :key="entry.id"
        class="mb-1.5"
      >
        <div v-if="entry.type === 'input'" class="flex items-start gap-2">
          <span class="text-accent-emerald font-semibold">❯</span>
          <span class="text-docker-blue-light">~</span>
          <span class="text-gray-200">{{ entry.command }}</span>
        </div>
        <div 
          v-else 
          class="whitespace-pre-wrap pl-6 text-[13px]"
          :class="entry.type === 'error' ? 'text-accent-rose' : 'text-gray-400'"
        >
          {{ entry.output }}
        </div>
      </div>
    </div>

    <!-- Terminal Input -->
    <div class="terminal-input bg-[#12131f] px-4 py-3 flex items-center gap-2 border-t border-white/[0.04]">
      <span class="text-accent-emerald font-semibold font-mono">❯</span>
      <span class="text-docker-blue-light font-mono">~</span>
      <input
        ref="inputRef"
        v-model="currentInput"
        type="text"
        class="flex-1 bg-transparent text-gray-200 outline-none font-mono text-sm placeholder:text-gray-600"
        placeholder="Type a docker command..."
        @keydown.enter="handleSubmit"
        @keydown.up.prevent="handleHistoryUp"
        @keydown.down.prevent="handleHistoryDown"
        @keydown.tab.prevent="handleTab"
        spellcheck="false"
        autocomplete="off"
      />
      <div class="cursor-blink w-[2px] h-4 bg-docker-blue rounded-full"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick, onMounted } from 'vue'
import { RefreshCw } from 'lucide-vue-next'
import { useTerminal } from '@/composables/useTerminal'

const props = defineProps<{
  exerciseId?: string
  expectedCommands?: string[]
}>()

const emit = defineEmits<{
  commandExecuted: [command: string, output: string]
  exerciseProgress: [step: number]
}>()

const { state, currentHistory, executeCommand, resetTerminal, getPreviousCommand, getNextCommand } = useTerminal()

const currentInput = ref('')
const inputRef = ref<HTMLInputElement>()
const outputRef = ref<HTMLDivElement>()

const handleSubmit = () => {
  const command = currentInput.value.trim()
  if (!command) return

  executeCommand(command)
  
  const lastEntry = state.value.history[state.value.history.length - 1]
  if (lastEntry) {
    emit('commandExecuted', command, lastEntry.output)
    
    if (props.expectedCommands) {
      const stepIndex = props.expectedCommands.findIndex(expected => 
        command.toLowerCase().includes(expected.toLowerCase())
      )
      if (stepIndex !== -1) {
        emit('exerciseProgress', stepIndex)
      }
    }
  }
  
  currentInput.value = ''
  scrollToBottom()
}

const handleHistoryUp = () => {
  const prevCommand = getPreviousCommand()
  if (prevCommand) {
    currentInput.value = prevCommand
  }
}

const handleHistoryDown = () => {
  const nextCommand = getNextCommand()
  if (nextCommand) {
    currentInput.value = nextCommand
  } else {
    currentInput.value = ''
  }
}

const handleTab = () => {
  const commands = ['docker', 'docker-compose', 'clear', 'help']
  const input = currentInput.value.toLowerCase()
  
  const match = commands.find(cmd => cmd.startsWith(input))
  if (match && input.length > 0) {
    currentInput.value = match + ' '
  }
}

const scrollToBottom = () => {
  nextTick(() => {
    if (outputRef.value) {
      outputRef.value.scrollTop = outputRef.value.scrollHeight
    }
  })
}

const focusInput = () => {
  inputRef.value?.focus()
}

watch(currentHistory, scrollToBottom, { deep: true })

onMounted(() => {
  focusInput()
})

defineExpose({
  resetTerminal,
  focusInput
})
</script>

<style scoped>
.terminal-output::-webkit-scrollbar {
  width: 4px;
}

.terminal-output::-webkit-scrollbar-track {
  background: transparent;
}

.terminal-output::-webkit-scrollbar-thumb {
  background: rgba(36, 150, 237, 0.2);
  border-radius: 4px;
}

.terminal-output::-webkit-scrollbar-thumb:hover {
  background: rgba(36, 150, 237, 0.4);
}

.cursor-blink {
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
</style>
