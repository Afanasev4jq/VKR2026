<script setup>
defineProps({
  items: Array
})
</script>

<template>
  <table class="table">
    <thead>
    <tr>
      <th>Имя</th>
      <th>Статус</th>
    </tr>
    </thead>
    <tbody>
    <tr v-for="item in items" :key="item.id">
      <td>{{ item.name }}</td>
      <td>
        <span :class="['badge', item.status]">{{ item.status === "active" ? "активен" : "неактивен" }}</span>
      </td>
    </tr>
    </tbody>
  </table>
</template>

<style scoped>
.table { width: 100%; border-collapse: collapse; }
th { text-align: left; padding: 12px; font-size: 13px; color: #6b7280; border-bottom: 1px solid #e5e7eb; }
td { padding: 14px 12px; border-bottom: 1px solid #f1f5f9; }
tr:hover { background: #f9fafb; }
.badge { padding: 4px 10px; border-radius: 999px; font-size: 12px; }
.active { background: #dcfce7; color: #166534; }
.inactive { background: #fee2e2; color: #991b1b; }
</style>
