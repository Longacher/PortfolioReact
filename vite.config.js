import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

    server: {
    port: 5000,       // <-- Указываем нужный порт
    host: '0.0.0.0',  // <-- Важно для доступа с других устройств (см. Шаг 2)
  },
})
