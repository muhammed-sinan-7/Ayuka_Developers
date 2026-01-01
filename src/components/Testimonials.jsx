import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, Quote } from 'lucide-react'

const Testimonials = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const testimonials = [
    {
      name: 'Dr. Priya Sharma',
      role: 'Principal',
      school: 'Delhi Public School, Guwahati',
      content: 'Ayuka\'s ERP system has transformed how we manage our school. The biometric attendance and automated SMS features alone have saved us countless hours. Our administrative efficiency has improved by 60% since implementation.',
      rating: 5
    },
    {
      name: 'Rajesh Kumar',
      role: 'Administrator',
      school: 'Kendriya Vidyalaya, Dispur',
      content: 'The online fee collection module has been a game-changer for us. Parents love the convenience, and our accounting team appreciates the automatic reconciliation. Fee collection time reduced from weeks to days!',
      rating: 5
    },
    {
      name: 'Meera Patel',
      role: 'Finance Head',
      school: 'St. Xavier\'s School, Jorhat',
      content: 'Comprehensive, user-friendly, and reliable. The expense management and reporting features give us complete financial visibility. Their support team is always responsive and helpful.',
      rating: 5
    },
    {
      name: 'Amit Bose',
      role: 'IT Coordinator',
      school: 'Modern High School, Silchar',
      content: 'Implementation was smooth, and the training provided was excellent. The mobile apps for parents have significantly reduced queries to our office. The system handles our 2000+ students effortlessly.',
      rating: 5
    },
    {
      name: 'Sunita Devi',
      role: 'Director',
      school: 'Little Angels School, Tezpur',
      content: 'From library management to examination records, everything is at our fingertips. The certificate printing feature is particularly useful. This is the best investment we\'ve made for our school\'s digital transformation.',
      rating: 5
    },
    {
      name: 'Vikram Singh',
      role: 'Principal',
      school: 'Cambridge School, Dibrugarh',
      content: 'What impressed us most was the customization capability. Ayuka tailored the system to our specific needs without compromising on functionality. Our parent satisfaction rate increased by 45% post-implementation.',
      rating: 5
    },
    {
      name: 'Anjali Nair',
      role: 'Academic Coordinator',
      school: 'Carmel School, Guwahati',
      content: 'The examination management module streamlined our entire assessment process. Grade entry, report card generation, and parent communication—all automated. We\'ve saved 3 weeks of administrative time each term!',
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="section-container">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
          What Our <span className="text-primary">Customers Say</span>
        </h2>
        <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Trusted by educational institutions across the region
        </p>
      </div>

      <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 relative"
          >
            <Quote className="absolute top-4 right-4 w-8 h-8 text-primary opacity-20" />
            
            <div className="flex mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>

            <p className="text-gray-700 mb-6 italic leading-relaxed">
              "{testimonial.content}"
            </p>

            <div className="border-t pt-4">
              <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
              <p className="text-sm text-gray-600">{testimonial.role}</p>
              <p className="text-sm text-primary font-medium">{testimonial.school}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
