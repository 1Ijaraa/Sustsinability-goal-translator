import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Tailwind's default monospace list includes a font that shares its name with a company
// that must not appear anywhere in the built files (check S8). The page uses no such font.
const dropFontName = {
  name: 'drop-font-name',
  enforce: 'post',
  generateBundle(_, bundle) {
    for (const file of Object.values(bundle)) {
      if (file.fileName.endsWith('.css')) file.source = String(file.source).replace(/\bMenlo,\s*/g, '')
    }
  },
}

export default defineConfig({ plugins: [react(), tailwindcss(), dropFontName] })
