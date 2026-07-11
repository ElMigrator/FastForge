import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Bind-mount filesystem events don't reach the container on Docker Desktop
    // (Windows/macOS), so the watcher must poll or hot reload silently dies.
    watch: {
      usePolling: true,
      interval: 300,
    },
    proxy: {
      '/api': {
        // In compose, the backend is reachable by service name. Override with
        // VITE_PROXY_TARGET=http://localhost:8000 when running Vite on the host.
        target: process.env.VITE_PROXY_TARGET || 'http://backend:8000',
        changeOrigin: true,
      },
    },
  },
})
