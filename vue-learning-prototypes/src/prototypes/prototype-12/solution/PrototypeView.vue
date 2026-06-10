<script setup>
import { computed, reactive, ref } from "vue"

const form = reactive({
  name: "",
  email: ""
})

const submitted = ref(false)

const errors = computed(() => {
  const validationErrors = {}

  if (!form.name.trim()) {
    validationErrors.name = "Имя обязательно."
  }

  if (!form.email.trim()) {
    validationErrors.email = "Email обязателен."
  } else if (!form.email.includes("@")) {
    validationErrors.email = "Email должен содержать @."
  }

  return validationErrors
})

function handleSubmit() {
  submitted.value = true

  if (Object.keys(errors.value).length === 0) {
    alert("Форма успешно отправлена.")
  }
}
</script>

<template>
  <div class="container">
    <div class="card">
      <h1>Формы и валидация (Решение)</h1>
      <p class="subtitle">
        Практика валидации управляемых полей формы перед отправкой.
      </p>

      <form class="form" @submit.prevent="handleSubmit">
        <label>
          <span>Имя</span>
          <input v-model="form.name" type="text" placeholder="Введите имя" />
          <small v-if="submitted && errors.name" class="error">{{ errors.name }}</small>
        </label>

        <label>
          <span>Email</span>
          <input v-model="form.email" type="email" placeholder="Введите email" />
          <small v-if="submitted && errors.email" class="error">{{ errors.email }}</small>
        </label>

        <button type="submit">Отправить форму</button>
      </form>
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

.form {
  display: grid;
  gap: 18px;
}

label {
  display: grid;
  gap: 8px;
}

span {
  font-weight: 600;
  color: #0f172a;
}

input {
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid #cbd5e1;
  outline: none;
}

input:focus {
  border-color: #2563eb;
}

.error {
  color: #dc2626;
}

button {
  border: none;
  border-radius: 10px;
  padding: 12px 16px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}
</style>
