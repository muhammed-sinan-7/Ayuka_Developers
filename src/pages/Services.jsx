import { motion } from 'framer-motion'
import { Code, Globe, Smartphone, BarChart, MessageSquare, Headphones, CheckCircle } from 'lucide-react'

const Services = () => {
  const services = [
    {
      title: "Software Development",
      icon: <Code className="w-10 h-10" />,
      description: "We specialize in development of Customised Softwares for management, billing, stock checking, payment collections, etc. The focus is on both functionality as well as GUI to make it easy to use. Softwares developed by us are platform independent i.e. user can use them on the platform which suits them. Our teams focus on providing users what they dreamt of in the minimum possible budget & maximum functionality.",
      features: [
        "Excel plug-in for getting the excel sheets of the data or to make bulk entry.",
        "Connected apps.",
        "SMS or mailing functionalities."
      ]
    },
    {
      title: "Website Designing",
      icon: <Globe className="w-10 h-10" />,
      description: "We believe in creating custom designs rather just putting contents on the templates & get our work done. Our experts maintain the balance between functionality & design in the sites developed by us. The web layouts used by us are unique and responsive which are developed for all sort of devices. Websites made by our team not only focus on the design but also convey the information for which it is made. Many themes like seasonal, festival, etc. are used by us to enhance the layout used for displaying the content. All kind of videos, audios, sliders, etc. are included by us in the websites to enhance the layout.",
      features: []
    },
    {
      title: "App Development",
      icon: <Smartphone className="w-10 h-10" />,
      description: "We develop apps for different platforms as per the requirement of the client. The apps developed by us are not only functionally advanced but are also sound by structure. The layout of the app is designed as per user requirements. We develop apps which are easy to use and provide a nice graphical interface to the users. Apps developed for different platforms work the same in all aspects providing best experience to user.",
      features: []
    },
    {
      title: "Digital Marketing",
      icon: <BarChart className="w-10 h-10" />,
      description: "We provide digital marketing services to promote your business. Our team keeps track of the latest marketing trends and provides you the best possible solutions. You can choose for video, banner, ads based marketing techinques for your business. We try to provide you the marketing solution which reflects your business idea and promote your business.",
      features: []
    },
    {
      title: "Bulk SMS",
      icon: <MessageSquare className="w-10 h-10" />,
      description: "We provide both transactional as well non-transactional services to choose from. 100% delivery of SMS & accurate reports for the same (provided the conditions are fulfilled). Our team takes complete care about the delivery of messages & try to provide you the best user experience with our products. Online customer portals are available to manage your accounts.",
      pricing: {
        title: "Pricing of our Services",
        plans: [
          "DND Messages - 14 paise per sms",
          "NON DND Messages - 11 paise per sms"
        ],
        note: "(Note : Ayuka Developers holds all the rights to change the rates)"
      },
      features: []
    },
    {
      title: "Helpdesk Support",
      icon: <Headphones className="w-10 h-10" />,
      description: "We provide comprehensive helpdesk support services to ensure smooth operations and quick resolution of technical issues for all our clients.",
      features: []
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Services
            </h1>
            <div className="w-20 h-1 bg-indigo-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive technology solutions tailored to your business needs
            </p>
          </motion.div>

          {/* Service Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-amber-100 to-amber-200 p-8 border border-amber-300 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-amber-500 text-white mb-4">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services Sections */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              id={service.title.toLowerCase().replace(/\s+/g, '-')}
            >
              <div className="border-l-4 border-indigo-600 pl-6 mb-6">
                <h2 className="text-3xl font-bold text-indigo-900 mb-2">{service.title}</h2>
              </div>

              <div className="bg-gray-50 p-8 border border-gray-200">
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  {service.description}
                </p>

                {service.features.length > 0 && (
                  <div className="space-y-3">
                    <p className="font-semibold text-gray-900 mb-3">All the softwares developed are embedded with various features such as:</p>
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                        <p className="text-gray-700">{feature}</p>
                      </div>
                    ))}
                  </div>
                )}

                {service.pricing && (
                  <div className="mt-8 bg-white p-6 border border-gray-300">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{service.pricing.title}</h3>
                    <div className="space-y-2">
                      {service.pricing.plans.map((plan, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-1" />
                          <p className="text-gray-700">{plan}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 italic mt-4">{service.pricing.note}</p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-indigo-100 mb-8">
              Contact us today to discuss your project requirements
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-4 bg-white text-indigo-600 font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              Contact Us
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Services
