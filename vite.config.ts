import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  resolve: {
    /*
     * The browser only ever hydrates two small islands (the calculator and the callback form), so
     * it gets Preact's React-compatible runtime (about 11 KB gzipped) instead of react-dom
     * (about 60 KB). The build-time render (entry-server) keeps real React and MUI. Islands are
     * written against the plain React API and avoid useId, so either runtime renders them the same.
     */
    alias: isSsrBuild
      ? []
      : [
          { find: /^react-dom\/client$/, replacement: 'preact/compat/client' },
          { find: /^react-dom$/, replacement: 'preact/compat' },
          { find: /^react$/, replacement: 'preact/compat' },
          { find: /^react\/jsx-runtime$/, replacement: 'preact/jsx-runtime' },
          { find: /^react\/jsx-dev-runtime$/, replacement: 'preact/jsx-runtime' },
        ],
  },
  build: {
    // Small images and fonts stay files (cacheable, preloadable), not base64 in the CSS.
    assetsInlineLimit: 0,
  },
}))
