<script setup>

const emit = defineEmits(["add"])

function handleEnter(e) {
  const value = e.target.value.trim()

  if (!value) return

  emit("add", value)

  e.target.value = ""
}

</script>

<template>
  <input
      class="input"
      placeholder="Введите тег и нажмите Enter"
      @keydown.enter="handleEnter"
  />
</template>

<style scoped>
.input {
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  outline: none;
}

.input:focus {
  border-color: #6366f1;
}
</style>
