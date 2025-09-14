import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

const Footer = () => {
  const { darkMode } = useTheme()

  return (
    <footer className={`py-8 ${darkMode ? 'bg-gray-950' : 'bg-gray-900'}`}>
      <div className="container mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className={`text-sm ${
            darkMode ? 'text-gray-400' : 'text-gray-300'
          }`}
        >
          &copy; 2025 Ghilman Zufar. All rights reserved.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className={`mt-2 text-xs ${
            darkMode ? 'text-gray-500' : 'text-gray-400'
          }`}
        >
          Made with <span className="text-red-500">❤️</span> using React JS & Tailwind CSS
        </motion.p>
      </div>
    </footer>
  )
}

export default Footer