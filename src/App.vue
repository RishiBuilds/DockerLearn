<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { Container, BarChart3, Moon, Sun, Github } from 'lucide-vue-next'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
</script>

<template>
  <div class="min-h-screen transition-colors duration-300" :class="userStore.isDarkMode ? 'bg-docker-navy' : 'bg-gray-50'">
    <!-- Navigation -->
    <nav class="sticky top-0 z-50 border-b transition-colors duration-300"
         :class="userStore.isDarkMode 
           ? 'bg-docker-navy/80 backdrop-blur-xl border-white/[0.04]' 
           : 'bg-white/80 backdrop-blur-xl border-gray-200/60 shadow-sm'"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <RouterLink to="/" class="flex items-center gap-2.5 group">
            <div class="w-9 h-9 bg-gradient-to-br from-docker-blue to-accent-cyan rounded-xl flex items-center justify-center shadow-glow-blue group-hover:shadow-glow-blue-lg transition-shadow duration-300">
              <Container class="w-5 h-5 text-white" />
            </div>
            <span class="text-xl font-bold tracking-tight" :class="userStore.isDarkMode ? 'text-white' : 'text-gray-900'">
              Docker<span class="gradient-text">Learn</span>
            </span>
          </RouterLink>

          <!-- Nav Links -->
          <div class="flex items-center gap-1">
            <RouterLink 
              to="/" 
              class="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
              :class="$route.path === '/' 
                ? 'bg-docker-blue/10 text-docker-blue dark:bg-docker-blue/15' 
                : (userStore.isDarkMode ? 'text-gray-400 hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100')"
            >
              Home
            </RouterLink>
            <RouterLink 
              to="/progress" 
              class="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-1.5"
              :class="$route.path === '/progress' 
                ? 'bg-docker-blue/10 text-docker-blue dark:bg-docker-blue/15' 
                : (userStore.isDarkMode ? 'text-gray-400 hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100')"
            >
              <BarChart3 class="w-4 h-4" />
              Progress
            </RouterLink>
            
            <!-- Theme Toggle -->
            <button 
              @click="userStore.toggleTheme()"
              class="ml-2 p-2.5 rounded-xl transition-all duration-200"
              :class="userStore.isDarkMode 
                ? 'text-gray-400 hover:text-amber-400 hover:bg-white/5' 
                : 'text-gray-500 hover:text-amber-500 hover:bg-gray-100'"
            >
              <Sun v-if="userStore.isDarkMode" class="w-[18px] h-[18px]" />
              <Moon v-else class="w-[18px] h-[18px]" />
            </button>
          </div>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main>
      <RouterView />
    </main>

    <!-- Footer -->
    <footer class="border-t transition-colors duration-300"
            :class="userStore.isDarkMode 
              ? 'bg-docker-navy-light/50 border-white/[0.04]' 
              : 'bg-white border-gray-200/60'"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div class="flex flex-col md:flex-row items-center justify-between gap-6">
          <!-- Brand -->
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-gradient-to-br from-docker-blue to-accent-cyan rounded-lg flex items-center justify-center">
              <Container class="w-4 h-4 text-white" />
            </div>
            <div>
              <span class="font-semibold" :class="userStore.isDarkMode ? 'text-white' : 'text-gray-900'">
                DockerLearn
              </span>
              <p class="text-xs" :class="userStore.isDarkMode ? 'text-gray-500' : 'text-gray-400'">
                Learn Docker by doing
              </p>
            </div>
          </div>

          <!-- Center -->
          <div class="flex items-center gap-6">
            <RouterLink to="/" class="text-sm transition-colors" :class="userStore.isDarkMode ? 'text-gray-500 hover:text-docker-blue' : 'text-gray-500 hover:text-docker-blue'">
              Home
            </RouterLink>
            <RouterLink to="/progress" class="text-sm transition-colors" :class="userStore.isDarkMode ? 'text-gray-500 hover:text-docker-blue' : 'text-gray-500 hover:text-docker-blue'">
              Progress
            </RouterLink>
            <a href="https://docs.docker.com" target="_blank" class="text-sm transition-colors" :class="userStore.isDarkMode ? 'text-gray-500 hover:text-docker-blue' : 'text-gray-500 hover:text-docker-blue'">
              Docker Docs
            </a>
          </div>

          <!-- Right -->
          <div class="flex items-center gap-3">
            <span class="text-xs" :class="userStore.isDarkMode ? 'text-gray-600' : 'text-gray-400'">
              Built with Vue 3 + TypeScript
            </span>
            <a href="https://github.com" target="_blank" class="p-2 rounded-lg transition-colors" :class="userStore.isDarkMode ? 'text-gray-600 hover:text-gray-400 hover:bg-white/5' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'">
              <Github class="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style>
@tailwind base;
@tailwind components;
@tailwind utilities;
</style>
