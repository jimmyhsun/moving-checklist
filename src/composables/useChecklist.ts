import { computed, reactive, ref, watch } from 'vue'
import {
  DEFAULT_CATEGORIES,
  uid,
  type Category,
  type ChecklistItem,
} from '../data/defaultItems'

const STORAGE_KEY = 'moving-checklist:v1'

interface PersistedState {
  /** id -> checked */
  checked: Record<string, boolean>
  /** categoryId -> 使用者自訂加入的項目 */
  customItems: Record<string, ChecklistItem[]>
  /** categoryId -> 使用者從預設中刪除的 id */
  removed: string[]
  /** 摺疊的分類 */
  collapsed: string[]
}

const emptyState = (): PersistedState => ({
  checked: {},
  customItems: {},
  removed: [],
  collapsed: [],
})

const loadState = (): PersistedState => {
  if (typeof localStorage === 'undefined') return emptyState()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyState()
    const parsed = JSON.parse(raw) as Partial<PersistedState>
    return {
      checked: parsed.checked ?? {},
      customItems: parsed.customItems ?? {},
      removed: parsed.removed ?? [],
      collapsed: parsed.collapsed ?? [],
    }
  } catch {
    return emptyState()
  }
}

export function useChecklist() {
  const state = reactive<PersistedState>(loadState())

  // 持久化
  watch(
    state,
    (v) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(v))
      } catch {
        /* quota 或隱私模式時忽略 */
      }
    },
    { deep: true }
  )

  const search = ref('')

  /** 合併預設 + 自訂 + 過濾已刪除 */
  const categories = computed<Category[]>(() => {
    const removed = new Set(state.removed)
    return DEFAULT_CATEGORIES.map((cat) => {
      const defaults = cat.items.filter((i) => !removed.has(i.id))
      const customs = state.customItems[cat.id] ?? []
      return {
        ...cat,
        items: [...defaults, ...customs],
      }
    })
  })

  /** 依搜尋關鍵字過濾（保留空分類讓使用者知道沒結果） */
  const filteredCategories = computed<Category[]>(() => {
    const q = search.value.trim().toLowerCase()
    if (!q) return categories.value
    return categories.value.map((cat) => ({
      ...cat,
      items: cat.items.filter((i) => i.name.toLowerCase().includes(q)),
    }))
  })

  const totalCount = computed(() =>
    categories.value.reduce((n, c) => n + c.items.length, 0)
  )
  const checkedCount = computed(() =>
    categories.value.reduce(
      (n, c) => n + c.items.filter((i) => state.checked[i.id]).length,
      0
    )
  )
  const progress = computed(() =>
    totalCount.value === 0
      ? 0
      : Math.round((checkedCount.value / totalCount.value) * 100)
  )
  const allDone = computed(
    () => totalCount.value > 0 && checkedCount.value === totalCount.value
  )

  const categoryProgress = (cat: Category) => {
    if (cat.items.length === 0) return 0
    const done = cat.items.filter((i) => state.checked[i.id]).length
    return Math.round((done / cat.items.length) * 100)
  }

  const isChecked = (id: string) => !!state.checked[id]

  const toggle = (id: string) => {
    state.checked[id] = !state.checked[id]
    if (!state.checked[id]) delete state.checked[id]
  }

  const isCollapsed = (id: string) => state.collapsed.includes(id)
  const toggleCollapsed = (id: string) => {
    if (isCollapsed(id)) {
      state.collapsed = state.collapsed.filter((x) => x !== id)
    } else {
      state.collapsed = [...state.collapsed, id]
    }
  }

  const addItem = (categoryId: string, name: string) => {
    const trimmed = name.trim()
    if (!trimmed) return
    const list = state.customItems[categoryId] ?? []
    state.customItems[categoryId] = [
      ...list,
      { id: uid(), name: trimmed, custom: true },
    ]
  }

  /** 刪除項目：自訂項目直接移除，預設項目則加入 removed */
  const removeItem = (categoryId: string, item: ChecklistItem) => {
    if (item.custom) {
      state.customItems[categoryId] = (state.customItems[categoryId] ?? []).filter(
        (i) => i.id !== item.id
      )
    } else if (!state.removed.includes(item.id)) {
      state.removed = [...state.removed, item.id]
    }
    delete state.checked[item.id]
  }

  const clearChecks = () => {
    state.checked = {}
  }

  const resetAll = () => {
    state.checked = {}
    state.customItems = {}
    state.removed = []
    state.collapsed = []
  }

  return {
    state,
    search,
    categories,
    filteredCategories,
    totalCount,
    checkedCount,
    progress,
    allDone,
    categoryProgress,
    isChecked,
    toggle,
    isCollapsed,
    toggleCollapsed,
    addItem,
    removeItem,
    clearChecks,
    resetAll,
  }
}
