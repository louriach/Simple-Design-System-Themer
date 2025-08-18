import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'url'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
      // SDS path aliases - needed for figma-sds components to resolve their imports
      'compositions': fileURLToPath(new URL('./figma-sds/src/ui/compositions', import.meta.url)),
      'data': fileURLToPath(new URL('./figma-sds/src/ui/data', import.meta.url)),
      'hooks': fileURLToPath(new URL('./figma-sds/src/ui/hooks', import.meta.url)),
      'icons': fileURLToPath(new URL('./figma-sds/src/ui/icons', import.meta.url)),
      'images': fileURLToPath(new URL('./figma-sds/src/ui/images', import.meta.url)),
      'layout': fileURLToPath(new URL('./figma-sds/src/ui/layout', import.meta.url)),
      'primitives': fileURLToPath(new URL('./figma-sds/src/ui/primitives', import.meta.url)),
      'utils': fileURLToPath(new URL('./figma-sds/src/ui/utils', import.meta.url)),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
}) 