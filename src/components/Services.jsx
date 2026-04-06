export default function Services() {
  const services = [
    {
      id: 1,
      icon: '�',
      title: 'Endoscopy & Gastro Care',
      description: 'Gastroscopy, Colonoscopy, ulcer treatment, polyp removal, and cancer screening',
      color: 'from-blue-400 to-blue-600',
    },
    {
      id: 2,
      icon: '❤️',
      title: 'General Health Care',
      description: 'Treatment for diabetes, blood pressure, thyroid, heart & breathing problems',
      color: 'from-purple-400 to-purple-600',
    },
    {
      id: 3,
      icon: '🔬',
      title: 'Diagnostic Services',
      description: 'Digital X-Ray, ECG, Sonography, Blood Tests & Lab Services',
      color: 'from-emerald-400 to-emerald-600',
    },
    {
      id: 4,
      icon: '🚑',
      title: 'Emergency & ICU',
      description: '24×7 emergency treatment with intensive care and life support systems',
      color: 'from-red-400 to-red-600',
    },
    {
      id: 5,
      icon: '💊',
      title: 'Hospital Facilities',
      description: 'General & Private Rooms, Separate Female Ward, Comfortable stay',
      color: 'from-orange-400 to-orange-600',
    },
    {
      id: 6,
      icon: '🥗',
      title: 'Diet & Lifestyle',
      description: 'Personalized diet plans and guidance for healthy living',
      color: 'from-pink-400 to-pink-600',
    },
  ]

  return (
    <section id="services" className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Comprehensive medical services designed for your health and recovery
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="group glass rounded-lg p-4 hover-lift transition-all duration-300 animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-teal-100 to-teal-50 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300 shadow-soft">
                  {service.icon}
                </div>
              </div>

              <h3 className="text-base font-bold text-gray-900 mb-2">
                {service.title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                {service.description}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                <span className="text-teal-600 font-semibold text-xs">Learn More</span>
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
