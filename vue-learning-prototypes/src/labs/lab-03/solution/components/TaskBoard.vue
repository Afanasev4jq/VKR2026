<script setup>
defineProps({
  tasks: {
    type: Array,
    required: true
  }
})

defineEmits(["toggle"])
</script>

<template>
  <section class="task-board">
    <div class="board-head">
      <h3>План работы</h3>
      <span>{{ tasks.length }} задач</span>
    </div>

    <ul>
      <li v-for="task in tasks" :key="task.id" :class="{ done: task.done }">
        <label>
          <input
            type="checkbox"
            :checked="task.done"
            @change="$emit('toggle', task.id)"
          />
          <span>{{ task.title }}</span>
        </label>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.task-board {
  display: grid;
  gap: 12px;
  padding: 16px;
  border-radius: 16px;
  background: white;
  border: 1px solid #e2e8f0;
}

.board-head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

h3,
ul {
  margin: 0;
}

.board-head span {
  color: #64748b;
  font-size: 14px;
}

ul {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 8px;
}

li {
  padding: 10px;
  border-radius: 12px;
  background: #f8fafc;
}

li.done span {
  color: #16a34a;
  text-decoration: line-through;
}

label {
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>
