<!-- <template>
  <div class="examples">
    <h2>Button Examples</h2>

    <section class="example-section">
      <h3>Severities</h3>
      <div class="example-row">
        <Button label="Primary" severity="primary" />
        <Button label="Secondary" severity="secondary" />
        <Button label="Success" severity="success" />
        <Button label="Info" severity="info" />
        <Button label="Warning" severity="warning" />
        <Button label="Danger" severity="danger" />
      </div>
      <CodeBlock :code="severitiesCode" />
    </section>

    <section class="example-section">
      <h3>Variants</h3>
      <div class="example-row">
        <Button label="Solid" variant="solid" />
        <Button label="Outlined" variant="outlined" />
        <Button label="Text" variant="text" />
      </div>
      <CodeBlock :code="variantsCode" />
    </section>

    <section class="example-section">
      <h3>With Icons</h3>
      <div class="example-row">
        <Button label="Save" icon="pi pi-check" />
        <Button label="Delete" icon="pi pi-trash" severity="danger" />
        <Button label="Edit" icon="pi pi-pencil" severity="info" />
        <Button icon="pi pi-search" />
      </div>
      <CodeBlock :code="iconsCode" />
    </section>

    <section class="example-section">
      <h3>States</h3>
      <div class="example-row">
        <Button label="Normal" />
        <Button label="Loading" :loading="true" />
        <Button label="Disabled" :disabled="true" />
      </div>
      <CodeBlock :code="statesCode" />
    </section>

    <section class="example-section">
      <h3>Sizes</h3>
      <div class="example-row">
        <Button label="Small" size="small" />
        <Button label="Normal" />
        <Button label="Large" size="large" />
      </div>
      <CodeBlock :code="sizesCode" />
    </section>

    <section class="example-section">
      <h3>Full Width</h3>
      <Button label="Full Width Button" :full-width="true" />
      <CodeBlock :code="fullWidthCode" />
    </section>
  </div>
</template>

<script setup lang="ts">
import { Button } from '../components/Button'
import CodeBlock from './CardBlock.vue'

const severitiesCode = `<Button label="Primary" severity="primary" />
<Button label="Secondary" severity="secondary" />
<Button label="Success" severity="success" />
<Button label="Info" severity="info" />
<Button label="Warning" severity="warning" />
<Button label="Danger" severity="danger" />`

const variantsCode = `<Button label="Solid" variant="solid" />
<Button label="Outlined" variant="outlined" />
<Button label="Text" variant="text" />`

const iconsCode = `<Button label="Save" icon="pi pi-check" />
<Button label="Delete" icon="pi pi-trash" severity="danger" />
<Button label="Edit" icon="pi pi-pencil" severity="info" />
<Button icon="pi pi-search" />`

const statesCode = `<Button label="Normal" />
<Button label="Loading" :loading="true" />
<Button label="Disabled" :disabled="true" />`

const sizesCode = `<Button label="Small" size="small" />
<Button label="Normal" />
<Button label="Large" size="large" />`

const fullWidthCode = `<Button label="Full Width Button" :full-width="true" />`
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

.example-row {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  align-items: center;
}
</style> -->

