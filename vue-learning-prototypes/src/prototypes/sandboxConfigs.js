import prototypeOneTaskSource from "@/prototypes/prototypes-01/task/PrototypeView.vue?raw"
import prototypeOneFilterPanelSource from "@/prototypes/prototypes-01/task/Components/FilterPanel.vue?raw"
import prototypeOneDataTableSource from "@/prototypes/prototypes-01/task/Components/DataTable.vue?raw"
import prototypeTwoTaskSource from "@/prototypes/prototype-02/task/PrototypeView.vue?raw"
import prototypeTwoCounterSource from "@/prototypes/prototype-02/task/Components/Counter.vue?raw"
import prototypeThreeTaskSource from "@/prototypes/prototype-03/task/PrototypeView.vue?raw"
import prototypeThreeTagInputSource from "@/prototypes/prototype-03/task/components/TagInput.vue?raw"
import prototypeThreeTagListSource from "@/prototypes/prototype-03/task/components/TagList.vue?raw"
import prototypeFourTaskSource from "@/prototypes/protorype-04/task/PrototypeView.vue?raw"
import prototypeFiveTaskSource from "@/prototypes/prototype-05/task/PrototypeView.vue?raw"
import prototypeSixTaskSource from "@/prototypes/prototype-06/task/PrototypeView.vue?raw"
import prototypeSevenTaskSource from "@/prototypes/prototype-07/task/PrototypeView.vue?raw"
import prototypeSevenCourseListSource from "@/prototypes/prototype-07/task/components/CourseList.vue?raw"
import prototypeSevenCourseApiSource from "@/prototypes/prototype-07/task/services/courseApi.js?raw"
import prototypeEightTaskSource from "@/prototypes/prototype-08/task/PrototypeView.vue?raw"
import prototypeEightPostListSource from "@/prototypes/prototype-08/task/components/PostList.vue?raw"
import prototypeEightPostApiSource from "@/prototypes/prototype-08/task/services/postApi.js?raw"
import prototypeNineTaskSource from "@/prototypes/prototype-09/task/PrototypeView.vue?raw"
import prototypeNineLiveClockSource from "@/prototypes/prototype-09/task/components/LiveClock.vue?raw"
import prototypeTenTaskSource from "@/prototypes/prototype-10/task/PrototypeView.vue?raw"
import prototypeTenBaseCardSource from "@/prototypes/prototype-10/task/components/BaseCard.vue?raw"
import prototypeElevenTaskSource from "@/prototypes/prototype-11/task/PrototypeView.vue?raw"
import prototypeElevenSearchInputSource from "@/prototypes/prototype-11/task/components/SearchInput.vue?raw"
import prototypeTwelveTaskSource from "@/prototypes/prototype-12/task/PrototypeView.vue?raw"
import prototypeThirteenTaskSource from "@/prototypes/prototype-13/task/PrototypeView.vue?raw"
import prototypeThirteenLessonTabsSource from "@/prototypes/prototype-13/task/components/LessonTabs.vue?raw"
import prototypeFourteenTaskSource from "@/prototypes/prototype-14/task/PrototypeView.vue?raw"
import prototypeFourteenUseToggleSource from "@/prototypes/prototype-14/task/composables/useToggle.js?raw"
import prototypeFifteenTaskSource from "@/prototypes/prototype-15/task/PrototypeView.vue?raw"
import prototypeFifteenSettingsPanelSource from "@/prototypes/prototype-15/task/components/SettingsPanel.vue?raw"
import prototypeFifteenThemeCardSource from "@/prototypes/prototype-15/task/components/ThemeCard.vue?raw"
import prototypeSixteenTaskSource from "@/prototypes/prototype-16/task/PrototypeView.vue?raw"
import prototypeSixteenActionPanelSource from "@/prototypes/prototype-16/task/components/ActionPanel.vue?raw"
import labOneTaskSource from "@/labs/lab-01/task/PrototypeView.vue?raw"
import labOneFiltersPanelSource from "@/labs/lab-01/task/components/FiltersPanel.vue?raw"
import labOneLessonFormSource from "@/labs/lab-01/task/components/LessonForm.vue?raw"
import labOneLessonListSource from "@/labs/lab-01/task/components/LessonList.vue?raw"
import labOneSummaryPanelSource from "@/labs/lab-01/task/components/SummaryPanel.vue?raw"
import labTwoTaskSource from "@/labs/lab-02/task/PrototypeView.vue?raw"
import labTwoSearchInputSource from "@/labs/lab-02/task/components/SearchInput.vue?raw"
import labTwoCourseListSource from "@/labs/lab-02/task/components/CourseList.vue?raw"
import labTwoCourseApiSource from "@/labs/lab-02/task/services/courseApi.js?raw"
import labThreeTaskSource from "@/labs/lab-03/task/PrototypeView.vue?raw"
import labThreeBaseShellSource from "@/labs/lab-03/task/components/BaseShell.vue?raw"
import labThreeTaskBoardSource from "@/labs/lab-03/task/components/TaskBoard.vue?raw"
import labThreeThemeInfoSource from "@/labs/lab-03/task/components/ThemeInfo.vue?raw"
import labThreeWorkspaceStatsSource from "@/labs/lab-03/task/components/WorkspaceStats.vue?raw"
import labThreeUseWorkspaceTabsSource from "@/labs/lab-03/task/composables/useWorkspaceTabs.js?raw"

