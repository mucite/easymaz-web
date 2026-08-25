import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        /**
         * Three chunks instead of one 560 kB bundle.
         *
         * The page is a single route, so nothing here is deferred — every byte
         * is still fetched on the first visit. What the split buys is caching:
         * React and MUI change when we upgrade them, the copy changes whenever
         * a price or a line of Amharic does, and the app chunk is the only one
         * of the three small enough that re-downloading it is free. Shipping
         * them as one file meant a comma in en.ts expired the framework too.
         */
        advancedChunks: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'mui', test: /node_modules[\\/](@mui|@emotion)[\\/]/ },
          ],
        },
      },
    },
  },
})
