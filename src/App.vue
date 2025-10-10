<!-- <script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'
import TheWelcome from './components/TheWelcome.vue'
</script>

<template>
  <header>
    <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You did it!" />
    </div>
  </header>

  <main>
    <TheWelcome />
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style> -->

<template>
  <div class="showcase">
    <header class="showcase-header">
      <h1>QComponents Library</h1>
      <p>Qubit Solutions Standardized Component Library</p>
      <span class="version-badge">v{{ version }}</span>
    </header>

    <nav class="showcase-nav">
      <button
        v-for="view in views"
        :key="view.id"
        :class="{ active: currentView === view.id }"
        @click="currentView = view.id"
      >
        {{ view.label }}
      </button>
    </nav>

    <main class="showcase-content">
      <ButtonExamples v-if="currentView === 'buttons'" />
      <CardExamples v-if="currentView === 'cards'" />
      <AllComponents v-if="currentView === 'all'" />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ButtonExamples from './examples/ButtonExamples.vue'
import CardExamples from './examples/CardExamples.vue'
import AllComponents from './examples/AllComponents.vue'

const version = '0.1.0'
const currentView = ref('all')

const views = [
  { id: 'all', label: 'All Components' },
  { id: 'buttons', label: 'Buttons' },
  { id: 'cards', label: 'Cards' },
]
</script>

<style scoped>
.showcase {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.showcase-header {
  background: white;
  padding: 2rem;
  text-align: center;
  box-shadow: var(--qubit-shadow-md);
  border-bottom: 3px solid var(--qubit-primary);
  position: relative;
}

.showcase-header h1 {
  margin: 0;
  font-size: 2.5rem;
  color: var(--qubit-primary);
  font-weight: 700;
}

.showcase-header p {
  margin: 0.5rem 0 0;
  color: #6c757d;
  font-size: 1.125rem;
}

.version-badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: var(--qubit-primary);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: var(--qubit-radius-full);
  font-size: 0.875rem;
  font-weight: 600;
}

.showcase-nav {
  background: white;
  padding: 1rem;
  display: flex;
  gap: 0.5rem;
  justify-content: center;
  box-shadow: var(--qubit-shadow-sm);
}

.showcase-nav button {
  padding: 0.625rem 1.25rem;
  border: 2px solid #e9ecef;
  background: white;
  color: #495057;
  cursor: pointer;
  border-radius: var(--qubit-radius-md);
  font-weight: 600;
  transition: all 0.2s ease;
}

.showcase-nav button:hover {
  border-color: var(--qubit-primary);
  color: var(--qubit-primary);
  transform: translateY(-2px);
}

.showcase-nav button.active {
  background: var(--qubit-primary);
  color: white;
  border-color: var(--qubit-primary);
}

.showcase-content {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
}
</style>
