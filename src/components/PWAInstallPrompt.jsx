import { useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { PWAContext } from '../context/PWAContext';

const PWAInstallPrompt = () => {
  const { darkMode } = useTheme();
  const { isInstallable, installPWA, dismissInstall } = useContext(PWAContext);

  return (
    <AnimatePresence>
      {isInstallable && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          className={`fixed bottom-4 left-4 right-4 z-50 p-4 rounded-lg shadow-lg backdrop-blur-sm ${
            darkMode ? 'bg-gray-800/90 text-white' : 'bg-white/90 text-gray-900'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <div>
                <p className="font-medium">Install aplikasi</p>
                <p className="text-sm opacity-75">Akses portfolio ini lebih cepat</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={dismissInstall}
                className={`px-3 py-1 rounded-lg text-sm font-medium ${
                  darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                }`}
              >
                Nanti
              </button>
              <button
                onClick={installPWA}
                className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-purple-600 hover:to-pink-600 transition-all"
              >
                Install
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PWAInstallPrompt;