const prototypeThirteenMainSource = `import { createApp } from "vue"
import { createRouter, createMemoryHistory } from "vue-router"
import PrototypeView from "./PrototypeView.vue"

const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      path: "/",
      component: PrototypeView
    }
  ]
})

const app = createApp(PrototypeView)
app.use(router)

router.push("/?lesson=reactivity")
router.isReady().then(() => {
  app.mount("#app")
})`

const labTwoMainSource = `import { createApp } from "vue"
import { createRouter, createMemoryHistory } from "vue-router"
import PrototypeView from "./PrototypeView.vue"

const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      path: "/",
      component: PrototypeView
    }
  ]
})

const app = createApp(PrototypeView)
app.use(router)

router.push("/?q=vue")
router.isReady().then(() => {
  app.mount("#app")
})`

export const prototypeSandboxConfigs = {
  1: {
    title: "Песочница Vue",
    description: "Редактируй файлы прототипа и сразу смотри, как меняются script, template и style.",
    entry: "src/PrototypeView.vue",
    files: {
      "src/PrototypeView.vue": prototypeOneTaskSource,
      "src/components/FilterPanel.vue": prototypeOneFilterPanelSource,
      "src/components/DataTable.vue": prototypeOneDataTableSource
    }
  },
  2: {
    title: "Песочница Vue",
    description: "Редактируй props в компонентах и сразу смотри, как данные передаются от родителя к дочернему компоненту.",
    entry: "src/PrototypeView.vue",
    files: {
      "src/PrototypeView.vue": prototypeTwoTaskSource,
      "src/components/Counter.vue": prototypeTwoCounterSource
    }
  },
  3: {
    title: "Песочница Vue",
    description: "Меняй логику работы со списком тегов и сразу проверяй поведение интерфейса.",
    entry: "src/PrototypeView.vue",
    files: {
      "src/PrototypeView.vue": prototypeThreeTaskSource,
      "src/components/TagInput.vue": prototypeThreeTagInputSource,
      "src/components/TagList.vue": prototypeThreeTagListSource
    }
  },
  4: {
    title: "Песочница Vue",
    description: "Редактируй вычисляемые свойства и сразу смотри, как меняются метрики интерфейса.",
    entry: "src/PrototypeView.vue",
    files: {
      "src/PrototypeView.vue": prototypeFourTaskSource
    }
  },
  5: {
    title: "Песочница Vue",
    description: "Меняй условный рендеринг и переключай состояния интерфейса прямо в песочнице.",
    entry: "src/PrototypeView.vue",
    files: {
      "src/PrototypeView.vue": prototypeFiveTaskSource
    }
  },
  6: {
    title: "Песочница Vue",
    description: "Редактируй watch и сразу смотри, как побочные эффекты влияют на состояние интерфейса.",
    entry: "src/PrototypeView.vue",
    files: {
      "src/PrototypeView.vue": prototypeSixTaskSource
    }
  },
  7: {
    title: "Песочница Vue",
    description: "Меняй загрузку данных, состояния интерфейса и mock API в одном окне.",
    entry: "src/PrototypeView.vue",
    files: {
      "src/PrototypeView.vue": prototypeSevenTaskSource,
      "src/components/CourseList.vue": prototypeSevenCourseListSource,
      "src/services/courseApi.js": prototypeSevenCourseApiSource
    }
  },
  8: {
    title: "Песочница Vue",
    description: "Редактируй внешний API, поиск и отображение постов прямо в редакторе.",
    entry: "src/PrototypeView.vue",
    files: {
      "src/PrototypeView.vue": prototypeEightTaskSource,
      "src/components/PostList.vue": prototypeEightPostListSource,
      "src/services/postApi.js": prototypeEightPostApiSource
    }
  },
  9: {
    title: "Песочница Vue",
    description: "Проверяй lifecycle hooks и поведение таймера прямо в песочнице.",
    entry: "src/PrototypeView.vue",
    files: {
      "src/PrototypeView.vue": prototypeNineTaskSource,
      "src/components/LiveClock.vue": prototypeNineLiveClockSource
    }
  },
  10: {
    title: "Песочница Vue",
    description: "Редактируй слоты и сразу смотри, как меняется композиция интерфейса.",
    entry: "src/PrototypeView.vue",
    files: {
      "src/PrototypeView.vue": prototypeTenTaskSource,
      "src/components/BaseCard.vue": prototypeTenBaseCardSource
    }
  },
  11: {
    title: "Песочница Vue",
    description: "Экспериментируй с кастомным v-model и связью между компонентами.",
    entry: "src/PrototypeView.vue",
    files: {
      "src/PrototypeView.vue": prototypeElevenTaskSource,
      "src/components/SearchInput.vue": prototypeElevenSearchInputSource
    }
  },
  12: {
    title: "Песочница Vue",
    description: "Меняй правила валидации и логику формы прямо в редакторе.",
    entry: "src/PrototypeView.vue",
    files: {
      "src/PrototypeView.vue": prototypeTwelveTaskSource
    }
  },
  13: {
    title: "Песочница Vue",
    description: "Редактируй query-параметры и сразу смотри, как меняется интерфейс вместе с URL.",
    entry: "src/main.js",
    files: {
      "src/main.js": prototypeThirteenMainSource,
      "src/PrototypeView.vue": prototypeThirteenTaskSource,
      "src/components/LessonTabs.vue": prototypeThirteenLessonTabsSource
    }
  },
  14: {
    title: "Песочница Vue",
    description: "Пробуй выносить логику в composables и сразу проверяй результат.",
    entry: "src/PrototypeView.vue",
    files: {
      "src/PrototypeView.vue": prototypeFourteenTaskSource,
      "src/composables/useToggle.js": prototypeFourteenUseToggleSource
    }
  },
  15: {
    title: "Песочница Vue",
    description: "Меняй provide/inject и смотри, как состояние проходит по дереву компонентов.",
    entry: "src/PrototypeView.vue",
    files: {
      "src/PrototypeView.vue": prototypeFifteenTaskSource,
      "src/components/SettingsPanel.vue": prototypeFifteenSettingsPanelSource,
      "src/components/ThemeCard.vue": prototypeFifteenThemeCardSource,
      "src/ThemeCard.vue": prototypeFifteenThemeCardSource
    }
  },
  16: {
    title: "Песочница Vue",
    description: "Редактируй defineEmits и обработчики событий родителя в одном окне.",
    entry: "src/PrototypeView.vue",
    files: {
      "src/PrototypeView.vue": prototypeSixteenTaskSource,
      "src/components/ActionPanel.vue": prototypeSixteenActionPanelSource
    }
  }
}

