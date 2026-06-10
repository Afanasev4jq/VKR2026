const courses = [
  { id: 1, title: "Vue Composition API", category: "Vue", lessons: 7 },
  { id: 2, title: "Работа с формами", category: "UI", lessons: 5 },
  { id: 3, title: "Маршрутизация и URL", category: "Router", lessons: 4 },
  { id: 4, title: "Асинхронные интерфейсы", category: "API", lessons: 6 }
]

export function fetchCourses() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        reject(new Error("Не удалось получить данные. Попробуйте снова."))
        return
      }

      resolve(courses)
    }, 900)
  })
}
