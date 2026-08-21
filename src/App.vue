<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useChecklist } from './composables/useChecklist'
import { fireConfetti } from './composables/useConfetti'

const {
  search,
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
} = useChecklist()

/* ---------- Dark mode ---------- */
const darkKey = 'moving-checklist:dark'
const dark = ref<boolean>(
  (() => {
    const v = localStorage.getItem(darkKey)
    if (v === '1') return true
    if (v === '0') return false
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
  })()
)
watch(
  dark,
  (v) => {
    document.documentElement.classList.toggle('dark', v)
    localStorage.setItem(darkKey, v ? '1' : '0')
  },
  { immediate: true }
)

/* ---------- 完成慶祝 ---------- */
const celebrated = ref(false)
watch(allDone, (v) => {
  if (v && !celebrated.value) {
    celebrated.value = true
    fireConfetti(160)
  }
  if (!v) celebrated.value = false
})

/* ---------- 打勾時的彈跳動畫 ---------- */
const popIds = ref<Set<string>>(new Set())
const handleToggle = (id: string) => {
  toggle(id)
  if (isChecked(id)) {
    popIds.value.add(id)
    window.setTimeout(() => popIds.value.delete(id), 400)
  }
}

/* ---------- 新增項目 ---------- */
const addingFor = ref<string | null>(null)
const newItemName = ref('')
const addInputRef = ref<HTMLInputElement | null>(null)
const openAdd = async (categoryId: string) => {
  addingFor.value = categoryId
  newItemName.value = ''
  await Promise.resolve()
  addInputRef.value?.focus()
}
const submitAdd = () => {
  if (!addingFor.value) return
  addItem(addingFor.value, newItemName.value)
  newItemName.value = ''
}

/* ---------- 動態鼓勵語 ---------- */
const encouragement = computed(() => {
  const p = progress.value
  if (totalCount.value === 0) return '先加入一些項目吧 ✨'
  if (p === 0) return '準備好了嗎？深呼吸，開始打包吧 💪'
  if (p < 25) return '好的開始！一件一件慢慢來 🐣'
  if (p < 50) return '進度不錯，繼續保持 🚀'
  if (p < 75) return '過一半囉！家的雛形出現了 🏡'
  if (p < 100) return '就差最後一哩路，加油加油！🔥'
  return '太棒了，全部打包完成！新家見 🎉'
})

/* ---------- 一鍵清除確認 ---------- */
const confirming = ref<null | 'clear' | 'reset'>(null)
const doClear = () => {
  clearChecks()
  confirming.value = null
}
const doReset = () => {
  resetAll()
  confirming.value = null
}

/* ---------- 首次載入淡入 ---------- */
const mounted = ref(false)
onMounted(() => (mounted.value = true))
</script>

