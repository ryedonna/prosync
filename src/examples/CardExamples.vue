<template>
  <div class="examples">
    <h2>Card Examples</h2>

    <section class="example-section">
      <h3>Basic Card</h3>
      <Card title="Card Title" subtitle="Card subtitle">
        <p>This is the card content. It can contain any HTML or Vue components.</p>
      </Card>
      <CodeBlock :code="basicCardCode" />
    </section>

    <section class="example-section">
      <h3>Hoverable Card</h3>
      <Card title="Hover Me" subtitle="This card has hover effect" :hoverable="true">
        <p>Hover over this card to see the lift effect.</p>
      </Card>
      <CodeBlock :code="hoverableCardCode" />
    </section>

    <section class="example-section">
      <h3>Card with Footer</h3>
      <Card title="Card with Actions">
        <p>This card has action buttons in the footer.</p>
        <template #footer>
          <div style="display: flex; gap: 0.5rem; justify-content: flex-end">
            <Button label="Cancel" severity="secondary" variant="outlined" size="small" />
            <Button label="Save" severity="primary" size="small" />
          </div>
        </template>
      </Card>
      <CodeBlock :code="footerCardCode" />
    </section>

    <section class="example-section">
      <h3>Card Grid</h3>
      <div class="card-grid">
        <Card title="Card 1" :hoverable="true">
          <p>First card in grid</p>
        </Card>
        <Card title="Card 2" :hoverable="true">
          <p>Second card in grid</p>
        </Card>
        <Card title="Card 3" :hoverable="true">
          <p>Third card in grid</p>
        </Card>
      </div>
      <CodeBlock :code="gridCardCode" />
    </section>
  </div>
</template>

<script setup lang="ts">
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import CodeBlock from './CardBlock.vue'

const basicCardCode = `<Card title="Card Title" subtitle="Card subtitle">
  <p>This is the card content.</p>
</Card>`

const hoverableCardCode = `<Card
  title="Hover Me"
  subtitle="This card has hover effect"
  :hoverable="true"
>
  <p>Hover over this card to see the lift effect.</p>
</Card>`

const footerCardCode = `<Card title="Card with Actions">
  <p>This card has action buttons in the footer.</p>
  <template #footer>
    <div style="display: flex; gap: 0.5rem; justify-content: flex-end;">
      <Button label="Cancel" severity="secondary" />
      <Button label="Save" severity="primary" />
    </div>
  </template>
</Card>`

const gridCardCode = `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem;">
  <Card title="Card 1" :hoverable="true">
    <p>First card in grid</p>
  </Card>
  <Card title="Card 2" :hoverable="true">
    <p>Second card in grid</p>
  </Card>
  <Card title="Card 3" :hoverable="true">
    <p>Third card in grid</p>
  </Card>
</div>`
</script>

<style scoped>
.examples {
  padding: 1rem;
}

.example-section {
  margin-bottom: 3rem;
  padding: 2rem;
  background: white;
  border-radius: var(--qubit-radius-lg);
  box-shadow: var(--qubit-shadow-md);
}

.example-section h3 {
  margin: 0 0 1.5rem 0;
  color: var(--qubit-primary);
  font-size: 1.5rem;
  font-weight: 700;
  border-bottom: 2px solid #e9ecef;
  padding-bottom: 0.5rem;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
}
</style>
