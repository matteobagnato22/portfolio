import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig(({ command }) => ({
  base: '/',
  // The Worker runtime is needed for production builds. Local development
  // stays on Vite's native server so HMR modules and React refresh can load.
  plugins: [
    react(),
    ...(command === 'build' ? [cloudflare()] : []),
  ],
}));
