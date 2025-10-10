<template>
  <Card :class="cardClasses">
    <template #header>
      <slot name="header">
        <div v-if="title || subtitle" class="qubit-card-header">
          <h3 v-if="title" class="qubit-card-title">{{ title }}</h3>
          <p v-if="subtitle" class="qubit-card-subtitle">{{ subtitle }}</p>
        </div>
      </slot>
    </template>

    <template #content>
      <slot />
    </template>

    <template #footer v-if="$slots.footer">
      <slot name="footer" />
    </template>
  </Card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Card from 'primevue/card'

interface Props {
  title?: string
  subtitle?: string
  hoverable?: boolean
  bordered?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  hoverable: false,
  bordered: true,
})

const cardClasses = computed(() => [
  'qubit-card',
  'qubit-component',
  {
    'qubit-hover-lift': props.hoverable,
    'qubit-card--bordered': props.bordered,
  },
])
</script>

<style scoped>
.qubit-card {
  border-radius: var(--qubit-radius-lg);
  box-shadow: var(--qubit-shadow-md);
}

.qubit-card--bordered {
  border: 1px solid #e9ecef;
}

.qubit-card-header {
  padding: var(--qubit-space-lg);
  border-bottom: 1px solid #e9ecef;
}

.qubit-card-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #212529;
}

.qubit-card-subtitle {
  margin: var(--qubit-space-xs) 0 0;
  font-size: 0.875rem;
  color: #6c757d;
}
</style>
