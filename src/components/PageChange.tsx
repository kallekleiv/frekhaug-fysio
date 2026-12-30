import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { metaFor } from '../seo'

// Runs on every navigation: start at the top and update the tab title.
export default function PageChange() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = metaFor(pathname).title
  }, [pathname])
  return null
}
