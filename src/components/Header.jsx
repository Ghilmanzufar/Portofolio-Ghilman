import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaMoon, FaSun, FaBars, FaTimes } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'
import { useMobileNavigation } from '../hooks/useMobileNavigation'

const Header = () => {
  const { darkMode, setDarkMode, isTransitioning } = useTheme()
  const { isOpen, toggleMenu, closeMenu } = useMobileNavigation()
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const hamburgerRef = useRef(null)
  
  // Efek untuk menangani scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.pageYOffset > 50)
      
      // Update sections array to include tech-stack
      const sections = ['home', 'about', 'skills', 'tech-stack', 'projects', 'contact']
      const scrollPosition = window.scrollY + 100
      
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetBottom = offsetTop + element.offsetHeight
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  // Fungsi smooth scroll yang diperbaiki
  const scrollToSection = useCallback((href, duration = 1500) => {
    closeMenu() // Tutup menu terlebih dahulu
    
    const targetId = href.replace('#', '')
    const targetElement = document.getElementById(targetId)
    
    if (targetElement) {
      const headerHeight = 80
      const startPosition = window.pageYOffset
      const targetPosition = targetElement.getBoundingClientRect().top + startPosition - headerHeight
      const distance = targetPosition - startPosition
      
      // Nonaktifkan smooth scroll default sementara
      document.documentElement.classList.add('no-smooth-scroll')
      
      // Custom smooth scroll animation
      let start = null
      
      const animation = (timestamp) => {
        if (!start) start = timestamp
        const progress = timestamp - start
        const percentage = Math.min(progress / duration, 1)
        
        // Easing function untuk animasi yang lebih halus
        const easeInOutCubic = (t) => {
          return t < 0.5 
            ? 4 * t * t * t 
            : 1 - Math.pow(-2 * t + 2, 3) / 2
        }
        
        window.scrollTo(0, startPosition + distance * easeInOutCubic(percentage))
        
        if (progress < duration) {
          window.requestAnimationFrame(animation)
        } else {
          // Update active section setelah scroll selesai
          setActiveSection(targetId)
          // Aktifkan kembali smooth scroll default
          document.documentElement.classList.remove('no-smooth-scroll')
        }
      }
      
      // Mulai animasi
      window.requestAnimationFrame(animation)
    }
  }, [closeMenu])
  
  // Handler untuk tombol hamburger
  const handleHamburgerClick = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    
    // Cegah scroll saat tombol diklik
    toggleMenu(e)
  }, [toggleMenu])
  
  // Handler untuk item menu
  const handleMenuItemClick = useCallback((e, href) => {
    e.preventDefault()
    e.stopPropagation()
    
    // Gunakan durasi yang lebih lambat untuk mobile menu
    scrollToSection(href, 1500)
  }, [scrollToSection])
  
  // Handler untuk tombol close
  const handleCloseClick = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    closeMenu(e)
  }, [closeMenu])
  
  // Update navItems untuk include Tech Stack
  const navItems = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'My Career', href: '#career', id: 'career' },
    { name: 'Tech Stack', href: '#tech-stack', id: 'tech-stack' },
    { name: 'Project', href: '#projects', id: 'projects' },
    { name: 'Contact', href: '#contact', id: 'contact' }
  ]
  
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`navbar-fixed navbar-transition ${
        scrolled 
          ? (darkMode 
              ? 'navbar-dark navbar-blur navbar-shadow navbar-mobile-scrolled' 
              : 'navbar-light navbar-blur navbar-shadow navbar-mobile-scrolled'
            )
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl font-bold gradient-text"
          >
            Ghilman Zufar
          </motion.div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(item.href, 1500)
                }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.indexOf(item) * 0.1 }}
                className={`nav-text-transition font-medium relative px-3 py-2 rounded-lg ${
                  activeSection === item.id
                    ? (darkMode ? 'nav-active-dark' : 'nav-active-light')
                    : (darkMode ? 'nav-text-dark' : 'nav-text-light')
                }`}
              >
                {item.name}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"
                  />
                )}
              </motion.a>
            ))}
            
            {/* Dark Mode Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setDarkMode(!darkMode)}
              disabled={isTransitioning}
              className={`p-2 rounded-lg transition-colors ${
                darkMode 
                  ? 'bg-yellow-400/20 text-yellow-400 hover:bg-yellow-400/30' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              } ${isTransitioning ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {darkMode ? (
                <FaSun className="text-xl" />
              ) : (
                <FaMoon className="text-xl" />
              )}
            </motion.button>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            ref={hamburgerRef}
            onClick={handleHamburgerClick}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'
            }`}
            aria-label="Toggle mobile menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 bg-black/50 z-40"
              style={{ cursor: 'pointer' }}
              aria-hidden="true"
            />
            
            {/* Menu Panel */}
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`md:hidden fixed top-0 right-0 w-64 h-full z-50 shadow-2xl mobile-menu-panel ${
                darkMode ? 'mobile-menu-dark' : 'mobile-menu-light'
              }`}
              tabIndex={-1}
            >
              <div className="p-6">
                {/* Mobile Menu Header */}
                <div className="flex justify-between items-center mb-8">
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-2xl font-bold gradient-text"
                  >
                    Ghilman zufar
                  </motion.div>
                  <button 
                    onClick={handleCloseClick}
                    className={`p-2 rounded-lg transition-colors ${
                      darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'
                    }`}
                    aria-label="Close mobile menu"
                  >
                    <FaTimes className="text-2xl" />
                  </button>
                </div>
                
                {/* Mobile Navigation Items */}
                <nav className="space-y-2">
                  {navItems.map((item) => (
                    <motion.a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => handleMenuItemClick(e, item.href)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`mobile-menu-item font-medium ${
                        activeSection === item.id
                          ? (darkMode ? 'mobile-menu-item-active' : 'mobile-menu-item-active')
                          : (darkMode 
                              ? 'text-gray-300 hover:text-purple-400 hover:bg-gray-700' 
                              : 'text-gray-700 hover:text-purple-600 hover:bg-gray-100'
                            )
                      }`}
                    >
                      {item.name}
                    </motion.a>
                  ))}
                </nav>
                
                {/* Mobile Dark Mode Toggle */}
                <div className="mt-8 pt-6">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-medium ${
                      darkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {darkMode ? 'Light Mode' : 'Dark Mode'}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setDarkMode(!darkMode)}
                      disabled={isTransitioning}
                      className={`p-2 rounded-lg transition-colors ${
                        darkMode 
                          ? 'bg-yellow-400/20 text-yellow-400' 
                          : 'bg-gray-200 text-gray-700'
                      } ${isTransitioning ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {darkMode ? (
                        <FaSun className="text-xl" />
                      ) : (
                        <FaMoon className="text-xl" />
                      )}
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Header