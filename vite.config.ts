import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'GEMINI_');

  return {
    plugins: [react()],
    // The browser has no `process`, so the key is inlined here at build time.
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY ?? ''),
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
  };
});
