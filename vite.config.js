import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command, mode, isPreview }) => {
  const localSectionAudio = command === 'serve' && !isPreview && mode === 'local-audio'

  return {
    plugins: [react()],
    define: {
      __WOODLAND_LOCAL_SECTION_AUDIO__: JSON.stringify(localSectionAudio),
    },
    server: {
      port: 5173,
      open: true,
      ...(localSectionAudio ? { host: '127.0.0.1' } : {
        fs: {
          // Retain Vite's default deny patterns when adding the staging directory.
          deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/local-audio/**'],
        },
      }),
      proxy: {
        '/api/upload-gallery-image/': { target: 'http://127.0.0.1:8001', changeOrigin: true },
        '/cms-api/': { target: 'http://127.0.0.1:8001', changeOrigin: true },
        '/media/': { target: 'http://127.0.0.1:8001', changeOrigin: true },
        '/api': {
          target: 'http://127.0.0.1:8000',   // Django dev server
          changeOrigin: true,
        }
      }
    }
  }
})
