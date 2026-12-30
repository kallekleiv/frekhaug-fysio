import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { metaFor } from '../seo'

// Runs on client-side navigation only: jump to the top, update the tab title and
// fade the main content in. Plain DOM work, so nothing re-renders or remounts.
export default function PageChange() {
  const { pathname } = useLocation()
  const previous = useRef(pathname)

  useEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname
    document.title = metaFor(pathname).title
    // 'instant' overrides the smooth scrolling set in CSS.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    const main = document.getElementById('innhold')
    if (main) {
      main.classList.remove('page-enter')
      void main.offsetWidth // restart the animation
      main.classList.add('page-enter')
    }
  }, [pathname])

  return null
}
