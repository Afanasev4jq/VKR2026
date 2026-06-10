<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: ""
  }
})

const emit = defineEmits(["update:modelValue"])
</script>

<template>
  <div class="search-input">
    <input
      :value="props.modelValue"
      type="text"
      placeholder="Поиск по урокам..."
      @input="emit('update:modelValue', $event.target.value)"
    />
  </div>
</template>

<style scoped>
.search-input {
  display: flex;
}

input {
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid #cbd5e1;
  outline: none;
}

input:focus {
  border-color: #2563eb;
}
</style>
