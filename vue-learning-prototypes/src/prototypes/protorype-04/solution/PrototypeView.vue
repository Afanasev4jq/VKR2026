<script setup>
import { ref, computed } from "vue"

const users = ref([
  { id: 1, name: "Alice", status: "active" },
  { id: 2, name: "Bob", status: "inactive" },
  { id: 3, name: "Charlie", status: "active" },
  { id: 4, name: "David", status: "inactive" },
  { id: 5, name: "Eva", status: "active" }
])

const total = computed(() => users.value.length)

const activeCount = computed(() => {
  return users.value.filter(user => user.status === "active").length
})

const inactiveCount = computed(() => {
  return users.value.filter(user => user.status === "inactive").length
})
</script>

<template>
  <div class="container">
    <div class="card">

      <h1>Панель пользователей (Решение)</h1>

      <div class="stats">
        <div class="stat">
          <p>Всего</p>
          <h2>{{ total }}</h2>
        </div>

        <div class="stat">
          <p>Активные</p>
          <h2>{{ activeCount }}</h2>
        </div>

        <div class="stat">
          <p>Неактивные</p>
          <h2>{{ inactiveCount }}</h2>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 900px;
  margin: 40px auto;
  padding: 20px;
}

.card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
}

h1 {
  text-align: center;
  margin-bottom: 20px;
}

.stats {
  display: flex;
  justify-content: space-between;
  gap: 20px;
}

.stat {
  flex: 1;
  background: #f9fafb;
  padding: 20px;
  border-radius: 12px;
  text-align: center;
}

.stat p {
  color: #6b7280;
  margin-bottom: 10px;
}

.stat h2 {
  font-size: 28px;
}
</style>
