// solution/composables/useFilters.js
import { computed } from "vue"

export function useFilters(data, filters) {

    const filteredData = computed(() => {

        return data.value.filter(item => {

            const matchesSearch =
                item.name
                    .toLowerCase()
                    .includes(filters.value.search.toLowerCase())

            const matchesStatus =
                filters.value.status === "" ||
                item.status === filters.value.status

            return matchesSearch && matchesStatus

        })

    })

    return {
        filteredData
    }
}