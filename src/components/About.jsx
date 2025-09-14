import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useTheme } from '../context/ThemeContext'

const About = () => {
  const { darkMode } = useTheme()
  const [ref, isVisible] = useScrollAnimation()

  const stats = [
    { number: '3', label: 'Proyek Selesai' }
    
  ]

  return (
    <section 
      id="about" 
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
                Tentang
              </h2>
              <span className="text-4xl md:text-5xl font-light bg-gradient-to-r from-purple-600 via-pink-600 to-purple-800 bg-clip-text text-transparent">
                Saya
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
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-20"></div>
            <img 
              src="/images/about.jpg"  
              alt="About" 
              className="relative rounded-2xl shadow-2xl w-full"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className={`text-2xl font-semibold ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Passionate Developer
            </h3>
            <p className={`leading-relaxed ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
               Saya mahasiswa Teknik Informatika yang memiliki minat tinggi dalam pengembangan web dan teknologi informasi.
                Memiliki pengalaman membangun aplikasi berbasis web menggunakan React.js, Express.js, PHP/Laravel,
                MySQL, dan MongoDB.
            </p>
            <p className={`leading-relaxed ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Aktif belajar dan terbuka terhadap tantangan baru, serta memiliki semangat untuk
              berkontribusi di bidang IT Support, Junior Programmer, Full-Stack Web Developer, Project Manager, atau
              System Analyst. Memiliki kepribadian ceria, mudah beradaptasi, dan mampu bekerja sama dengan tim lintas
              fungsi
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className={`p-6 rounded-xl backdrop-blur-sm border ${
                    darkMode 
                      ? 'bg-purple-900/20 border-purple-800' 
                      : 'bg-purple-100 border-purple-200'
                  }`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <h4 className={`text-3xl font-bold ${
                    darkMode ? 'text-purple-400' : 'text-purple-600'
                  }`}>
                    {stat.number}
                  </h4>
                  <p className={`text-sm mt-1 ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About