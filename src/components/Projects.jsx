import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { projectsData } from '../data/projectsData'
import { useTheme } from '../context/ThemeContext'

const Projects = () => {
  const { darkMode } = useTheme()
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section 
      id="projects" 
      ref={ref} 
      className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}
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
                Proyek
              </h2>
              <span className="text-4xl md:text-5xl font-light bg-gradient-to-r from-purple-600 via-pink-600 to-purple-800 bg-clip-text text-transparent">
                Terbaru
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
        
        <div className="grid md:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className={`rounded-2xl overflow-hidden shadow-2xl group ${
                darkMode ? 'bg-gray-800' : 'bg-gray-50'
              }`}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex space-x-3">
                      <motion.a
                        href={project.demo}
                        whileHover={{ scale: 1.1 }}
                        className="bg-white text-gray-900 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-all"
                      >
                        Demo
                      </motion.a>
                      <motion.a
                        href={project.github}
                        whileHover={{ scale: 1.1 }}
                        className="border-2 border-white text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-white hover:text-gray-900 transition-all"
                      >
                        GitHub
                      </motion.a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className={`text-xl font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {project.title}
                </h3>
                <p className={`mb-4 ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className={`text-xs px-3 py-1 rounded-full font-medium ${
                        darkMode 
                          ? 'bg-purple-900/30 text-purple-400 border border-purple-800' 
                          : 'bg-purple-100 text-purple-600'
                      }`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects