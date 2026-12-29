import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

/**
 * Moves to the linked section, or to the top, when a link opens a page.
 * Back and forward are left to the browser, which returns to where you were.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  const type = useNavigationType()
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
    else if (type !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, type])
  return null
}
