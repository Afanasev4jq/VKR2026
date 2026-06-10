<script setup>
defineProps({
  lab: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article class="lab-card">
    <div class="card-top">
      <div class="card-meta">
        <span class="badge">ЛР {{ lab.id }}</span>
        <span class="goal-chip">С понятной целью</span>
      </div>

      <h3>{{ lab.title }}</h3>
      <p>{{ lab.description }}</p>

      <div class="skills-row">
        <span v-for="skill in lab.skills" :key="skill">{{ skill }}</span>
      </div>
    </div>

    <div class="card-bottom">
      <router-link :to="`/lab-${lab.id}`" class="primary-link">Открыть задание</router-link>
      <router-link :to="`/lab-${lab.id}/solution`" class="secondary-link">
        Открыть решение
      </router-link>
    </div>
  </article>
</template>

<style scoped>
.lab-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
  min-height: 240px;
  padding: 24px;
  border-radius: 24px;
  background:
    radial-gradient(circle at top right, rgba(37, 99, 235, 0.1), transparent 34%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(248, 250, 252, 0.96));
  border: 1px solid rgba(148, 163, 184, 0.22);
  box-shadow: 0 22px 60px rgba(15, 23, 42, 0.08);
}

.card-top {
  display: grid;
  gap: 10px;
}

.card-meta,
.skills-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.badge,
.goal-chip,
.skills-row span {
  width: fit-content;
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
}

.badge {
  background: #dbeafe;
  color: #1d4ed8;
}

.goal-chip {
  background: #e0f2fe;
  color: #0369a1;
}

.skills-row span {
  background: #eff6ff;
  color: #1e40af;
}

h3 {
  margin: 0;
  font-size: 24px;
  line-height: 1.2;
  color: #0f172a;
}

p {
  margin: 0;
  color: #475569;
  line-height: 1.6;
}

.card-bottom {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

a {
  text-decoration: none;
}

.primary-link,
.secondary-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  padding: 0 16px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 700;
}

.primary-link {
  background: #0f172a;
  color: white;
}

.secondary-link {
  background: #e2e8f0;
  color: #0f172a;
}
</style>
