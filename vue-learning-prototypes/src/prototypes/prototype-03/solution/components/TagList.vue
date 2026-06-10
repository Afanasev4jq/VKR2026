<script setup>

defineProps({
  tags: Array
})

const emit = defineEmits(["remove"])

</script>

<template>
  <div class="tags">

    <div
        v-for="(tag, index) in tags"
        :key="index"
        class="tag"
    >
      {{ tag }}

      <button @click="emit('remove', tag)">
        ×
      </button>

    </div>

  </div>
</template>

<style scoped>
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  background: #eef2ff;
  color: #3730a3;
  padding: 6px 10px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
}

button {
  border: none;
  background: transparent;
  cursor: pointer;
  color: #ef4444;
}
</style>