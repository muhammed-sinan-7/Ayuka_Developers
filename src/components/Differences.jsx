import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  Palette, 
  Code2, 
  Smartphone, 
  Users, 
  Zap, 
  Sparkles 
} from 'lucide-react'

const Differences = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const differences = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: 'Fully Customized Development',
      description: 'Every line of code is tailored to your specific business requirements. No templates, just pure custom solutions.',
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: 'Beautiful User Interfaces',
      description: 'We create stunning, intuitive interfaces that users love. Classic themes with stylish, modern touches.',
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: 'Cross-Platform Solutions',
      description: 'From web applications to mobile apps, we build solutions that work seamlessly across all platforms.',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Collaborative Team Approach',
      description: 'Our coders, designers, and testers work together as one unit focused on your success.',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Latest Technology Stack',
      description: 'We stay updated with the latest trends and technologies to deliver cutting-edge solutions.',
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Attention to Detail',
      description: 'From color schemes to layouts, every element is carefully chosen for maximum impact.',
    }
  ]

  return (
    <section id="differences" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What We Do Differently
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We don't just code - we craft experiences that transform businesses
          </p>
        </div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differences.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white p-6 rounded-lg border border-gray-200 hover:border-primary hover:shadow-lg transition-all"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 text-primary rounded-lg mb-4">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Differences
