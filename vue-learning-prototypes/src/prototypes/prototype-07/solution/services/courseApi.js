const courses = [
  {
    id: 1,
    title: "Основы Vue",
    description: "Изучите refs, computed-значения и основы шаблонов."
  },
  {
    id: 2,
    title: "Паттерны компонентов",
    description: "Практикуйте props, emits и переиспользуемые UI-блоки."
  },
  {
    id: 3,
    title: "Асинхронные интерфейсы",
    description: "Работайте с состояниями loading, error и success в реальных приложениях."
  }
]

export function fetchCourses() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.3) {
        reject(new Error("Не удалось загрузить курсы. Попробуйте еще раз."))
        return
      }

      resolve(courses)
    }, 900)
  })
}