<template>
  <div class="examples">
    <h1>Button Component - Complete Showcase</h1>

    <!-- Default Buttons -->
    <section class="example-section">
      <h3>Default</h3>
      <div class="example-row">
        <Button label="Submit" />
        <Button label="Disabled" :disabled="true" />
        <Button label="Link" />
      </div>
      <CodeBlock :code="defaultCode" />
    </section>

    <!-- Icons -->
    <section class="example-section">
      <h3>Icons</h3>
      <div class="example-row">
        <Button icon="pi pi-star" />
        <Button icon="pi pi-bookmark" label="Bookmark" />
        <Button icon="pi pi-bookmark" label="Bookmark" />
      </div>
      <CodeBlock :code="iconsCode" />
    </section>

    <!-- Severities -->
    <section class="example-section">
      <h3>Severities</h3>
      <div class="example-row">
        <Button label="Primary" severity="primary" />
        <Button label="Secondary" severity="secondary" />
        <Button label="Success" severity="success" />
        <Button label="Info" severity="info" />
        <Button label="Warn" severity="warning" />
        <Button label="Help" severity="help" />
        <Button label="Danger" severity="danger" />
        <Button label="Contrast" severity="contrast" />
      </div>
      <CodeBlock :code="severitiesCode" />
    </section>

    <!-- Text -->
    <section class="example-section">
      <h3>Text</h3>
      <div class="example-row">
        <Button label="Primary" severity="primary" variant="text" />
        <Button label="Secondary" severity="secondary" variant="text" />
        <Button label="Success" severity="success" variant="text" />
        <Button label="Info" severity="info" variant="text" />
        <Button label="Warn" severity="warning" variant="text" />
        <Button label="Help" severity="help" variant="text" />
        <Button label="Danger" severity="danger" variant="text" />
        <Button label="Plain" variant="text" />
      </div>
      <CodeBlock :code="textCode" />
    </section>

    <!-- Outlined -->
    <section class="example-section">
      <h3>Outlined</h3>
      <div class="example-row">
        <Button label="Primary" severity="primary" variant="outlined" />
        <Button label="Secondary" severity="secondary" variant="outlined" />
        <Button label="Success" severity="success" variant="outlined" />
        <Button label="Info" severity="info" variant="outlined" />
        <Button label="Warn" severity="warning" variant="outlined" />
        <Button label="Help" severity="help" variant="outlined" />
        <Button label="Danger" severity="danger" variant="outlined" />
        <Button label="Contrast" severity="contrast" variant="outlined" />
      </div>
      <CodeBlock :code="outlinedCode" />
    </section>

    <!-- Raised -->
    <section class="example-section">
      <h3>Raised</h3>
      <div class="example-row">
        <Button label="Primary" severity="primary" :raised="true" />
        <Button label="Secondary" severity="secondary" :raised="true" />
        <Button label="Success" severity="success" :raised="true" />
        <Button label="Info" severity="info" :raised="true" />
        <Button label="Warn" severity="warning" :raised="true" />
        <Button label="Help" severity="help" :raised="true" />
        <Button label="Danger" severity="danger" :raised="true" />
        <Button label="Contrast" severity="contrast" :raised="true" />
      </div>
      <CodeBlock :code="raisedCode" />
    </section>

    <!-- Rounded -->
    <section class="example-section">
      <h3>Rounded</h3>
      <div class="example-row">
        <Button label="Primary" severity="primary" :rounded="true" />
        <Button label="Secondary" severity="secondary" :rounded="true" />
        <Button label="Success" severity="success" :rounded="true" />
        <Button label="Info" severity="info" :rounded="true" />
        <Button label="Warn" severity="warning" :rounded="true" />
        <Button label="Help" severity="help" :rounded="true" />
        <Button label="Danger" severity="danger" :rounded="true" />
        <Button label="Contrast" severity="contrast" :rounded="true" />
      </div>
      <CodeBlock :code="roundedCode" />
    </section>

    <!-- Rounded Icons -->
    <section class="example-section">
      <h3>Rounded Icons</h3>
      <div class="example-row">
        <Button icon="pi pi-check" severity="success" :rounded="true" />
        <Button icon="pi pi-bookmark" severity="info" :rounded="true" />
        <Button icon="pi pi-search" severity="primary" :rounded="true" />
        <Button icon="pi pi-user" severity="warning" :rounded="true" />
        <Button icon="pi pi-heart" severity="help" :rounded="true" />
        <Button icon="pi pi-times" severity="danger" :rounded="true" />
      </div>
      <CodeBlock :code="roundedIconsCode" />
    </section>

    <!-- Rounded Text -->
    <section class="example-section">
      <h3>Rounded Text</h3>
      <div class="example-row">
        <Button icon="pi pi-check" severity="success" variant="text" :rounded="true" />
        <Button icon="pi pi-bookmark" severity="info" variant="text" :rounded="true" />
        <Button icon="pi pi-search" severity="primary" variant="text" :rounded="true" />
        <Button icon="pi pi-user" severity="warning" variant="text" :rounded="true" />
        <Button icon="pi pi-bell" severity="help" variant="text" :rounded="true" />
        <Button icon="pi pi-heart" severity="danger" variant="text" :rounded="true" />
        <Button icon="pi pi-times" variant="text" :rounded="true" />
      </div>
      <CodeBlock :code="roundedTextCode" />
    </section>

    <!-- Rounded Outlined -->
    <section class="example-section">
      <h3>Rounded Outlined</h3>
      <div class="example-row">
        <Button icon="pi pi-check" severity="success" variant="outlined" :rounded="true" />
        <Button icon="pi pi-bookmark" severity="info" variant="outlined" :rounded="true" />
        <Button icon="pi pi-search" severity="primary" variant="outlined" :rounded="true" />
        <Button icon="pi pi-user" severity="warning" variant="outlined" :rounded="true" />
        <Button icon="pi pi-bell" severity="help" variant="outlined" :rounded="true" />
        <Button icon="pi pi-heart" severity="danger" variant="outlined" :rounded="true" />
        <Button icon="pi pi-times" variant="outlined" :rounded="true" />
      </div>
      <CodeBlock :code="roundedOutlinedCode" />
    </section>

    <!-- Loading -->
    <section class="example-section">
      <h3>Loading</h3>
      <div class="example-row">
        <Button icon="pi pi-search" label="Search" :loading="true" />
        <Button icon="pi pi-search" label="Search Ct" :loading="true" />
        <Button icon="pi pi-search" :loading="true" />
        <Button label="Search" :loading="true" />
      </div>
      <CodeBlock :code="loadingCode" />
    </section>

    <!-- Button Groups -->
    <section class="example-section">
      <h3>Group</h3>
      <div class="example-row">
        <div class="button-group">
          <Button icon="pi pi-check" label="Save" severity="success" />
          <Button icon="pi pi-trash" label="Delete" severity="danger" />
          <Button icon="pi pi-times" label="Cancel" severity="secondary" />
        </div>
      </div>
      <CodeBlock :code="groupCode" />
    </section>

    <!-- Sizes -->
    <section class="example-section">
      <h3>Sizes</h3>
      <div class="example-row" style="align-items: center">
        <Button label="Small" size="small" />
        <Button label="Normal" />
        <Button label="Large" size="large" />
      </div>
      <CodeBlock :code="sizesCode" />
    </section>

    <!-- With Icon Positions -->
    <section class="example-section">
      <h3>Icon Positions</h3>
      <div class="example-row">
        <Button label="Left" icon="pi pi-arrow-left" iconPos="left" />
        <Button label="Right" icon="pi pi-arrow-right" iconPos="right" />
        <Button label="Top" icon="pi pi-arrow-up" iconPos="top" />
        <Button label="Bottom" icon="pi pi-arrow-down" iconPos="bottom" />
      </div>
      <CodeBlock :code="iconPositionsCode" />
    </section>

    <!-- Full Width -->
    <section class="example-section">
      <h3>Full Width</h3>
      <Button label="Full Width Button" icon="pi pi-check" :fullWidth="true" severity="success" />
      <CodeBlock :code="fullWidthCode" />
    </section>

    <!-- Advanced Combinations -->
    <section class="example-section">
      <h3>Advanced Combinations</h3>
      <div class="example-row">
        <Button label="Save" icon="pi pi-check" severity="success" :raised="true" :rounded="true" />
        <Button
          icon="pi pi-trash"
          severity="danger"
          variant="outlined"
          :raised="true"
          :rounded="true"
        />
        <Button label="Edit" icon="pi pi-pencil" severity="info" variant="text" size="small" />
        <Button icon="pi pi-heart" severity="help" :rounded="true" :raised="true" />
      </div>
      <CodeBlock :code="advancedCode" />
    </section>

    <!-- Disabled States -->
    <section class="example-section">
      <h3>Disabled States</h3>
      <div class="example-row">
        <Button label="Primary" severity="primary" :disabled="true" />
        <Button label="Success" severity="success" :disabled="true" variant="outlined" />
        <Button label="Danger" severity="danger" :disabled="true" variant="text" />
        <Button icon="pi pi-check" :disabled="true" :rounded="true" />
      </div>
      <CodeBlock :code="disabledCode" />
    </section>

    <!-- Real World Examples -->
    <section class="example-section">
      <h3>Real World Examples</h3>
      <div class="example-row">
        <Button label="Login" icon="pi pi-sign-in" severity="primary" :raised="true" />
        <Button label="Register" icon="pi pi-user-plus" severity="success" variant="outlined" />
        <Button label="Export PDF" icon="pi pi-file-pdf" severity="danger" />
        <Button label="Download" icon="pi pi-download" severity="info" />
        <Button icon="pi pi-ellipsis-v" severity="secondary" :rounded="true" />
      </div>
      <CodeBlock :code="realWorldCode" />
    </section>

    <!-- Action Buttons -->
    <section class="example-section">
      <h3>Common Actions</h3>
      <div class="example-row">
        <Button label="Create" icon="pi pi-plus" severity="success" />
        <Button label="Update" icon="pi pi-pencil" severity="info" />
        <Button label="Delete" icon="pi pi-trash" severity="danger" />
        <Button label="Cancel" icon="pi pi-times" severity="secondary" />
        <Button label="Refresh" icon="pi pi-refresh" />
        <Button label="Filter" icon="pi pi-filter" />
      </div>
      <CodeBlock :code="actionsCode" />
    </section>
  </div>
