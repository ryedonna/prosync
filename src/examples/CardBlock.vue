<template>
  <div class="code-block">
    <button class="copy-button" @click="copyCode" :class="{ copied }">
      <i :class="copied ? 'pi pi-check' : 'pi pi-copy'"></i>
      {{ copied ? 'Copied!' : 'Copy' }}
    </button>
    <pre><code>{{ code }}</code></pre>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  code: string
}

const props = defineProps<Props>()
const copied = ref(false)

const copyCode = async () => {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch (err) {
    console.error('Failed to copy:', err)
  }
}
</script>

<style scoped>
.code-block {
  position: relative;
  margin-top: 1rem;
}

.copy-button {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: #444;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: var(--qubit-radius-sm);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  transition: all 0.2s ease;
  z-index: 10;
}

.copy-button:hover {
  background: #555;
}

.copy-button.copied {
  background: var(--qubit-success);
}

pre {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 1.5rem;
  border-radius: var(--qubit-radius-md);
  overflow-x: auto;
  margin: 0;
}

code {
  font-family: 'Courier New', monospace;
  font-size: 0.875rem;
  line-height: 1.6;
}
</style>
