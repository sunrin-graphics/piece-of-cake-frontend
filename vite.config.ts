import babel from '@rolldown/plugin-babel';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import svgr from 'vite-plugin-svgr';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const isDevelopment = process.env.NODE_ENV === 'development';

  return {
    base: isDevelopment ? '/' : '/2026/',
    resolve: { alias: { '@': path.resolve(__dirname, './src') } },
    plugins: [
      react(),
      svgr(),
      babel({ presets: [reactCompilerPreset()] }),
      vanillaExtractPlugin({ identifiers: ({ hash }) => `piece-of-cake-${hash}` }),
    ],
    ...isDevelopment && { server: { proxy: { '/api': {
      target: env.API_PROXY_TARGET || 'http://localhost:3000',
      changeOrigin: true,
      rewrite: proxyPath => proxyPath.replace(/^\/api/, ''),
    } } } },
  };
});
