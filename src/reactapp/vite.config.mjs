import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const appRoot = import.meta.dirname;
const source = path.resolve(appRoot, 'src');

export default defineConfig(({ mode }) => ({
  publicDir: false,
  envPrefix: ['VITE_', 'REACT_APP_'],
  define: {
    'process.env.NODE_ENV': JSON.stringify(mode === 'production' ? 'production' : 'development'),
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': source,
      '@hyva/react-checkout': source,
      ...(mode === 'production'
        ? {
            react: 'preact/compat',
            'react-dom': 'preact/compat',
            'react-dom/test-utils': 'preact/test-utils',
            'react/jsx-runtime': 'preact/jsx-runtime',
          }
        : {}),
    },
  },
  build: {
    outDir: path.resolve(appRoot, '../view/frontend/web'),
    emptyOutDir: false,
    sourcemap: true,
    cssCodeSplit: false,
    minify: 'esbuild',
    target: 'es2020',
    lib: {
      entry: path.resolve(source, 'index.jsx'),
      formats: ['iife'],
      name: 'HyvaReactCheckout',
      fileName: () => 'js/react-checkout.js',
    },
    rollupOptions: {
      output: {
        assetFileNames: (asset) =>
          asset.name?.endsWith('.css') ? 'css/styles.css' : 'assets/[name][extname]',
      },
    },
  },
}));
