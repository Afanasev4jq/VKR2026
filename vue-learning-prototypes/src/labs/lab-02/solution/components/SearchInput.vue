<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true
  }
})

const emit = defineEmits(["update:modelValue"])
</script>

<template>
  <input
    :value="modelValue"
    type="text"
    placeholder="Поиск по названию курса"
    @input="emit('update:modelValue', $event.target.value)"
  />
</template>

<style scoped>
input {
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid #cbd5e1;
}
</style>