export function getPrototypeSandboxConfig(id) {
  return prototypeSandboxConfigs[Number(id)] ?? null
}

export const labSandboxConfigs = {
  1: {
    title: "Песочница лабораторной работы",
    description: "Редактируй файлы первой лабораторной и сразу проверяй каталог, фильтры, форму и связь компонентов.",
    entry: "src/PrototypeView.vue",
    files: {
      "src/PrototypeView.vue": labOneTaskSource,
      "src/components/FiltersPanel.vue": labOneFiltersPanelSource,
      "src/components/LessonForm.vue": labOneLessonFormSource,
      "src/components/LessonList.vue": labOneLessonListSource,
      "src/components/SummaryPanel.vue": labOneSummaryPanelSource
    }
  },
  2: {
    title: "Песочница лабораторной работы",
    description: "Редактируй асинхронный поиск, custom v-model, работу с API и синхронизацию query-параметра.",
    entry: "src/main.js",
    files: {
      "src/main.js": labTwoMainSource,
      "src/PrototypeView.vue": labTwoTaskSource,
      "src/components/SearchInput.vue": labTwoSearchInputSource,
      "src/components/CourseList.vue": labTwoCourseListSource,
      "src/services/courseApi.js": labTwoCourseApiSource
    }
  },
  3: {
    title: "Песочница лабораторной работы",
    description: "Редактируй итоговое рабочее пространство: slots, composable, задачи, статистику и provide/inject.",
    entry: "src/PrototypeView.vue",
    files: {
      "src/PrototypeView.vue": labThreeTaskSource,
      "src/components/BaseShell.vue": labThreeBaseShellSource,
      "src/components/TaskBoard.vue": labThreeTaskBoardSource,
      "src/components/ThemeInfo.vue": labThreeThemeInfoSource,
      "src/components/WorkspaceStats.vue": labThreeWorkspaceStatsSource,
      "src/composables/useWorkspaceTabs.js": labThreeUseWorkspaceTabsSource
    }
  }
}

export function getLabSandboxConfig(id) {
  return labSandboxConfigs[Number(id)] ?? null
}
