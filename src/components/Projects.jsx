import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink } from 'lucide-react'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const projects = [
    {
      name: 'SCHUZO®',
      subtitle: 'Online School Management Software',
      description: 'Complete ERP solution with fee management, record management, expense tracking, examination management, library, and gate entry systems.',
      features: [
        'Connected Android apps',
        'Biometric machine support',
        'Automatic SMS notifications',
        'Certificate printing'
      ],
    },
    {
      name: 'STOBIL',
      subtitle: 'Online Stocks & Billing Software',
      description: 'GST-enabled billing software that maintains stock records, purchase/sales invoices, and customer/supplier details.',
      features: [
        'Stock records & account sheets',
        'Invoice management',
        'Customer & supplier records',
        'Invoice mailing & sub-accounts'
      ],
    },
    {
      name: 'SMSO',
      subtitle: 'Bulk SMS Service Software',
      description: 'Comprehensive SMS platform for sending English and regional language messages with delivery tracking.',
      features: [
        'Automatic birthday wishes',
        'Balance reminders',
        'Excel connectivity',
        'Spell check for English SMS'
      ],
    }
  ]

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Projects Highlight
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Transforming ideas into powerful digital solutions
          </p>
        </div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="bg-gradient-to-r from-primary to-secondary p-6 text-white">
                <h3 className="text-2xl font-bold mb-1">{project.name}</h3>
                <p className="text-sm opacity-90">{project.subtitle}</p>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">{project.description}</p>
                
                <div className="space-y-2 mb-6">
                  <h4 className="font-semibold text-gray-900 text-sm">Key Features:</h4>
                  {project.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start text-sm">
                      <span className="text-primary mr-2 mt-1">•</span>
                      <span className="text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className="w-full py-2.5 border-2 border-primary text-primary font-medium rounded-md hover:bg-primary hover:text-white transition-colors flex items-center justify-center text-sm">
                  Learn More
                  <ExternalLink className="ml-2 w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
