import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// Import user store to initialize theme
import { useUserStore } from './stores/user'

const app = createApp(App)

app.use(createPinia())

// Initialize user store for theme
const userStore = useUserStore()
userStore.setTheme(userStore.preferences.theme)

app.use(router)

app.mount('#app')
