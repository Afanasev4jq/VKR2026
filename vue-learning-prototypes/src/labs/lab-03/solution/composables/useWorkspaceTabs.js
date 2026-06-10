import { computed, ref } from "vue"

export function useWorkspaceTabs(initialTabs) {
  const activeTab = ref(initialTabs[0]?.id ?? "")

  const activeItem = computed(() => {
    return initialTabs.find((tab) => tab.id === activeTab.value) ?? null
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
