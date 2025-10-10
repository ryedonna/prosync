<template>
  <Button
    :label="label"
    :icon="icon"
    :iconPos="iconPos"
    :severity="severity"
    :size="size"
    :loading="loading"
    :disabled="disabled"
    :outlined="variant === 'outlined'"
    :text="variant === 'text'"
    :raised="raised"
    :rounded="rounded"
    :class="buttonClasses"
    v-bind="$attrs"
    @click="handleClick"
  >
    <slot />
  </Button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Button from 'primevue/button'

interface Props {
  label?: string
  icon?: string
  iconPos?: 'left' | 'right' | 'top' | 'bottom'
  severity?:
    | 'primary'
    | 'secondary'
    | 'success'
    | 'info'
    | 'warning'
    | 'danger'
    | 'help'
    | 'contrast'
  size?: 'small' | 'large'
  variant?: 'solid' | 'outlined' | 'text'
  loading?: boolean
  disabled?: boolean
  fullWidth?: boolean
  raised?: boolean
  rounded?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  iconPos: 'left',
  severity: 'primary',
  variant: 'solid',
  loading: false,
  disabled: false,
  fullWidth: false,
  raised: false,
  rounded: false,
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const buttonClasses = computed(() => [
  'qubit-button',
  'qubit-component',
  {
    'qubit-button--full-width': props.fullWidth,
    'qubit-button--raised': props.raised,
    'qubit-button--rounded': props.rounded,
    'qubit-disabled': props.disabled || props.loading,
    'qubit-hover-lift': !props.disabled && !props.loading,
  },
])

const handleClick = (event: MouseEvent) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>

<style scoped>
.qubit-button {
  font-weight: 600;
  letter-spacing: 0.3px;
  transition: all 0.2s ease;
}

.qubit-button--full-width {
  width: 100%;
}

.qubit-button--raised {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.qubit-button--rounded {
  border-radius: 2rem !important;
}

.qubit-button.qubit-hover-lift:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.qubit-button.qubit-hover-lift:active {
  transform: translateY(0);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>

<!-- <template>
  <Button
    :label="label"
    :icon="icon"
    :severity="severity"
    :size="size"
    :loading="loading"
    :disabled="disabled"
    :outlined="variant === 'outlined'"
    :text="variant === 'text'"
    :class="buttonClasses"
    v-bind="$attrs"
    @click="handleClick"
  >
    <slot />
  </Button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Button from 'primevue/button'

interface Props {
  label?: string
  icon?: string
  severity?:
    | 'primary'
    | 'secondary'
    | 'success'
    | 'info'
    | 'warning'
    | 'danger'
    | 'help'
    | 'contrast'
  size?: 'small' | 'large'
  variant?: 'solid' | 'outlined' | 'text'
  loading?: boolean
  disabled?: boolean
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  severity: 'primary',
  variant: 'solid',
  loading: false,
  disabled: false,
  fullWidth: false,
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const buttonClasses = computed(() => [
  'qubit-button',
  'qubit-component',
  'qubit-hover-lift',
  {
    'qubit-button--full-width': props.fullWidth,
    'qubit-disabled': props.disabled || props.loading,
  },
])

const handleClick = (event: MouseEvent) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>

<style scoped>
.qubit-button {
  font-weight: 600;
  letter-spacing: 0.3px;
  border-radius: var(--qubit-radius-md);
  min-height: 42px;
  padding: var(--qubit-space-sm) var(--qubit-space-lg);
}

.qubit-button--full-width {
  width: 100%;
}

.qubit-button:not(.qubit-disabled):hover {
  transform: translateY(-1px);
}

.qubit-button:not(.qubit-disabled):active {
  transform: translateY(0);
}
</style> -->
