import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command, mode, isPreview }) => {
  const localSectionAudio = command === 'serve' && !isPreview && mode === 'local-audio'
  // Docker Compose serves the Django API and Wagtail from the same service.
  const django = process.env.WOODLAND_DJANGO_ORIGIN || 'http://127.0.0.1:8001'
  const proxy = Object.fromEntries(
    ['/api', '/cms-api/', '/media/'].map(path => [path, { target: django, changeOrigin: true }])
  )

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
      proxy
    },
    preview: { proxy }
  }
})
