import { useCallback, useEffect } from 'react'

export const useSmoothScroll = () => {
  const scrollToSection = useCallback((href, duration = 1500) => {
    // Close mobile menu if open
    const mobileMenu = document.querySelector('.mobile-menu')
    if (mobileMenu) {
      mobileMenu.classList.add('hidden')
    }
    
    // Get target element
    const targetId = href.replace('#', '')
    const targetElement = document.getElementById(targetId)
    
    if (targetElement) {
      // Calculate offset for fixed header
      const headerHeight = 80
      const startPosition = window.pageYOffset
      const targetPosition = targetElement.getBoundingClientRect().top + startPosition - headerHeight
      const distance = targetPosition - startPosition
      
      // Temporarily disable smooth behavior to avoid conflicts
      document.documentElement.classList.add('no-smooth-scroll')
      
      // Custom smooth scroll animation
      let start = null
      
      const animation = (timestamp) => {
        if (!start) start = timestamp
        const progress = timestamp - start
        const percentage = Math.min(progress / duration, 1)
        
        // Easing function for smoother animation
        const easeInOutCubic = (t) => {
          return t < 0.5 
            ? 4 * t * t * t 
            : 1 - Math.pow(-2 * t + 2, 3) / 2
        }
        
        window.scrollTo(0, startPosition + distance * easeInOutCubic(percentage))
        
        if (progress < duration) {
          window.requestAnimationFrame(animation)
        } else {
          // Re-enable smooth behavior after scroll
          document.documentElement.classList.remove('no-smooth-scroll')
          
          // Update URL without reload
          if (window.history.pushState) {
            window.history.pushState(null, null, href)
          } else {
            window.location.hash = href
          }
          
          // Trigger scroll event to update animations
          window.dispatchEvent(new Event('scroll'))
        }
      }
      
      // Start animation
      window.requestAnimationFrame(animation)
    }
  }, [])
  
  return scrollToSection
}