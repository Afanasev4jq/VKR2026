<template>
  <article class="base-card">
    <header class="card-header">
      <!-- TODO:
        Вывести именованный слот header
      -->
    </header>

    <section class="card-body">
      <!-- TODO:
        Вывести default slot
      -->
    </section>

    <footer class="card-footer">
      <!-- TODO:
        Вывести именованный слот footer
      -->
    </footer>
  </article>
</template>

<style scoped>
.base-card {
  display: grid;
  gap: 16px;
  min-height: 220px;
  padding: 22px;
  border-radius: 20px;
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e2e8f0;
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.06);
}

.card-header {
  font-size: 22px;
  font-weight: 700;
  color: #0f172a;
}

.card-body {
  color: #475569;
  line-height: 1.6;
}

.card-footer {
  display: flex;
  align-items: end;
}
</style>
