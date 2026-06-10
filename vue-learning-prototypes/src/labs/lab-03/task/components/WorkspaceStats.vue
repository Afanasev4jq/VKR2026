<script setup>
defineProps({
  total: {
    type: Number,
    required: true
  },
  completed: {
    type: Number,
    default: 0
  },
  progress: {
    type: Number,
    default: 0
  }
})
</script>

<template>
  <section class="stats-card">
    <span class="label">Статистика</span>
    <strong>{{ progress || 0 }}%</strong>
    <p>{{ completed || 0 }} из {{ total }} задач выполнено</p>
    <div class="progress-track">
      <span :style="{ width: `${progress || 0}%` }"></span>
    </div>
  </section>
</template>

<style scoped>
.stats-card {
  display: grid;
  gap: 10px;
  padding: 16px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

.label {
  color: #2563eb;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

strong {
  color: #0f172a;
  font-size: 34px;
  line-height: 1;
}

p {
  margin: 0;
  color: #64748b;
}

.progress-track {
  height: 8px;
  overflow: hidden;
  border-radius: 999px;
  background: #e2e8f0;
}

.progress-track span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: #2563eb;
}
</style>
