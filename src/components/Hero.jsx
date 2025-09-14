import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'
import { useTypingEffect } from '../hooks/useTypingEffect'
import { useTheme } from '../context/ThemeContext'


const Hero = () => {
  const { darkMode } = useTheme()
  const roles = ['Web developer', 'Iot developer', 'Tech Enthusiast']
  const typedText = useTypingEffect(roles)
  
  return (
    <section 
      id="home" 
      className={`w-full h-screen flex items-center justify-center relative overflow-hidden ${
        darkMode ? 'bg-gray-950' : 'bg-white'  // HAPUS gradient background
      }`}
    >
      
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-20 relative z-10">
        {/* Mobile Layout - Profile at Very Top */}
        <div className="lg:hidden mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Animated Background Circle - kurangi opacity */}
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                  rotate: [0, 3, -3, 0]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className={`w-32 h-32 rounded-full blur-3xl ${
                  darkMode 
                    ? 'bg-gradient-to-br from-purple-400 to-pink-400 opacity-10'  // Kurangi opacity
                    : 'bg-gradient-to-br from-purple-200 to-pink-200 opacity-20'  // Kurangi opacity
                }`}
              />
              
              {/* Profile Image Mobile */}
              <motion.img
                src="/images/person.jpg"
                alt="Profile"
                className={`pb absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-26 h-26 rounded-full object-cover shadow-2xl ${
                  darkMode ? 'border-4 border-gray-800' : 'border-4 border-white'
                }`}
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 2, -2, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
          </motion.div>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center pt-10">
          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 text-center lg:text-center"
          >
            <motion.h1 
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Halo, Saya <br className="hidden lg:block" />
              <span className="gradient-text">Ghilman Zufar</span>
            </motion.h1>
            
            <motion.div 
              className={`text-xl sm:text-2xl mb-6 typing-cursor min-h-[2rem] ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {typedText}
            </motion.div>
            
            <motion.p 
              className={`text-base sm:text-lg mb-8 leading-relaxed px-4 lg:px-0 ${
                darkMode ? 'text-gray-400' : 'text-gray-700'
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Saya menciptakan pengalaman digital yang indah dan fungsional dengan teknologi modern.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <motion.a
                href="/cv.pdf"
                download="CV-Ghilman-Zufar.pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 sm:px-8 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg text-center font-medium"
              >
                Download CV
              </motion.a>
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`border-2 px-6 sm:px-8 py-3 rounded-lg transition-all shadow-lg font-medium text-center ${
                  darkMode 
                    ? 'border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white' 
                    : 'border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white'
                }`}
              >
                Lihat Proyek
              </motion.a>
            </motion.div>
            
            {/* Social Links */}
            <motion.div 
              className="flex justify-center lg:justify-center space-x-4 mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              {[
                { 
                  icon: FaGithub,
                  url : "https://github.com/Ghilmanzufar", 
                  color: darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900',
                  hover: darkMode ? 'hover:text-white' : 'hover:text-gray-900'
                },
                { 
                  icon: FaLinkedin,
                  url : "https://www.linkedin.com/in/ghilman-zufar/", 
                  color: darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800',
                  hover: darkMode ? 'hover:text-blue-300' : 'hover:text-blue-800'
                },
                { 
                  icon: FaInstagram,
                  url : "https://www.instagram.com/ghilmanzfr?igsh=MXd4eGx0ejJjMnk1dA%3D%3D&utm_source=qr", 
                  color: darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-400 hover:text-blue-600',
                  hover: darkMode ? 'hover:text-blue-300' : 'hover:text-blue-600'
                }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${social.color} transition-colors`}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + index * 0.1 }}
                >
                  <social.icon className="text-2xl" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
          
          {/* Image Section - Hidden on mobile, visible on desktop */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex lg:w-1/2 justify-center"
          >
            <div className="relative">
              {/* Animated Background Circle - kurangi opacity */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className={`w-80 h-80 sm:w-96 sm:h-96 lg:w-[28rem] lg:h-[28rem] rounded-full blur-3xl ${
                  darkMode 
                    ? 'bg-gradient-to-br from-purple-400 to-pink-400 opacity-10'  // Kurangi opacity
                    : 'bg-gradient-to-br from-purple-200 to-pink-200 opacity-20'  // Kurangi opacity
                }`}
              />
              
              {/* Profile Image Desktop */}
              <motion.img
                src="/images/person.jpg"
                alt="Profile"
                className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full object-cover shadow-2xl ${
                  darkMode ? 'border-4 border-gray-800' : 'border-4 border-white'
                }`}
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 2, -2, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              {/* Decorative Dots */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-full opacity-60 blur-sm hidden sm:block"></div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-blue-400 rounded-full opacity-60 blur-sm hidden sm:block"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero