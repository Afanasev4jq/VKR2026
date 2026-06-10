import { ref } from "vue"

export function useToggle(initialValue = false) {
  const isOn = ref(initialValue)

  // TODO:
  // 1. Создать функцию toggle, которая переключает isOn.value
  // 2. Создать функцию turnOn, которая ставит isOn.value = true
  // 3. Создать функцию turnOff, которая ставит isOn.value = false
  // 4. Вернуть объект с isOn, toggle, turnOn, turnOff

  // Временные заглушки нужны только для стабильного стартового рендера задания.
  function toggle() {}

  function turnOn() {}

  function turnOff() {}

  return {
    isOn,
    toggle,
    turnOn,
    turnOff
  }
}
