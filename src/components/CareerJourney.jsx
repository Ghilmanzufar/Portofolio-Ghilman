import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { careerData } from '../data/careerData'
import { useTheme } from '../context/ThemeContext'

const CareerJourney = () => {
  const { darkMode } = useTheme()
  const [ref, isVisible] = useScrollAnimation()
  
  return (
    <section 
      id="career" 
      ref={ref} 
      className={`py-24 min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header Section - Improved Layout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-8"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <h2 className={`text-4xl md:text-5xl font-extralight tracking-wide ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Perjalanan
              </h2>
              <span className="text-4xl md:text-5xl font-light bg-gradient-to-r from-purple-600 via-pink-600 to-purple-800 bg-clip-text text-transparent">
                Karir
              </span>
            </div>
            {/* Subtle underline decoration */}
            <motion.div
              initial={{ width: 0 }}
              animate={isVisible ? { width: '100px' } : {}}
              transition={{ delay: 0.8, duration: 1 }}
              className="h-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full opacity-60 mx-auto"
            />
          </motion.div>
          
          <motion.p 
            className={`text-xl leading-relaxed max-w-3xl mx-auto ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Setiap langkah adalah pengalaman berharga dalam perjalanan profesional saya,
            <br className="hidden md:block" />
            membentuk skill dan karakter sebagai seorang developer
          </motion.p>
        </motion.div>
        
        {/* Responsive Timeline Container */}
        <div className="relative w-full">
          {/* Timeline Line - Responsive */}
          <motion.div 
            className={`absolute ${
              // Horizontal line for desktop
              'hidden md:block top-16 left-0 h-0.5 w-full'
            } ${
              darkMode ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500' : 'bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400'
            }`}
            initial={{ width: 0 }}
            animate={isVisible ? { width: '100%' } : {}}
            transition={{ duration: 2, delay: 0.6, ease: "easeInOut" }}
          />
          
          {/* Vertical Timeline Line for Mobile */}
          <motion.div 
            className={`absolute md:hidden left-4 top-0 w-0.5 ${
              darkMode ? 'bg-gradient-to-b from-purple-500 via-pink-500 to-purple-500' : 'bg-gradient-to-b from-purple-400 via-pink-400 to-purple-400'
            }`}
            initial={{ height: 0 }}
            animate={isVisible ? { height: '100%' } : {}}
            transition={{ duration: 2, delay: 0.6, ease: "easeInOut" }}
          />
          
          {/* Timeline Items - Responsive Layout */}
          <div className="md:flex md:gap-8 md:overflow-x-auto md:pb-8 md:pt-4 md:scrollbar-hide space-y-8 md:space-y-0">
            {careerData.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ 
                  duration: 0.7, 
                  delay: 0.5 + index * 0.2,
                  ease: "easeOut"
                }}
                className="relative md:flex-shrink-0 md:w-80 lg:w-96"
              >
                {/* Timeline Dot - Responsive Position */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={isVisible ? { scale: 1, rotate: 0 } : {}}
                  transition={{ 
                    type: "spring", 
                    stiffness: 300, 
                    damping: 20,
                    delay: 0.6 + index * 0.2 
                  }}
                  className={`absolute w-4 h-4 md:w-6 md:h-6 rounded-full border-4 ${
                    // Mobile: left side, Desktop: top center
                    'left-2 top-8 md:top-14 md:left-1/2 md:transform md:-translate-x-1/2'
                  } ${
                    darkMode 
                      ? 'bg-gray-900 border-purple-500' 
                      : 'bg-white border-purple-500'
                  } shadow-lg z-10`}
                />
                
                {/* Content Card - Responsive Layout */}
                <motion.div
                  whileHover={{ 
                    y: -6, 
                    scale: 1.02,
                    transition: { duration: 0.2 }
                  }}
                  className="ml-12 md:ml-0 md:mt-24"
                >
                  <div className={`relative p-6 md:p-8 rounded-3xl shadow-xl border border-opacity-20 ${
                    // Mobile: full height, Desktop: consistent min-height
                    'md:min-h-[320px] md:h-full'
                  } ${
                    darkMode 
                      ? 'bg-gray-800/80 backdrop-blur-sm border-gray-600 hover:bg-gray-800' 
                      : 'bg-white/90 backdrop-blur-sm border-gray-200 hover:bg-white'
                  } transition-all duration-300 group overflow-hidden`}>
                    
                    {/* Background Pattern */}
                    <div className={`absolute top-0 right-0 w-16 md:w-24 h-16 md:h-24 opacity-5 group-hover:opacity-10 transition-opacity duration-500 ${
                      darkMode ? 'text-purple-400' : 'text-purple-500'
                    }`}>
                      <svg viewBox="0 0 100 100" className="w-full h-full">
                        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5"/>
                        <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.5"/>
                        <circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
                      </svg>
                    </div>
                    
                    {/* Year Badge - Responsive Position */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={isVisible ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.7 + index * 0.2 }}
                      className="md:text-center mb-6"
                    >
                      <span className={`inline-block px-3 md:px-4 py-1 md:py-2 rounded-full text-sm md:text-lg font-bold tracking-wider ${
                        darkMode 
                          ? 'bg-purple-900/50 text-purple-300 border border-purple-700' 
                          : 'bg-purple-100 text-purple-700 border border-purple-200'
                      }`}>
                        {item.year}
                      </span>
                    </motion.div>
                    
                    {/* Content - Responsive Alignment */}
                    <div className="space-y-3 md:space-y-4 md:text-center">
                      <h3 className={`text-lg md:text-xl lg:text-2xl font-bold leading-tight ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {item.title}
                      </h3>
                      {item.company && (
                        <div className={`flex items-center gap-2 md:justify-center text-sm md:text-base lg:text-lg font-medium ${
                          darkMode ? 'text-purple-400' : 'text-purple-600'
                        }`}>
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a2 2 0 104 0 2 2 0 00-4 0zm6 0a2 2 0 104 0 2 2 0 00-4 0z" clipRule="evenodd"/>
                          </svg>
                          {item.company}
                        </div>
                      )}
                      <p className={`text-sm md:text-base leading-relaxed ${
                        darkMode ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        {item.description}
                      </p>
                    </div>
                    
                    {/* Type Badge - Responsive Position */}
                    <div className="mt-4 md:absolute md:bottom-6 md:left-1/2 md:transform md:-translate-x-1/2">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wide ${
                        item.type === 'experience' 
                          ? darkMode 
                            ? 'bg-emerald-900/30 text-emerald-400 border border-emerald-800/50'
                            : 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                          : item.type === 'certification'
                          ? darkMode
                            ? 'bg-blue-900/30 text-blue-400 border border-blue-800/50'
                            : 'bg-blue-50 text-blue-600 border border-blue-200'
                          : darkMode
                            ? 'bg-amber-900/30 text-amber-400 border border-amber-800/50'
                            : 'bg-amber-50 text-amber-600 border border-amber-200'
                      }`}>
                        {item.type === 'experience' ? 'Pengalaman' : 
                         item.type === 'certification' ? 'Sertifikasi' : 'Milestone'}
                      </span>
                    </div>
                    
                    {/* Hover Effect Indicator */}
                    <motion.div
                      initial={{ width: 0 }}
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.3 }}
                      className={`absolute bottom-0 left-0 h-1 ${
                        darkMode ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-gradient-to-r from-purple-400 to-pink-400'
                      } rounded-b-3xl`}
                    />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Quote Section - Enhanced Design */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-24"
        >
          <div className={`relative max-w-4xl mx-auto p-12 rounded-3xl overflow-hidden ${
            darkMode 
              ? 'bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800' 
              : 'bg-gradient-to-br from-white via-gray-50 to-white'
          } shadow-2xl border ${
            darkMode ? 'border-gray-700/50' : 'border-gray-200/50'
          }`}>
            
            {/* Background Decoration */}
            <div className="absolute inset-0 overflow-hidden">
              <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-10 ${
                darkMode ? 'bg-purple-500' : 'bg-purple-300'
              }`}></div>
              <div className={`absolute -bottom-10 -left-10 w-32 h-32 rounded-full opacity-10 ${
                darkMode ? 'bg-pink-500' : 'bg-pink-300'
              }`}></div>
            </div>
            
            <div className="relative z-10 text-center">
              {/* Quote Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isVisible ? { scale: 1 } : {}}
                transition={{ delay: 1.4, type: "spring", stiffness: 200 }}
                className={`inline-block p-4 rounded-full mb-8 ${
                  darkMode ? 'bg-purple-900/30' : 'bg-purple-100'
                }`}
              >
                <svg className={`w-8 h-8 ${
                  darkMode ? 'text-purple-400' : 'text-purple-600'
                }`} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                </svg>
              </motion.div>
              
              <motion.blockquote 
                className={`text-3xl md:text-4xl font-light leading-relaxed mb-8 ${
                  darkMode ? 'text-gray-200' : 'text-gray-700'
                }`}
                initial={{ opacity: 0 }}
                animate={isVisible ? { opacity: 1 } : {}}
                transition={{ delay: 1.5 }}
              >
                "Setiap error memberi pelajaran, <br />
                setiap solusi jadi pencapaian dalam <br />
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent font-normal">
                  perjalanan panjang menjadi developer lebih baik
                </span>."
              </motion.blockquote>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={isVisible ? { opacity: 1 } : {}}
                transition={{ delay: 1.6 }}
                className="flex items-center justify-center gap-3"
              >
                <div className={`w-12 h-px ${
                  darkMode ? 'bg-gray-600' : 'bg-gray-400'
                }`}></div>
                <span className={`text-sm font-medium tracking-wider uppercase ${
                  darkMode ? 'text-gray-500' : 'text-gray-500'
                }`}>
                  Terus belajar, terus berkembang
                </span>
                <div className={`w-12 h-px ${
                  darkMode ? 'bg-gray-600' : 'bg-gray-400'
                }`}></div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CareerJourney