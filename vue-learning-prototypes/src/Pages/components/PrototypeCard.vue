<script setup>
defineProps({
  proto: {
    type: Object,
    required: true
  },
  completed: {
    type: Boolean,
    default: false
  }
})
</script>

<template>
  <article class="prototype-card">
    <div class="card-top">
      <div class="card-meta">
        <span class="badge">Шаг {{ proto.order }}</span>
        <span class="level" :class="{ completed }">
          {{ completed ? "Пройден" : proto.level }}
        </span>
      </div>

      <h2>{{ proto.title }}</h2>
      <p>{{ proto.description }}</p>

      <div class="topic-row">
        <span>{{ proto.topicLabel }}</span>
        <span>{{ proto.estimatedTime }} мин</span>
      </div>
    </div>

    <div class="card-bottom">
      <router-link :to="`/prototype-${proto.id}`" class="primary-link">
        Открыть задание
      </router-link>
      <router-link :to="`/prototype-${proto.id}/solution`" class="secondary-link">
        Открыть решение
      </router-link>
    </div>
  </article>
</template>

<style scoped>
.prototype-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  min-height: 220px;
  padding: 22px;
  border-radius: 24px;
  background:
    radial-gradient(circle at top right, rgba(251, 191, 36, 0.2), transparent 34%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(248, 250, 252, 0.96));
  border: 1px solid rgba(148, 163, 184, 0.22);
  box-shadow: 0 22px 60px rgba(15, 23, 42, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.prototype-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 28px 70px rgba(15, 23, 42, 0.12);
}

.card-top {
  display: grid;
  gap: 10px;
}

.card-meta,
.topic-row {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 10px;
}

.badge {
  width: fit-content;
  padding: 6px 10px;
  border-radius: 999px;
  background: #dbeafe;
  color: #1d4ed8;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.level {
  width: fit-content;
  padding: 6px 10px;
  border-radius: 999px;
  background: #e2e8f0;
  color: #334155;
  font-size: 12px;
  font-weight: 700;
}

.level.completed {
  background: #dcfce7;
  color: #166534;
}

h2 {
  margin: 0;
  font-size: 24px;
  line-height: 1.15;
  color: #0f172a;
}

p {
  margin: 0;
  color: #475569;
  line-height: 1.6;
}

.topic-row {
  color: #64748b;
  font-size: 13px;
  font-weight: 600;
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
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
}

.primary-link {
  background: #0f172a;
  color: white;
}

.primary-link:hover {
  transform: translateY(-1px);
  background: #1e293b;
}

.secondary-link {
  background: #e2e8f0;
  color: #0f172a;
}

.secondary-link:hover {
  transform: translateY(-1px);
  background: #cbd5e1;
}
</style>
