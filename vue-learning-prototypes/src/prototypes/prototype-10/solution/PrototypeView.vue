<script setup>
import BaseCard from "./components/BaseCard.vue"
</script>

<template>
  <div class="container">
    <div class="layout">
      <h1>Слоты и композиция макета (Решение)</h1>
      <p class="subtitle">
        Практика вставки пользовательского контента в переиспользуемые компоненты через слоты.
      </p>

      <div class="grid">
        <BaseCard>
          <template #header>
            Ежедневное задание
          </template>

          <p>
            Создайте переиспользуемую карточку панели, в которую заголовок, контент и действия
            передаются из родительского компонента.
          </p>

          <template #footer>
            <button type="button">Начать задание</button>
          </template>
        </BaseCard>

        <BaseCard>
          <template #header>
            Прогресс курса
          </template>

          <p>
            Вы завершили 7 из 10 прототипов и уже потренировались работать с асинхронными UI-состояниями.
          </p>

          <template #footer>
            <button type="button">Повторить прошлый прототип</button>
          </template>
        </BaseCard>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 980px;
  margin: 40px auto;
  padding: 20px;
}

.layout {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
}

h1 {
  margin-bottom: 8px;
  text-align: center;
}

.subtitle {
  margin-bottom: 24px;
  text-align: center;
  color: #6b7280;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 18px;
}

button {
  border: none;
  border-radius: 10px;
  padding: 10px 16px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}
</style>
