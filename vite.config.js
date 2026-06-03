import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      // Proxy API requests to Laravel backend running on port 8000
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        secure: false,
        // Rewrite to remove /api prefix if Laravel routes are defined without it
        // Here Laravel routes are prefixed with /api in the frontend request, so we keep it.
        // If needed, you can uncomment the rewrite line below:
        // rewrite: (path) => path.replace(/^\/api/, '/api'),
      },
    },
  },
});