</template>

<script setup lang="ts">
import { Button } from '../components/Button'
import CodeBlock from './CardBlock.vue'

const defaultCode = `<Button label="Submit" />
<Button label="Disabled" :disabled="true" />
<Button label="Link" />`

const iconsCode = `<Button icon="pi pi-star" />
<Button icon="pi pi-bookmark" label="Bookmark" />
<Button icon="pi pi-bookmark" label="Bookmark" />`

const severitiesCode = `<Button label="Primary" severity="primary" />
<Button label="Secondary" severity="secondary" />
<Button label="Success" severity="success" />
<Button label="Info" severity="info" />
<Button label="Warn" severity="warning" />
<Button label="Help" severity="help" />
<Button label="Danger" severity="danger" />
<Button label="Contrast" severity="contrast" />`

const textCode = `<Button label="Primary" severity="primary" variant="text" />
<Button label="Secondary" severity="secondary" variant="text" />
<Button label="Success" severity="success" variant="text" />
<Button label="Info" severity="info" variant="text" />
<Button label="Warn" severity="warning" variant="text" />
<Button label="Help" severity="help" variant="text" />
<Button label="Danger" severity="danger" variant="text" />
<Button label="Plain" variant="text" />`

const outlinedCode = `<Button label="Primary" severity="primary" variant="outlined" />
<Button label="Secondary" severity="secondary" variant="outlined" />
<Button label="Success" severity="success" variant="outlined" />
<Button label="Info" severity="info" variant="outlined" />
<Button label="Warn" severity="warning" variant="outlined" />
<Button label="Help" severity="help" variant="outlined" />
<Button label="Danger" severity="danger" variant="outlined" />
<Button label="Contrast" severity="contrast" variant="outlined" />`

