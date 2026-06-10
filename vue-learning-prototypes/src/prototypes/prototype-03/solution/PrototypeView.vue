<script setup>
import { ref } from "vue"

import TagInput from "./components/TagInput.vue"
import TagList from "./components/TagList.vue"

const tags = ref([])

function addTag(tag) {
  const trimmed = tag.trim()

  if (!trimmed) return

  if (tags.value.includes(trimmed)) return

  tags.value.push(trimmed)
}

function removeTag(tag) {
  tags.value = tags.value.filter(t => t !== tag)
}
</script>

<template>
  <div class="container">
    <div class="card">

      <h1>Управление тегами (Решение)</h1>

      <TagInput @add="addTag" />

      <TagList
          :tags="tags"
          @remove="removeTag"
      />

    </div>
  </div>
</template>
