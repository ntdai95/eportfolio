import { useEffect, useRef } from 'react'

export default function BackToTop() {
  const btnRef = useRef(null)

  useEffect(() => {
    const btn = btnRef.current
    if (!btn) return

    const footer = document.querySelector('.site-footer')

    const onScroll = () => {
      if (window.scrollY > 400) {
        btn.classList.add('visible')
      } else {
        btn.classList.remove('visible')
      }
      // Ride above the footer once it is in view, so the button never covers its text
      const overlap = footer ? Math.max(0, window.innerHeight - footer.getBoundingClientRect().top) : 0
      btn.style.bottom = overlap > 0 ? `calc(2rem + ${overlap}px)` : ''
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      ref={btnRef}
      type="button"
      className="back-to-top"
      onClick={scrollToTop}
      aria-label="Back to top"
    >
      ↑
    </button>
  )
}
