import { computed, ref } from "vue"

export function useWorkspaceTabs(initialTabs) {
  const activeTab = ref(initialTabs[0]?.id ?? "")

  const activeItem = computed(() => {
    // TODO: вернуть объект активной вкладки из initialTabs по activeTab
  })

  function selectTab(id) {
    activeTab.value = id
  }

  return {
    activeTab,
    activeItem,
    selectTab
  }
}
