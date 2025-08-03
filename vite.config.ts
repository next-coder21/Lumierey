import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss'; // Correct import for Tailwind

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    postcss: {
      plugins: [tailwindcss()], // Proper Tailwind CSS integration
    },
  },
  resolve: {
    alias: {
      '@': '/src', // Enable path aliases (optional but recommended)
    },
  },
});