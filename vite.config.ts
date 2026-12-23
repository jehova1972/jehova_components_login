import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue()],
  build: {
    outDir: '/media/cangrejo2001/www00/www/modelo_inteligencia/groq/static/login',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: 'login-widget.js',
        chunkFileNames: 'login-chunk.js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'login-widget.css'
          }
          return '[name][extname]'
        },
      },
    },
  },
})
