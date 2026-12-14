import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Vitest 3 corre sobre Vite 7, donde el plugin de React 6 (hecho para Vite 8) no configura el JSX.
  // Sin esto las pruebas fallan con "React is not defined". Solo aplica al correr las pruebas.
  ...(process.env.VITEST ? { esbuild: { jsx: 'automatic' } } : {}),
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
    css: true,
  },
})
