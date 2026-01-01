import { motion } from 'framer-motion'
import { Briefcase, Users, Lightbulb, Rocket, Heart, TrendingUp, Code, Palette, Smartphone, DollarSign, Headphones } from 'lucide-react'

const Career = () => {
  const whyJoinPoints = [
    {
      icon: <Users className="w-6 h-6" />,
      text: "No minimum educational qualification needed. If you are talented, we are ready to hire."
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      text: "Freedom to think & propose your ideas."
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      text: "Freedom to work on your ideas."
    },
    {
      icon: <Heart className="w-6 h-6" />,
      text: "Friendly and supportive management."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      text: "Find a problem, think a solution, propose your plan & work on it."
    },
    {
      icon: <Users className="w-6 h-6" />,
      text: "Join us as a software developer, designer, sales executive, etc. and show your skills in various fields."
    }
  ]

  const roles = [
    {
      title: "Software Developer",
      icon: <Code className="w-8 h-8" />,
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Website Designer",
      icon: <Palette className="w-8 h-8" />,
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "App Developer",
      icon: <Smartphone className="w-8 h-8" />,
      gradient: "from-green-500 to-emerald-500"
    },
    {
      title: "Sales Executive",
      icon: <DollarSign className="w-8 h-8" />,
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "Support",
      icon: <Headphones className="w-8 h-8" />,
      gradient: "from-indigo-500 to-purple-500"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-100 via-pink-50 to-orange-50 opacity-70"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              JOIN US!
            </motion.h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Grow your career with <span className="font-bold text-purple-600">creativity</span>, <span className="font-bold text-pink-600">vision</span>, and <span className="font-bold text-orange-600">innovation</span>
            </p>
          </motion.div>

          {/* Hero Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-12 rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=400&fit=crop" 
              alt="Team collaboration" 
              className="w-full h-[400px] object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
              Why Join <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Us?</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {whyJoinPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  {point.icon}
                </div>
                <p className="text-gray-700 text-lg leading-relaxed pt-2">{point.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
              How We <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Work</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-600 to-red-600 mx-auto rounded-full"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-8 rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=400&fit=crop" 
              alt="Creative ideas and teamwork" 
              className="w-full h-[400px] object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-xl"
          >
            <p className="text-gray-700 text-lg leading-relaxed">
              We at Ayuka Developers, motivate our team members to be creative and think out of the box. 
              Various design templates for websites, softwares are suggested by new joiners and after 
              approval of ideas, they are given full responsibility to work on them and get them ready. 
              All are given equal opportunity to show what they have in them and learn from others at 
              the same time. Regular meetings are held to discuss on the work done and on future approach.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Different Roles */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
              Different <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Roles</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {roles.map((role, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${role.gradient} rounded-2xl flex items-center justify-center text-white mb-6 mx-auto group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
                  {role.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 text-center">{role.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to Join Our Team?
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              If you are interested in joining us, send your resume to
            </p>
            <motion.a
              href="mailto:hr@ayukadevelopers.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-purple-600 rounded-2xl font-bold text-xl shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <Briefcase className="w-6 h-6" />
              hr@ayukadevelopers.com
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Career
