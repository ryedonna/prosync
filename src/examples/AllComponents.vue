<template>
  <div class="all-components">
    <section class="intro-section">
      <Card title="Welcome to QComponents" subtitle="Qubit Solutions Component Library">
        <p>
          This is a standardized component library for all Qubit Solutions projects. It ensures
          consistent design, behavior, and user experience across all 11 websites.
        </p>
        <p><strong>Features:</strong></p>
        <ul>
          <li>✅ Standardized Qubit theme and colors</li>
          <li>✅ Consistent component behavior</li>
          <li>✅ Built-in validation and formatting utilities</li>
          <li>✅ TypeScript support</li>
          <li>✅ Responsive and accessible</li>
        </ul>
        <template #footer>
          <Button label="View Documentation" icon="pi pi-book" severity="primary" />
        </template>
      </Card>
    </section>

    <section class="demo-section">
      <h2>Quick Demo</h2>

      <div class="demo-grid">
        <Card title="Button Showcase" :hoverable="true">
          <div style="display: flex; flex-direction: column; gap: 0.75rem">
            <Button label="Primary Button" />
            <Button label="Success Button" severity="success" icon="pi pi-check" />
            <Button label="Outlined Button" variant="outlined" />
            <Button label="Loading..." :loading="true" />
          </div>
        </Card>

        <Card title="Utilities Demo" :hoverable="true">
          <div style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.875rem">
            <div><strong>Date:</strong> {{ formattedDate }}</div>
            <div><strong>Currency:</strong> {{ formattedCurrency }}</div>
            <div><strong>Phone:</strong> {{ formattedPhone }}</div>
            <div><strong>Percentage:</strong> {{ formattedPercentage }}</div>
          </div>
        </Card>

        <Card title="Color Palette" :hoverable="true">
          <div class="color-swatches">
            <div class="swatch" style="background: var(--qubit-primary)">
              <span>Primary</span>
            </div>
            <div class="swatch" style="background: var(--qubit-success)">
              <span>Success</span>
            </div>
            <div class="swatch" style="background: var(--qubit-danger)">
              <span>Danger</span>
            </div>
          </div>
        </Card>
      </div>
    </section>

    <section class="info-section">
      <Card title="Installation">
        <pre><code>npm install github:qubit-solutions/qcomponents#v{{ version }}</code></pre>
      </Card>

      <Card title="Usage" style="margin-top: 1rem">
        <pre><code>import { createApp } from 'vue'
import QComponents from '@qubit/qcomponents'
import '@qubit/qcomponents/dist/style.css'

const app = createApp(App)
app.use(QComponents)
app.mount('#app')</code></pre>
      </Card>
    </section>
  </div>
</template>

<script setup lang="ts">
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { useQubitFormat } from '../composables/useQubitFormat'

const version = '0.1.0'
const { formatDate, formatCurrency, formatPhone, formatPercentage } = useQubitFormat()

const formattedDate = formatDate(new Date())
const formattedCurrency = formatCurrency(1234.56)
const formattedPhone = formatPhone('+60123456789')
const formattedPercentage = formatPercentage(12.34)
</script>

<style scoped>
.all-components {
  padding: 1rem;
}

.intro-section,
.demo-section,
.info-section {
  margin-bottom: 2rem;
}

h2 {
  color: var(--qubit-primary);
  font-size: 2rem;
  margin-bottom: 1.5rem;
  font-weight: 700;
}

.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.color-swatches {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.swatch {
  flex: 1;
  min-width: 100px;
  height: 80px;
  border-radius: var(--qubit-radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  box-shadow: var(--qubit-shadow-md);
}

pre {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 1rem;
  border-radius: var(--qubit-radius-md);
  overflow-x: auto;
  margin: 0;
}

code {
  font-family: 'Courier New', monospace;
  font-size: 0.875rem;
  line-height: 1.6;
}

ul {
  margin: 0.5rem 0;
  padding-left: 1.5rem;
}

li {
  margin: 0.25rem 0;
}
</style>
