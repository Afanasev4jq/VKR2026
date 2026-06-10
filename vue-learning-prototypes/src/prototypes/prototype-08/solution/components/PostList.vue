<script setup>
import { computed } from "vue"

const props = defineProps({
  posts: {
    type: Array,
    required: true
  },
  search: {
    type: String,
    default: ""
  }
})

const filteredPosts = computed(() => {
  const query = props.search.trim().toLowerCase()

  if (!query) {
    return props.posts
  }

  return props.posts.filter((post) => {
    return post.title.toLowerCase().includes(query) || post.body.toLowerCase().includes(query)
  })
})
</script>

<template>
  <div>
    <div v-if="!filteredPosts.length" class="empty-state">
      По вашему запросу ничего не найдено.
    </div>

    <ul v-else class="post-list">
      <li v-for="post in filteredPosts" :key="post.id" class="post-item">
        <h2>{{ post.title }}</h2>
        <p>{{ post.body }}</p>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.empty-state {
  min-height: 160px;
  display: grid;
  place-items: center;
  color: #6b7280;
  border-radius: 12px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
}

.post-list {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 14px;
}

.post-item {
  padding: 16px;
  border-radius: 12px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
}

h2 {
  margin-bottom: 8px;
  font-size: 18px;
  text-transform: capitalize;
}

p {
  color: #6b7280;
  line-height: 1.5;
}
</style>
