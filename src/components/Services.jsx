export default function Services() {
  const services = [
    {
      id: 1,
      icon: '🧠',
      title: 'Brain Surgery',
      description: 'Advanced neurosurgical procedures for tumors, aneurysms, and other conditions',
      color: 'from-blue-400 to-blue-600',
    },
    {
      id: 2,
      icon: '🔗',
      title: 'Spine Surgery',
      description: 'Specialized treatment for spinal disorders including disc herniation',
      color: 'from-purple-400 to-purple-600',
    },
    {
      id: 3,
      icon: '🦴',
      title: 'Orthopaedic Care',
      description: 'Joint replacement, arthroscopy, and fracture management',
      color: 'from-emerald-400 to-emerald-600',
    },
    {
      id: 4,
      icon: '🚑',
      title: 'Trauma & Emergency',
      description: '24×7 emergency trauma care with advanced life support',
      color: 'from-red-400 to-red-600',
    },
    {
      id: 5,
      icon: '🏥',
      title: 'ICU & Critical Care',
      description: 'Comprehensive intensive care with state-of-the-art monitoring',
      color: 'from-orange-400 to-orange-600',
    },
    {
      id: 6,
      icon: '💊',
      title: 'Neuro Care',
      description: 'Advanced neurological diagnosis and treatment services',
      color: 'from-pink-400 to-pink-600',
    },
  ]

  return (
    <section id="services" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive medical services designed for your health and recovery
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="group glass rounded-2xl p-6 hover-lift transition-all duration-300 animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-100 to-teal-50 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300 shadow-soft">
                  {service.icon}
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-relaxed mb-4">
                {service.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <span className="text-teal-600 font-semibold text-sm">Learn More</span>
                <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center group-hover:bg-teal-700 group-hover:text-white transition-all duration-300">
                  →
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