const raisedCode = `<Button label="Primary" severity="primary" :raised="true" />
<Button label="Secondary" severity="secondary" :raised="true" />
<Button label="Success" severity="success" :raised="true" />
<Button label="Info" severity="info" :raised="true" />
<Button label="Warn" severity="warning" :raised="true" />
<Button label="Help" severity="help" :raised="true" />
<Button label="Danger" severity="danger" :raised="true" />
<Button label="Contrast" severity="contrast" :raised="true" />`

const roundedCode = `<Button label="Primary" severity="primary" :rounded="true" />
<Button label="Secondary" severity="secondary" :rounded="true" />
<Button label="Success" severity="success" :rounded="true" />
<Button label="Info" severity="info" :rounded="true" />
<Button label="Warn" severity="warning" :rounded="true" />
<Button label="Help" severity="help" :rounded="true" />
<Button label="Danger" severity="danger" :rounded="true" />
<Button label="Contrast" severity="contrast" :rounded="true" />`

const roundedIconsCode = `<Button icon="pi pi-check" severity="success" :rounded="true" />
<Button icon="pi pi-bookmark" severity="info" :rounded="true" />
<Button icon="pi pi-search" severity="primary" :rounded="true" />
<Button icon="pi pi-user" severity="warning" :rounded="true" />
<Button icon="pi pi-heart" severity="help" :rounded="true" />
<Button icon="pi pi-times" severity="danger" :rounded="true" />`

const roundedTextCode = `<Button icon="pi pi-check" severity="success" variant="text" :rounded="true" />
<Button icon="pi pi-bookmark" severity="info" variant="text" :rounded="true" />
<Button icon="pi pi-search" severity="primary" variant="text" :rounded="true" />
<Button icon="pi pi-user" severity="warning" variant="text" :rounded="true" />
<Button icon="pi pi-bell" severity="help" variant="text" :rounded="true" />
<Button icon="pi pi-heart" severity="danger" variant="text" :rounded="true" />
<Button icon="pi pi-times" variant="text" :rounded="true" />`

