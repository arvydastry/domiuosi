import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * On route change:
 * 1. Scroll to top
 * 2. Send explicit page_view to GA4 (skips initial load — handled by gtag config in index.html)
 */
export default function ScrollToTop() {
  const { pathname } = useLocation()
  const isFirst = useRef(true)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })

    if (isFirst.current) {
      isFirst.current = false
      return
    }

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: pathname,
        page_location: window.location.href,
        page_title: document.title
      })
    }
  }, [pathname])

  return null
}
