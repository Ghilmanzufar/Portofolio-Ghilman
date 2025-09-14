import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true'
    setDarkMode(isDark)
  }, [])

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode)
    
    // Tambahkan transisi untuk seluruh halaman
    setIsTransitioning(true)
    
    // Apply theme dengan transisi
    if (darkMode) {
      document.documentElement.classList.add('dark')
      document.body.style.backgroundColor = '#0a0f1c'
    } else {
      document.documentElement.classList.remove('dark')
      document.body.style.backgroundColor = '#ffffff'
    }
    
    // Hapus transisi setelah selesai
    setTimeout(() => {
      setIsTransitioning(false)
    }, 300)
  }, [darkMode])

  return (
    <ThemeContext.Provider value={{ 
      darkMode, 
      setDarkMode,
      isTransitioning 
    }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)