const roundedOutlinedCode = `<Button icon="pi pi-check" severity="success" variant="outlined" :rounded="true" />
<Button icon="pi pi-bookmark" severity="info" variant="outlined" :rounded="true" />
<Button icon="pi pi-search" severity="primary" variant="outlined" :rounded="true" />
<Button icon="pi pi-user" severity="warning" variant="outlined" :rounded="true" />
<Button icon="pi pi-bell" severity="help" variant="outlined" :rounded="true" />
<Button icon="pi pi-heart" severity="danger" variant="outlined" :rounded="true" />
<Button icon="pi pi-times" variant="outlined" :rounded="true" />`

const loadingCode = `<Button icon="pi pi-search" label="Search" :loading="true" />
<Button icon="pi pi-search" label="Search Ct" :loading="true" />
<Button icon="pi pi-search" :loading="true" />
<Button label="Search" :loading="true" />`

const groupCode = `<div class="button-group">
  <Button icon="pi pi-check" label="Save" severity="success" />
  <Button icon="pi pi-trash" label="Delete" severity="danger" />
  <Button icon="pi pi-times" label="Cancel" severity="secondary" />
</div>`

const sizesCode = `<Button label="Small" size="small" />
<Button label="Normal" />
<Button label="Large" size="large" />`

const iconPositionsCode = `<Button label="Left" icon="pi pi-arrow-left" iconPos="left" />
<Button label="Right" icon="pi pi-arrow-right" iconPos="right" />
<Button label="Top" icon="pi pi-arrow-up" iconPos="top" />
<Button label="Bottom" icon="pi pi-arrow-down" iconPos="bottom" />`

const fullWidthCode = `<Button label="Full Width Button" icon="pi pi-check" :fullWidth="true" severity="success" />`

const advancedCode = `<Button label="Save" icon="pi pi-check" severity="success" :raised="true" :rounded="true" />
<Button icon="pi pi-trash" severity="danger" variant="outlined" :raised="true" :rounded="true" />
<Button label="Edit" icon="pi pi-pencil" severity="info" variant="text" size="small" />
<Button icon="pi pi-heart" severity="help" :rounded="true" :raised="true" />`

const disabledCode = `<Button label="Primary" severity="primary" :disabled="true" />
<Button label="Success" severity="success" :disabled="true" variant="outlined" />
<Button label="Danger" severity="danger" :disabled="true" variant="text" />
<Button icon="pi pi-check" :disabled="true" :rounded="true" />`

const realWorldCode = `<Button label="Login" icon="pi pi-sign-in" severity="primary" :raised="true" />
<Button label="Register" icon="pi pi-user-plus" severity="success" variant="outlined" />
<Button label="Export PDF" icon="pi pi-file-pdf" severity="danger" />
<Button label="Download" icon="pi pi-download" severity="info" />
<Button icon="pi pi-ellipsis-v" severity="secondary" :rounded="true" />`

const actionsCode = `<Button label="Create" icon="pi pi-plus" severity="success" />
<Button label="Update" icon="pi pi-pencil" severity="info" />
<Button label="Delete" icon="pi pi-trash" severity="danger" />
<Button label="Cancel" icon="pi pi-times" severity="secondary" />
<Button label="Refresh" icon="pi pi-refresh" />
<Button label="Filter" icon="pi pi-filter" />`
</script>

<style scoped>
.examples {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.examples h1 {
  color: var(--qubit-primary);
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 2rem;
  text-align: center;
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

.example-row {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  align-items: flex-start;
}

.button-group {
  display: flex;
  gap: 0;
}

.button-group :deep(.qubit-button) {
  border-radius: 0;
}

.button-group :deep(.qubit-button:first-child) {
  border-top-left-radius: var(--qubit-radius-md);
  border-bottom-left-radius: var(--qubit-radius-md);
}

.button-group :deep(.qubit-button:last-child) {
  border-top-right-radius: var(--qubit-radius-md);
  border-bottom-right-radius: var(--qubit-radius-md);
}
</style>
