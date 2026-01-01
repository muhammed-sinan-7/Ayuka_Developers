import { motion } from 'framer-motion'
import { ArrowRight, Code, Palette, Zap } from 'lucide-react'

const Hero = () => {
  return (
    <section id="home" className="relative pt-16 overflow-hidden min-h-screen flex items-center">
      {/* Animated Background - ONLY THIS */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-6 px-5 py-2.5 bg-white shadow-md text-primary text-sm font-semibold rounded-full border border-blue-100">
              Custom Software Solutions
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Transform Your
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mt-2">
                Ideas Into Reality
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              We create innovative software, stunning websites, and powerful mobile apps tailored to your business needs. Your vision, our expertise.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
              >
                Start Your Project
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-primary hover:text-primary hover:shadow-md transition-all"
              >
                Learn More
              </a>
            </div>

            {/* Key Points */}
            <div className="space-y-4">
              {[
                { icon: <Code className="w-5 h-5" />, text: 'Fully Customized Solutions' },
                { icon: <Palette className="w-5 h-5" />, text: '100% Client Satisfaction' },
                { icon: <Zap className="w-5 h-5" />, text: '24/7 Dedicated Support' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center text-gray-700 bg-white px-4 py-3 rounded-lg shadow-sm"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-50 text-primary rounded-lg flex items-center justify-center mr-3">
                    {item.icon}
                  </div>
                  <span className="font-semibold">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            {/* Main Card */}
            <div className="relative bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  { number: '100+', label: 'Projects Delivered', icon: <Code className="w-6 h-6" /> },
                  { number: '50+', label: 'Happy Clients', icon: <Palette className="w-6 h-6" /> },
                  { number: '24/7', label: 'Support Available', icon: <Zap className="w-6 h-6" /> },
                  { number: '100%', label: 'Customized', icon: <Code className="w-6 h-6" /> },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl border border-blue-100 transform hover:scale-105 transition-transform"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-3xl font-bold text-gray-900">{stat.number}</div>
                      <div className="text-primary">{stat.icon}</div>
                    </div>
                    <div className="text-sm font-medium text-gray-600">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Tech Stack */}
              
            </div>
          </motion.div>
        </div>

        
      </div>
    </section>
  )
}

export default Hero