<template>
  <div class="min-h-screen text-slate-800 dark:text-slate-100">
    <!-- Header -->
    <header
      class="sticky top-0 z-40 backdrop-blur-lg bg-white/60 dark:bg-slate-900/60 border-b border-white/40 dark:border-slate-700/50"
    >
      <div class="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
        <div
          class="text-2xl md:text-3xl select-none animate-[pop_500ms_ease]"
          aria-hidden="true"
        >
          📦
        </div>
        <div class="flex-1 min-w-0">
          <h1
            class="text-lg md:text-xl font-bold tracking-tight bg-gradient-to-r from-brand-500 to-rose-500 bg-clip-text text-transparent"
          >
            搬家打包清單
          </h1>
          <p class="text-xs md:text-sm text-slate-500 dark:text-slate-400">
            {{ encouragement }}
          </p>
        </div>
        <button
          class="rounded-full p-2 hover:bg-white/70 dark:hover:bg-slate-700/60 transition-colors"
          :aria-label="dark ? '切換為淺色模式' : '切換為深色模式'"
          @click="dark = !dark"
        >
          <span v-if="dark">🌙</span>
          <span v-else>☀️</span>
        </button>
      </div>

      <!-- Progress bar -->
      <div class="max-w-4xl mx-auto px-4 pb-3">
        <div class="flex items-baseline justify-between mb-1">
          <span class="text-xs text-slate-500 dark:text-slate-400">
            已完成 {{ checkedCount }} / {{ totalCount }}
          </span>
          <span
            class="text-sm font-bold tabular-nums text-brand-600 dark:text-brand-300"
          >
            {{ progress }}%
          </span>
        </div>
        <div
          class="relative h-3 rounded-full bg-white/60 dark:bg-slate-800/70 overflow-hidden shadow-inner"
        >
          <div
            class="h-full rounded-full bg-gradient-to-r from-brand-400 via-fuchsia-500 to-rose-500 transition-all duration-500 ease-out"
            :style="{ width: `${progress}%` }"
          ></div>
          <div
            v-if="progress > 0 && progress < 100"
            class="absolute inset-0 progress-shimmer"
          ></div>
        </div>
      </div>
    </header>

    <main
      class="max-w-4xl mx-auto px-4 pt-6 pb-24 transition-opacity duration-500"
      :class="mounted ? 'opacity-100' : 'opacity-0'"
    >
      <!-- Toolbar -->
      <section
        class="card mb-6 rounded-2xl bg-white/70 dark:bg-slate-800/60 border border-white/60 dark:border-slate-700/60 shadow-sm p-3 md:p-4 flex flex-col md:flex-row gap-3"
      >
        <div class="relative flex-1">
          <span
            class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
            >🔍</span
          >
          <input
            v-model="search"
            type="search"
            placeholder="搜尋項目，例：充電器、牙刷"
            class="w-full pl-9 pr-3 py-2 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/60 focus:outline-none focus:ring-2 focus:ring-brand-400 text-sm"
          />
        </div>
        <div class="flex gap-2">
          <button
            class="px-3 py-2 rounded-xl text-sm font-medium bg-amber-100 hover:bg-amber-200 dark:bg-amber-500/20 dark:hover:bg-amber-500/30 text-amber-800 dark:text-amber-200 transition"
            @click="confirming = 'clear'"
          >
            🧽 清除勾選
          </button>
          <button
            class="px-3 py-2 rounded-xl text-sm font-medium bg-rose-100 hover:bg-rose-200 dark:bg-rose-500/20 dark:hover:bg-rose-500/30 text-rose-800 dark:text-rose-200 transition"
            @click="confirming = 'reset'"
          >
            ♻️ 重設所有
          </button>
        </div>
      </section>

      <!-- Categories -->
      <section class="space-y-4">
        <article
          v-for="cat in filteredCategories"
          :key="cat.id"
          class="card rounded-2xl bg-white/75 dark:bg-slate-800/60 border border-white/60 dark:border-slate-700/60 shadow-sm overflow-hidden"
        >
          <!-- Category header -->
          <button
            class="w-full flex items-center gap-3 p-4 text-left hover:bg-white/40 dark:hover:bg-slate-700/30 transition"
            @click="toggleCollapsed(cat.id)"
            :aria-expanded="!isCollapsed(cat.id)"
          >
            <span
              class="w-10 h-10 grid place-items-center rounded-xl text-xl bg-gradient-to-br shadow-sm"
              :class="cat.gradient"
            >
              {{ cat.emoji }}
            </span>
            <div class="flex-1 min-w-0">
              <div class="flex items-baseline gap-2">
                <h2 class="font-bold text-base md:text-lg">
                  {{ cat.title }}
                </h2>
                <span class="text-xs text-slate-500 dark:text-slate-400">
                  {{ cat.items.filter((i) => isChecked(i.id)).length }}/{{
                    cat.items.length
                  }}
                </span>
              </div>
              <div
                class="mt-1 h-1.5 rounded-full bg-slate-200/70 dark:bg-slate-700/70 overflow-hidden"
              >
                <div
                  class="h-full rounded-full bg-gradient-to-r transition-all duration-500"
                  :class="cat.gradient"
                  :style="{ width: `${categoryProgress(cat)}%` }"
                ></div>
              </div>
            </div>
            <span
              class="text-slate-400 transition-transform duration-300"
              :class="isCollapsed(cat.id) ? 'rotate-0' : 'rotate-180'"
              aria-hidden="true"
            >
              ▾
            </span>
          </button>

          <!-- Items -->
          <div v-show="!isCollapsed(cat.id)" class="px-2 pb-3">
            <p
              v-if="cat.items.length === 0"
              class="px-3 py-4 text-sm text-slate-400"
            >
              沒有符合的項目
            </p>

            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-1">
              <li v-for="item in cat.items" :key="item.id">
                <label
                  class="group flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer hover:bg-white/70 dark:hover:bg-slate-700/40 transition"
                >
                  <span
                    class="relative w-6 h-6 shrink-0 rounded-lg border-2 grid place-items-center transition-colors"
                    :class="[
                      isChecked(item.id)
                        ? 'bg-gradient-to-br border-transparent text-white ' + cat.gradient
                        : 'border-slate-300 dark:border-slate-500 bg-white/60 dark:bg-slate-900/40',
                      popIds.has(item.id) ? 'pop' : '',
                    ]"
                  >
                    <svg
                      v-if="isChecked(item.id)"
                      viewBox="0 0 24 24"
                      class="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <input
                      type="checkbox"
                      class="sr-only"
                      :checked="isChecked(item.id)"
                      @change="handleToggle(item.id)"
                    />
                  </span>
                  <span
                    class="flex-1 text-sm md:text-base line-through-anim"
                    :class="
                      isChecked(item.id)
                        ? 'done text-slate-400 dark:text-slate-500'
                        : ''
                    "
                  >
                    {{ item.name }}
                    <span
                      v-if="item.custom"
                      class="ml-1 text-[10px] uppercase tracking-wide text-brand-500 dark:text-brand-300"
                      >custom</span
                    >
                  </span>
                  <button
                    class="opacity-60 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 text-slate-400 hover:text-rose-500 active:text-rose-500 text-sm px-2 py-1 rounded-lg transition"
                    :aria-label="`刪除 ${item.name}`"
                    @click.prevent="removeItem(cat.id, item)"
                  >
                    ✕
                  </button>
                </label>
              </li>
            </ul>

            <!-- Add new item -->
            <div class="px-2 pt-2">
              <div v-if="addingFor === cat.id" class="flex gap-2">
                <input
                  ref="addInputRef"
                  v-model="newItemName"
                  type="text"
                  placeholder="新增自己的項目…"
                  class="flex-1 px-3 py-2 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/60 focus:outline-none focus:ring-2 focus:ring-brand-400 text-sm"
                  @keydown.enter="submitAdd"
                  @keydown.esc="addingFor = null"
                />
                <button
                  class="px-3 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium transition"
                  @click="submitAdd"
                >
                  加入
                </button>
                <button
                  class="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-sm transition"
                  @click="addingFor = null"
                >
                  取消
                </button>
              </div>
              <button
                v-else
                class="w-full mt-1 flex items-center justify-center gap-1 px-3 py-2 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 text-sm text-slate-500 hover:text-brand-600 hover:border-brand-400 transition"
                @click="openAdd(cat.id)"
              >
                <span aria-hidden="true">＋</span> 新增項目到「{{ cat.title }}」
              </button>
            </div>
          </div>
        </article>
      </section>

      <!-- Footer info -->
      <footer class="mt-10 text-center text-xs text-slate-500 dark:text-slate-400">
        <p>所有勾選都會自動存在你的裝置，不會上傳。</p>
        <p class="mt-1">祝你搬家順利，新家舒舒服服 🏠✨</p>
      </footer>
    </main>

    <!-- Confirm modal -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      leave-active-class="transition duration-150 ease-in"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="confirming"
        class="fixed inset-0 z-50 grid place-items-center bg-slate-900/50 backdrop-blur-sm px-4"
        @click.self="confirming = null"
      >
        <div
          class="w-full max-w-sm rounded-2xl bg-white dark:bg-slate-800 shadow-xl p-5 border border-slate-200/70 dark:border-slate-700"
        >
          <h3 class="text-lg font-bold mb-2">
            {{ confirming === 'clear' ? '要清除所有勾選嗎？' : '要重設整份清單嗎？' }}
          </h3>
          <p class="text-sm text-slate-500 dark:text-slate-400 mb-4">
            {{
              confirming === 'clear'
                ? '會保留清單項目，只把勾選狀態全部歸零。'
                : '會清除勾選、刪除自訂項目，並還原預設項目。'
            }}
          </p>
          <div class="flex justify-end gap-2">
            <button
              class="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-sm"
              @click="confirming = null"
            >
              再想想
            </button>
            <button
              class="px-3 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-sm font-medium transition"
              @click="confirming === 'clear' ? doClear() : doReset()"
            >
              確定
            </button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- 100% 完成的浮動小提示 -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      leave-active-class="transition duration-200 ease-in"
      enter-from-class="opacity-0 translate-y-4"
      leave-to-class="opacity-0 translate-y-4"
    >
      <div
        v-if="allDone"
        class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-3 rounded-full bg-gradient-to-r from-brand-500 to-rose-500 text-white shadow-lg text-sm font-medium"
      >
        🎉 所有東西都打包好了！Enjoy your new home 🏡
      </div>
    </Transition>
  </div>
</template>
