import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Proxy /api to the backend, so no CORS change is needed there.
const proxy = { '/api': { target: 'http://localhost:5000', changeOrigin: true } };
export default defineConfig({ plugins: [react()], server: { proxy }, preview: { proxy } });
