<script setup>
import ThemeCard from "./ThemeCard.vue"
</script>

<template>
  <section class="panel">
    <h2>Панель настроек</h2>
    <p>Этот компонент не получает theme через props напрямую.</p>

    <ThemeCard />
  </section>
</template>

<style scoped>
.panel {
  padding: 20px;
  border-radius: 16px;
  background: rgba(148, 163, 184, 0.12);
}

h2 {
  margin-bottom: 10px;
}

p {
  margin-bottom: 18px;
  opacity: 0.8;
}
</style>
