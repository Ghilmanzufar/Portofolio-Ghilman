import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { techStackData } from '../data/techStackData'
import { useTheme } from '../context/ThemeContext'

const TechStack = () => {
  const { darkMode } = useTheme()
  const [ref, isVisible] = useScrollAnimation()
  
  // Group tech stack by category
  const groupedTech = techStackData.reduce((acc, tech) => {
    if (!acc[tech.category]) {
      acc[tech.category] = []
    }
    acc[tech.category].push(tech)
    return acc
  }, {})
  
  const categoryColors = {
    'Frontend': 'from-blue-500 to-cyan-500',
    'Backend': 'from-green-500 to-emerald-500',
    'Database': 'from-purple-500 to-pink-500'
  }

  return (
    <section 
      id="tech-stack" 
      ref={ref} 
      className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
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
                Tech
              </h2>
              <span className="text-4xl md:text-5xl font-light bg-gradient-to-r from-purple-600 via-pink-600 to-purple-800 bg-clip-text text-transparent">
                Stack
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
        </motion.div>
        
        {/* Categories */}
        <div className="space-y-16">
          {Object.entries(groupedTech).map(([category, technologies], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              {/* Category Header */}
              <div className="flex items-center mb-8">
                <div className={`h-px flex-1 bg-gradient-to-r ${
                  darkMode ? 'from-gray-700 to-transparent' : 'from-gray-300 to-transparent'
                }`}></div>
                <motion.h3 
                  className={`px-6 text-xl font-bold bg-gradient-to-r ${categoryColors[category]} bg-clip-text text-transparent`}
                  whileHover={{ scale: 1.05 }}
                >
                  {category}
                </motion.h3>
                <div className={`h-px flex-1 bg-gradient-to-l ${
                  darkMode ? 'from-gray-700 to-transparent' : 'from-gray-300 to-transparent'
                }`}></div>
              </div>
              
              {/* Tech Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {technologies.map((tech, techIndex) => (
                  <motion.div
                    key={tech.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                    transition={{ 
                      duration: 0.4,
                      delay: categoryIndex * 0.1 + techIndex * 0.03
                    }}
                    whileHover={{ 
                      y: -8,
                      scale: 1.02,
                      transition: { 
                        duration: 0.15,
                        ease: "easeOut"
                      }
                    }}
                    whileTap={{ 
                      scale: 0.98,
                      transition: { duration: 0.1 }
                    }}
                    className={`group relative overflow-hidden rounded-2xl p-6 text-center backdrop-blur-sm ${
                      darkMode 
                        ? 'bg-gray-800/50 hover:bg-gray-800/70 border border-gray-700' 
                        : 'bg-white hover:bg-gray-50 border border-gray-200'
                    } shadow-lg hover:shadow-xl transition-all duration-200`}
                  >
                    {/* Background Glow Effect */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${categoryColors[category]} opacity-0 group-hover:opacity-10 transition-opacity duration-150`}></div>
                    
                    {/* Logo Container */}
                    <div className="relative z-10 mb-4">
                      <div className={`w-20 h-20 mx-auto flex items-center justify-center rounded-xl ${
                        darkMode ? 'bg-gray-700' : 'bg-gray-100'
                      } transition-transform duration-200 group-hover:scale-105`}>
                        <img 
                          src={tech.logo} 
                          alt={tech.name}
                          className="w-12 h-12 object-contain filter grayscale transition-all duration-200 group-hover:grayscale-0"
                        />
                      </div>
                    </div>
                    
                    {/* Tech Name */}
                    <h4 className={`relative z-10 font-semibold text-lg mb-2 ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {tech.name}
                    </h4>
                    
                    {/* Description */}
                    <p className={`relative z-10 text-sm ${
                      darkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {tech.description}
                    </p>
                    
                    {/* Hover Effect */}
                    <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-150 ${
                      darkMode ? 'bg-gradient-to-br from-gray-800/50 to-transparent' : 'bg-gradient-to-br from-white/50 to-transparent'
                    }`}></div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Enhanced Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className={`mt-16 p-8 rounded-2xl text-center relative overflow-hidden ${
            darkMode ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-white to-gray-50'
          } border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
        >
          {/* Background decoration */}
          <div className={`absolute inset-0 opacity-30 ${
            darkMode 
              ? 'bg-[radial-gradient(circle_at_20%_50%,rgba(139,92,246,0.1)_0%,transparent_50%)]' 
              : 'bg-[radial-gradient(circle_at_80%_20%,rgba(99,102,241,0.1)_0%,transparent_50%)]'
          }`}></div>
          
          <div className="relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {[
                { 
                  number: '9+', 
                  label: 'Teknologi',
                  icon: '💻',
                  color: 'from-blue-500 to-cyan-500'
                },
                { 
                  number: '3+', 
                  label: 'Kategori',
                  icon: '📂',
                  color: 'from-green-500 to-emerald-500'
                },
                { 
                  number: '1+', 
                  label: 'Tahun Pengalaman',
                  icon: '🚀',
                  color: 'from-purple-500 to-pink-500'
                },
                { 
                  number: '3+', 
                  label: 'Proyek Selesai',
                  icon: '✨',
                  color: 'from-yellow-500 to-orange-500'
                }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="space-y-2"
                >
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                    {stat.number}
                  </div>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TechStack