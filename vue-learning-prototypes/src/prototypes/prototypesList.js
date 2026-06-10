export const prototypes = [
  {
    id: 1,
    order: 1,
    title: "Реактивная фильтрация данных",
    description: "Фильтрация списка через ref, computed и двустороннюю привязку.",
    topic: "reactivity",
    topicLabel: "Реактивность",
    level: "Начальный",
    estimatedTime: 15,
    theory: [
      "ref хранит реактивное состояние, а computed пересчитывает производные данные автоматически.",
      "При изменении фильтров интерфейс должен обновляться без ручного перерендера."
    ],
    hints: [
      "Сначала отфильтруй данные по строке поиска.",
      "Потом добавь проверку статуса и объедини оба условия."
    ],
    task: () => import("@/prototypes/prototypes-01/task/PrototypeView.vue"),
    solution: () => import("@/prototypes/prototypes-01/solution/PrototypeView.vue")
  },
  {
    id: 5,
    order: 2,
    title: "Условный рендеринг",
    description: "Переключение UI между состояниями loading, empty и data.",
    topic: "template",
    topicLabel: "Шаблоны",
    level: "Начальный",
    estimatedTime: 10,
    theory: [
      "v-if, v-else-if и v-else позволяют показывать разные блоки для разных состояний интерфейса.",
      "Порядок условий важен: сначала обычно проверяют loading, потом пустое состояние и только потом основной контент."
    ],
    hints: [
      "Сначала отрисуй состояние загрузки.",
      "После него добавь ветку для пустого списка и только затем рендер списка."
    ],
    task: () => import("@/prototypes/prototype-05/task/PrototypeView.vue"),
    solution: () => import("@/prototypes/prototype-05/solution/PrototypeView.vue")
  },
  {
    id: 2,
    order: 3,
    title: "Передача данных через props",
    description: "Родитель передает данные в дочерний компонент через props.",
    topic: "components",
    topicLabel: "Компоненты",
    level: "Начальный",
    estimatedTime: 10,
    theory: [
      "Props позволяют передавать данные сверху вниз: от родителя к дочернему компоненту.",
      "Дочерний компонент получает значения через defineProps и отображает их."
    ],
    hints: [
      "Объяви props в дочернем компоненте через defineProps.",
      "Передай в Counter и title, и count из родительского компонента."
    ],
    task: () => import("@/prototypes/prototype-02/task/PrototypeView.vue"),
    solution: () => import("@/prototypes/prototype-02/solution/PrototypeView.vue")
  },
  {
    id: 16,
    order: 4,
    title: "События через emits",
    description: "Дочерний компонент отправляет события вверх через defineEmits.",
    topic: "components",
    topicLabel: "Компоненты",
    level: "Начальный",
    estimatedTime: 12,
    theory: [
      "Emits позволяют дочернему компоненту сообщать родителю о действиях пользователя.",
      "Родитель слушает события через @event и обновляет собственное состояние."
    ],
    hints: [
      "Сначала объяви defineEmits с нужными именами событий.",
      "В родителе свяжи события дочернего компонента с обработчиками."
    ],
    task: () => import("@/prototypes/prototype-16/task/PrototypeView.vue"),
    solution: () => import("@/prototypes/prototype-16/solution/PrototypeView.vue")
  },
  {
    id: 3,
    order: 5,
    title: "Управление списком тегов",
    description: "Добавление и удаление элементов в реактивном массиве.",
    topic: "lists",
    topicLabel: "Списки",
    level: "Начальный",
    estimatedTime: 15,
    theory: [
      "Реактивные массивы во Vue удобно обновлять через push, filter и другие методы.",
      "Списки в шаблоне рендерятся через v-for и требуют стабильный key."
    ],
    hints: [
      "Перед добавлением тега убери лишние пробелы.",
      "Для удаления верни новый массив без выбранного тега."
    ],
    task: () => import("@/prototypes/prototype-03/task/PrototypeView.vue"),
    solution: () => import("@/prototypes/prototype-03/solution/PrototypeView.vue")
  },
  {
    id: 4,
    order: 6,
    title: "Производное состояние с computed",
    description: "Подсчет метрик интерфейса на основе исходных данных.",
    topic: "reactivity",
    topicLabel: "Реактивность",
    level: "Начальный",
    estimatedTime: 12,
    theory: [
      "computed подходит для значений, которые вычисляются на основе других реактивных данных.",
      "Не стоит хранить отдельно то, что можно вычислить из уже существующего состояния."
    ],
    hints: [
      "Посчитай общее количество элементов через длину массива.",
      "Отдельно вычисли количество активных и неактивных элементов."
    ],
    task: () => import("@/prototypes/protorype-04/task/PrototypeView.vue"),
    solution: () => import("@/prototypes/protorype-04/solution/PrototypeView.vue")
  },
  {
    id: 6,
    order: 7,
    title: "watch и побочные эффекты",
    description: "Реакция на изменения данных и автосохранение состояния.",
    topic: "watchers",
    topicLabel: "Наблюдение",
    level: "Средний",
    estimatedTime: 15,
    theory: [
      "watch используется, когда нужно выполнить побочный эффект при изменении состояния.",
      "Подобные эффекты часто применяются для localStorage, аналитики и синхронизации."
    ],
    hints: [
      "Наблюдай за значением черновика, а не за всем объектом целиком.",
      "Внутри watch обновляй статус после сохранения."
    ],
    task: () => import("@/prototypes/prototype-06/task/PrototypeView.vue"),
    solution: () => import("@/prototypes/prototype-06/solution/PrototypeView.vue")
  },
  {
    id: 7,
    order: 8,
    title: "Загрузка данных из API",
    description: "Состояния loading, error и data на примере mock API.",
    topic: "async",
    topicLabel: "Асинхронность",
    level: "Средний",
    estimatedTime: 18,
    theory: [
      "При асинхронной загрузке важно отдельно учитывать loading, error и успешный ответ.",
      "Пользователю нужно показывать понятное состояние интерфейса на каждом шаге."
    ],
    hints: [
      "Перед началом загрузки сбрасывай прошлую ошибку.",
      "В finally верни loading обратно в false."
    ],
    task: () => import("@/prototypes/prototype-07/task/PrototypeView.vue"),
    solution: () => import("@/prototypes/prototype-07/solution/PrototypeView.vue")
  },
  {
    id: 8,
    order: 9,
    title: "Работа с внешним API",
    description: "Получение реальных данных и фильтрация уже загруженного списка.",
    topic: "async",
    topicLabel: "Асинхронность",
    level: "Средний",
    estimatedTime: 20,
    theory: [
      "После получения данных с сервера их можно дополнительно фильтровать на клиенте.",
      "Поиск через computed помогает не делать лишние сетевые запросы."
    ],
    hints: [
      "После fetch преобразуй ответ в JSON.",
      "Поиск лучше вынести в computed, а не смешивать с логикой загрузки."
    ],
    task: () => import("@/prototypes/prototype-08/task/PrototypeView.vue"),
    solution: () => import("@/prototypes/prototype-08/solution/PrototypeView.vue")
  },
  {
    id: 9,
    order: 10,
    title: "Lifecycle hooks",
    description: "Запуск и очистка побочной логики при монтировании компонента.",
    topic: "lifecycle",
    topicLabel: "Жизненный цикл",
    level: "Средний",
    estimatedTime: 12,
    theory: [
      "onMounted вызывается после появления компонента в DOM.",
      "onUnmounted нужен для очистки таймеров, слушателей и других эффектов."
    ],
    hints: [
      "Сохрани id таймера, чтобы потом корректно остановить его.",
      "Не забудь очистить интервал при размонтировании компонента."
    ],
    task: () => import("@/prototypes/prototype-09/task/PrototypeView.vue"),
    solution: () => import("@/prototypes/prototype-09/solution/PrototypeView.vue")
  },
  {
    id: 10,
    order: 11,
    title: "Слоты и композиция интерфейса",
    description: "Переиспользуемая оболочка компонента через slots.",
    topic: "components",
    topicLabel: "Компоненты",
    level: "Средний",
    estimatedTime: 14,
    theory: [
      "Слоты позволяют передавать разметку внутрь компонента и собирать гибкий UI.",
      "Именованные слоты удобны, когда у компонента есть header, content и footer."
    ],
    hints: [
      "Используй slot для основного содержимого и именованные слоты для секций.",
      "В родительском компоненте наполни header и footer через template с именем слота."
    ],
    task: () => import("@/prototypes/prototype-10/task/PrototypeView.vue"),
    solution: () => import("@/prototypes/prototype-10/solution/PrototypeView.vue")
  },
  {
    id: 11,
    order: 12,
    title: "Кастомный v-model",
    description: "Двусторонняя связь между родителем и своим компонентом.",
    topic: "forms",
    topicLabel: "Формы",
    level: "Средний",
    estimatedTime: 15,
    theory: [
      "Кастомный v-model строится на modelValue и событии update:modelValue.",
      "Так можно создавать собственные поля ввода и переключатели."
    ],
    hints: [
      "Объяви prop modelValue в дочернем компоненте.",
      "При изменении значения отправляй update:modelValue с новым текстом."
    ],
    task: () => import("@/prototypes/prototype-11/task/PrototypeView.vue"),
    solution: () => import("@/prototypes/prototype-11/solution/PrototypeView.vue")
  },
  {
    id: 12,
    order: 13,
    title: "Формы и валидация",
    description: "Проверка полей, ошибки и состояние отправки формы.",
    topic: "forms",
    topicLabel: "Формы",
    level: "Средний",
    estimatedTime: 18,
    theory: [
      "Валидацию удобно строить на основе реактивного состояния формы и computed.",
      "Ошибки лучше отображать рядом с конкретным полем."
    ],
    hints: [
      "Сначала опиши критерии валидности для каждого поля.",
      "Кнопку отправки можно блокировать, пока форма невалидна."
    ],
    task: () => import("@/prototypes/prototype-12/task/PrototypeView.vue"),
    solution: () => import("@/prototypes/prototype-12/solution/PrototypeView.vue")
  },
  {
    id: 13,
    order: 14,
    title: "Query-параметры роутера",
    description: "Синхронизация состояния интерфейса с адресной строкой.",
    topic: "router",
    topicLabel: "Маршрутизация",
    level: "Средний",
    estimatedTime: 16,
    theory: [
      "Query-параметры помогают сохранять состояние экрана прямо в URL.",
      "Это удобно для вкладок, фильтров и режимов отображения."
    ],
    hints: [
      "Читай текущую вкладку из route.query.",
      "Для обновления адреса используй router.push с новым query."
    ],
    task: () => import("@/prototypes/prototype-13/task/PrototypeView.vue"),
    solution: () => import("@/prototypes/prototype-13/solution/PrototypeView.vue")
  },
  {
    id: 14,
    order: 15,
    title: "Composables",
    description: "Вынос повторяющейся реактивной логики в use-функции.",
    topic: "architecture",
    topicLabel: "Архитектура",
    level: "Средний",
    estimatedTime: 12,
    theory: [
      "Composable — это функция, которая инкапсулирует реактивную логику Vue.",
      "Такую логику можно повторно использовать в нескольких компонентах."
    ],
    hints: [
      "Верни из composable и состояние, и методы для управления им.",
      "Компонент должен использовать composable как обычную функцию внутри setup."
    ],
    task: () => import("@/prototypes/prototype-14/task/PrototypeView.vue"),
    solution: () => import("@/prototypes/prototype-14/solution/PrototypeView.vue")
  },
  {
    id: 15,
    order: 16,
    title: "provide / inject",
    description: "Передача данных глубоко по дереву без props drilling.",
    topic: "architecture",
    topicLabel: "Архитектура",
    level: "Средний",
    estimatedTime: 14,
    theory: [
      "provide и inject позволяют делиться данными между дальними компонентами.",
      "Этот механизм полезен, когда промежуточные props только мешают."
    ],
    hints: [
      "Передай тему и функцию переключения через provide в родителе.",
      "Внутри вложенного компонента получи их через inject."
    ],
    task: () => import("@/prototypes/prototype-15/task/PrototypeView.vue"),
    solution: () => import("@/prototypes/prototype-15/solution/PrototypeView.vue")
  }
]

export function getPrototypeById(id) {
  return prototypes.find((prototype) => prototype.id === Number(id)) ?? null
}
