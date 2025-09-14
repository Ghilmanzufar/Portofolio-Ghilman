import { useState, useEffect } from 'react'

export const useTypingEffect = (texts, typingSpeed = 100, deletingSpeed = 50, pauseDuration = 2000) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    const currentFullText = texts[currentTextIndex]
    
    // Adjust speed for mobile
    const adjustedTypingSpeed = isMobile ? typingSpeed * 1.5 : typingSpeed
    const adjustedDeletingSpeed = isMobile ? deletingSpeed * 1.5 : deletingSpeed
    
    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        setCurrentText(currentFullText.substring(0, currentText.length + 1))
        
        if (currentText === currentFullText) {
          // Pause before deleting
          setTimeout(() => setIsDeleting(true), pauseDuration)
        }
      } else {
        // Deleting
        setCurrentText(currentFullText.substring(0, currentText.length - 1))
        
        if (currentText === '') {
          setIsDeleting(false)
          setCurrentTextIndex((prev) => (prev + 1) % texts.length)
        }
      }
    }, isDeleting ? adjustedDeletingSpeed : adjustedTypingSpeed)

    return () => clearTimeout(timer)
  }, [currentText, isDeleting, currentTextIndex, texts, typingSpeed, deletingSpeed, pauseDuration, isMobile])

  return currentText
}