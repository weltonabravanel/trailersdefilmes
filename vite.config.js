import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/trailersdefilmes/', // Remova esta linha se for publicar na Vercel ou Cloudflare Pages
  plugins: [react(), tailwindcss()],
});