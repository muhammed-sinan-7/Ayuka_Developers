import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, Award, Users } from 'lucide-react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              About Ayuka Developers
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Ayuka Developers is a dream turned to reality with efforts of innovative people working together to bring a revolution in technology by following the path of Customized Solutions in terms of Softwares, Websites, Mobile Apps, and more. All our projects are made keeping in mind the requirements of clients by a dedicated team of coders, designers, and testers working together to achieve customer satisfaction.
            </p>
          </div>

          {/* Core Values */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: <Target className="w-8 h-8" />,
                title: 'Product Customization',
                desc: 'We believe in customizing products in terms of functionality and design rather than just coding',
              },
              {
                icon: <Award className="w-8 h-8" />,
                title: '24×7 Support',
                desc: 'Round-the-clock assistance ensuring your projects run smoothly without interruption',
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: 'Effective Team Work',
                desc: 'Coders, designers, and testers collaborating to achieve a single goal - your satisfaction',
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 text-primary rounded-lg mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Vision & Mission */}
          <div className="bg-gray-50 rounded-lg p-8 md:p-10">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Vision & Mission</h3>
            <ul className="grid md:grid-cols-2 gap-4">
              {[
                'Customer satisfaction is our main motive',
                'We believe in customizing products in terms of functionality and design rather than coding',
                'We always stand by our commitments',
                'Company\'s overall working is bound by rules and regulations which are refined time and again by authorities'
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 mt-0.5">
                    ✓
                  </div>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
