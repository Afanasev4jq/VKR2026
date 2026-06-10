<script setup>
import { ref } from "vue"
import Counter from "./components/Counter.vue"

const count = ref(0)
const counterTitle = "Текущее значение"

function increment() {
  count.value++
}
</script>

<template>
  <div class="container">
    <div class="card">
      <h1>Передача данных через props</h1>

      <!-- TODO:
           1. Передать в Counter props title
           2. Передать в Counter props count
      -->
      <Counter />

      <button class="action-button" @click="increment">
        Увеличить значение в родителе
      </button>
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
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  text-align: center;
}

h1 {
  margin-bottom: 20px;
}

.action-button {
  margin-top: 16px;
  padding: 10px 16px;
  border: none;
  border-radius: 10px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

.action-button:hover {
  background: #1d4ed8;
}
</style>
