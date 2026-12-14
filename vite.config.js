import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  // Public assets only belong in the client output, not the rendering tool.
  build: { copyPublicDir: !isSsrBuild },
  plugins: [react()],
}))
