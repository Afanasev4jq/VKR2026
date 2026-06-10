<template>
  <section class="shell">
    <header class="shell-header">
      <slot name="header" />
    </header>

    <main class="shell-content">
      <slot />
    </main>

    <footer class="shell-footer">
      <slot name="footer" />
    </footer>
  </section>
</template>

<style scoped>
.shell {
  display: grid;
  gap: 18px;
  padding: 24px;
  border-radius: 18px;
  background: white;
  border: 1px solid #e2e8f0;
}

.shell.dark {
  background: #111827;
  border-color: #334155;
  color: white;
}

.shell-header,
.shell-footer {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
}

.shell-content {
  min-width: 0;
}
</style>
