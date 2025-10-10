// import './assets/main.css'

// import { createApp } from 'vue'
// import App from './App.vue'

// createApp(App).mount('#app')

import { createApp } from 'vue'
import App from './App.vue'
import QComponents from './index'
import 'primeicons/primeicons.css'

const app = createApp(App)
app.use(QComponents)
app.mount('#app')
