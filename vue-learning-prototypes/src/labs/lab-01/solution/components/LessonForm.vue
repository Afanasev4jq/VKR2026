<script setup>
import { reactive } from "vue"

const emit = defineEmits(["submit"])

const form = reactive({
  title: "",
  status: "draft"
})

function handleSubmit() {
  emit("submit", { ...form })
  form.title = ""
  form.status = "draft"
}
</script>

<template>
  <form class="form" @submit.prevent="handleSubmit">
    <input v-model="form.title" type="text" placeholder="Новый урок" />
    <select v-model="form.status">
      <option value="draft">Черновик</option>
      <option value="published">Опубликован</option>
    </select>
    <button type="submit">Добавить</button>
  </form>
</template>

<style scoped>
.form {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 180px 140px;
  gap: 12px;
}

input,
select,
button {
  padding: 12px 14px;
  border-radius: 12px;
}

input,
select {
  border: 1px solid #cbd5e1;
}

button {
  border: none;
  background: #2563eb;
  color: white;
}
</style>
