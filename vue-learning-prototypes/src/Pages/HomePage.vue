<script setup>
import { computed } from "vue"
import { prototypes } from "@/prototypes/prototypesList.js"
import { labs } from "@/labs/labsList.js"
import { usePrototypeProgress } from "@/prototypes/composables/usePrototypeProgress.js"
import PrototypeCard from "./components/PrototypeCard.vue"
import LabCard from "./components/LabCard.vue"

const { isCompleted } = usePrototypeProgress()

const prototypeCount = computed(() => prototypes.length)
const completedCount = computed(() => {
  return prototypes.filter((proto) => isCompleted(proto.id)).length
})
const progressPercent = computed(() => {
  return Math.round((completedCount.value / prototypes.length) * 100)
})
const remainingCount = computed(() => {
  return prototypes.length - completedCount.value
})
</script>

<template>
  <div class="home-page">
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">Учебный каталог</p>
        <h1>Прототипы по Vue и организации веб-диалогов</h1>
        <p class="lead">
          Короткие учебные примеры по реактивности, компонентам, формам, API и маршрутизации.
          У каждого прототипа есть задание и отдельный экран с решением для сравнения.
        </p>
      </div>

      <div class="hero-summary">
        <div class="summary-item">
          <strong>{{ prototypeCount }}</strong>
          <span>всего</span>
        </div>
        <div class="summary-item">
          <strong>{{ completedCount }}</strong>
          <span>пройдено</span>
        </div>
        <div class="summary-item">
          <strong>{{ remainingCount }}</strong>
          <span>осталось</span>
        </div>
        <div class="summary-item">
          <strong>{{ progressPercent }}%</strong>
          <span>прогресс</span>
        </div>
      </div>
    </section>

    <section class="catalog">
      <div class="section-head">
        <div class="section-copy">
          <p class="section-kicker">Каталог прототипов</p>
          <h2>Выберите тему и переходите к практике.</h2>
          <p class="section-subtitle">
            Открывайте задание, пробуйте решить его самостоятельно и затем сравнивайте с
            готовым вариантом.
          </p>
        </div>

        <div class="progress-box">
          <p class="progress-label">Прогресс</p>
          <strong>{{ completedCount }} / {{ prototypes.length }}</strong>
          <span>отмечено как пройденные</span>
        </div>
      </div>

      <div class="grid">
        <PrototypeCard
          v-for="proto in prototypes"
          :key="proto.id"
          :proto="proto"
          :completed="isCompleted(proto.id)"
        />
      </div>
    </section>

    <section class="catalog labs-section">
      <div class="section-head">
        <div class="section-copy">
          <p class="section-kicker">Лабораторные работы</p>
          <h2>Три более объемные работы по всем пройденным темам.</h2>
          <p class="section-subtitle">
            Каждая лабораторная объединяет несколько учебных прототипов и дает более цельную
            практическую задачу.
          </p>
        </div>
      </div>

      <div class="grid lab-grid">
        <LabCard v-for="lab in labs" :key="lab.id" :lab="lab" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  width: 100%;
  display: grid;
  gap: 26px;
  padding: 18px 0 48px;
}

.hero {
  display: grid;
  gap: 18px;
  padding: 30px 32px;
  border-radius: 28px;
  background:
    radial-gradient(circle at top left, rgba(14, 165, 233, 0.18), transparent 28%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(248, 250, 252, 0.96));
  border: 1px solid rgba(148, 163, 184, 0.18);
  box-shadow: 0 24px 70px rgba(15, 23, 42, 0.08);
  text-align: left;
}

.hero-copy {
  display: grid;
  gap: 12px;
}

.eyebrow {
  margin: 0;
  color: #1d4ed8;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  max-width: none;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(34px, 5vw, 62px);
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.05em;
  color: #0f172a;
}

.lead {
  margin: 0;
  max-width: none;
  color: #475569;
  font-size: 16px;
  line-height: 1.75;
}

.hero-summary {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-top: 6px;
}

.summary-item {
  display: grid;
  gap: 4px;
  padding: 14px 16px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(148, 163, 184, 0.18);
}

.summary-item strong {
  font-size: 26px;
  line-height: 1;
  color: #0f172a;
}

.summary-item span {
  color: #64748b;
  font-size: 14px;
}

.catalog {
  display: grid;
  gap: 18px;
}

.section-head {
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  gap: 18px;
  padding: 20px 22px;
  border-radius: 22px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.96), rgba(248, 250, 252, 0.92));
  border: 1px solid rgba(226, 232, 240, 0.9);
  box-shadow: 0 18px 48px rgba(15, 23, 42, 0.05);
  text-align: left;
}

.section-copy {
  display: grid;
  align-content: center;
  gap: 8px;
}

.section-kicker {
  margin: 0;
  color: #2563eb;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.section-head h2 {
  margin: 0;
  font-size: 28px;
  color: #0f172a;
}

.section-subtitle {
  margin: 0;
  max-width: 56ch;
  color: #64748b;
  font-size: 15px;
  line-height: 1.65;
}

.progress-box {
  display: grid;
  align-content: center;
  gap: 4px;
  min-width: 230px;
  padding: 16px 18px;
  border-radius: 18px;
  background:
    radial-gradient(circle at top right, rgba(37, 99, 235, 0.08), transparent 36%),
    white;
  border: 1px solid rgba(191, 219, 254, 0.95);
}

.progress-label {
  margin: 0 0 2px;
  color: #2563eb;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.progress-box strong {
  color: #0f172a;
  font-size: 30px;
  line-height: 1;
}

.progress-box span {
  color: #64748b;
  font-size: 14px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.labs-section {
  margin-top: 6px;
}

.lab-grid {
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
}

@media (max-width: 900px) {
  h1 {
    max-width: none;
  }

  .hero-summary {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .section-head {
    flex-direction: column;
    align-items: start;
  }

  .progress-box {
    width: 100%;
    min-width: 0;
  }
}

@media (max-width: 640px) {
  .home-page {
    padding-top: 10px;
  }

  .hero {
    padding: 22px;
    border-radius: 24px;
  }

  .hero-summary {
    grid-template-columns: 1fr;
  }

  .lead,
  .section-subtitle,
  .progress-box span {
    font-size: 15px;
  }
}
</style>
