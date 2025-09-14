import { useState, useEffect, useCallback, useRef } from 'react';

export const useMobileNavigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const scrollPositionRef = useRef(0);

  const toggleMenu = useCallback((e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation(); // Cegah event bubbling
    }
    
    setIsOpen(prev => {
      if (!prev) {
        // Simpan posisi scroll saat ini
        scrollPositionRef.current = window.scrollY || window.pageYOffset;
        
        // Kunci scroll body
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.width = '100%';
        document.body.style.top = `-${scrollPositionRef.current}px`;
        document.body.style.touchAction = 'none';
        
        return true;
      } else {
        // Buka kunci scroll body
        document.body.style.position = '';
        document.body.style.width = '';
        document.body.style.top = '';
        document.body.style.overflow = '';
        document.body.style.touchAction = '';
        
        // Kembalikan posisi scroll
        window.scrollTo(0, scrollPositionRef.current);
        
        return false;
      }
    });
  }, []);

  const closeMenu = useCallback((e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation(); // Cegah event bubbling
    }
    
    if (isOpen) {
      // Buka kunci scroll body
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.top = '';
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
      
      // Kembalikan posisi scroll
      window.scrollTo(0, scrollPositionRef.current);
      
      setIsOpen(false);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isOpen) {
        closeMenu();
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen, closeMenu]);

  // Cleanup untuk memastikan style di-reset saat komponen unmount
  useEffect(() => {
    return () => {
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.top = '';
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, []);

  return { isOpen, toggleMenu, closeMenu };
};