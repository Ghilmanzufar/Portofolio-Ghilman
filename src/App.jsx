import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';  // Pastikan ini ada
import About from './components/About';
import CareerJourney from './components/CareerJourney';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PWAInstallPrompt from './components/PWAInstallPrompt';
import OfflineIndicator from './components/OfflineIndicator';
import LoadingScreen from './components/LoadingScreen';
import { useServiceWorker } from './hooks/useServiceWorker';
import { useLoading } from './hooks/useLoading';

function App() {
  const { isLoading, showContent, handleLoadingComplete } = useLoading();
  
  useServiceWorker({
    onSuccess: () => console.log('Service worker registered successfully'),
    onUpdate: (registration) => {
      console.log('New content available, refreshing...');
      window.location.reload(true);
    }
  });

  if (isLoading) {
    return <LoadingScreen isLoading={isLoading} onComplete={handleLoadingComplete} />;
  }

  return (
    <AnimatePresence>
      {showContent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="min-h-screen overflow-x-hidden"
        >
          <Header />
          <Hero />  {/* Pastikan Hero component dipanggil di sini */}
          <About />
          <CareerJourney />
          <TechStack />
          <Projects />
          <Contact />
          <Footer />
          <PWAInstallPrompt />
          <OfflineIndicator />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;