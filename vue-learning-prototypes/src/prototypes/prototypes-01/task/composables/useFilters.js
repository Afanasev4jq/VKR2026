// task/composables/useFilters.js
import { computed } from "vue"

export function useFilters(data, filters) {

    const filteredData = computed(() => {

        // TODO:
        // 1. Если есть filters.search → фильтровать по name
        // 2. Если выбран status → фильтровать по status
        // 3. Оба фильтра должны работать вместе

        return data.value

    })

    return {
        filteredData
    }
}