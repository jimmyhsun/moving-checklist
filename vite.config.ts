import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// base 會在部署到 GitHub Pages 時派上用場，
// 若你的 repo 名稱不是 moving-checklist，請自行更改，或透過環境變數 VITE_BASE 覆寫。
const base = process.env.VITE_BASE ?? '/moving-checklist/'

export default defineConfig({
  base,
  plugins: [vue(), tailwindcss()],
})
