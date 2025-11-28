import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/fortopolio-winda-vanecya/',   // path otomatis sesuai nama repo
  assetsInclude: ['**/*.glb'],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
