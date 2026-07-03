import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          login: path.resolve(__dirname, 'login.html'),
          admin: path.resolve(__dirname, 'dashboard-admin.html'),
          pengelola: path.resolve(__dirname, 'dashboard-pengelola.html'),
          umkm: path.resolve(__dirname, 'dashboard-umkm.html'),
          wisatawan: path.resolve(__dirname, 'dashboard-wisatawan.html'),
          wisata: path.resolve(__dirname, 'wisata.html'),
          paket: path.resolve(__dirname, 'paket.html'),
          reservasi: path.resolve(__dirname, 'reservasi.html'),
          umkm_page: path.resolve(__dirname, 'umkm.html'),
          feedback: path.resolve(__dirname, 'feedback.html'),
        }
      }
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
