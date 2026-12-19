import { useEffect } from 'react'
import Head from 'next/head'
import { useRouter } from 'next/router'
import type { AppProps } from 'next/app'
import { AppProvider } from '@/context/AppContext'
import { StudentPortalProvider } from '@/context/StudentPortalContext'
import '@/styles/globals.css'
import '@/styles/design-system-v2.css'

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter()

  // Limpieza global de scroll y touch-action en transiciones de página
  useEffect(() => {
    const handleRouteChange = () => {
      if (typeof document !== 'undefined') {
        document.body.style.overflow = ''
        document.body.style.touchAction = ''
      }
    }
    router.events.on('routeChangeComplete', handleRouteChange)
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange)
    }
  }, [router])

  // Registro del Service Worker PWA en producción
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      'serviceWorker' in navigator &&
      process.env.NODE_ENV === 'production'
    ) {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {})
    }
  }, [])

  return (
    <AppProvider>
      <StudentPortalProvider>
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        </Head>
        <Component {...pageProps} />
      </StudentPortalProvider>
    </AppProvider>
  )
}
