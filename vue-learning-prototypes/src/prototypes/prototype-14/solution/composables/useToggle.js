import { ref } from "vue"

export function useToggle(initialValue = false) {
  const isOn = ref(initialValue)

  function toggle() {
    isOn.value = !isOn.value
  }

  function turnOn() {
    isOn.value = true
  }

  function turnOff() {
    isOn.value = false
  }

  return {
    isOn,
    toggle,
    turnOn,
    turnOff
  }
}
