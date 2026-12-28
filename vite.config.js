import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Tailwind's built-in monospace fallback names a font that is also a company name which must
// not appear in the built files (check S8). The page shows no code, so plain monospace is enough.
const plainMonoFallback = {
  name: 'plain-mono-fallback',
  enforce: 'post',
  generateBundle(_, bundle) {
    for (const file of Object.values(bundle)) {
      if (file.fileName.endsWith('.css')) {
        file.source = String(file.source).replace(/var\(--default-mono-font-family,[^)]*\)/g, 'var(--default-mono-font-family,monospace)')
      }
    }
  },
}

export default defineConfig({ plugins: [react(), tailwindcss(), plainMonoFallback] })
