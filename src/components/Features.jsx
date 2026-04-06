export default function Features() {
  const features = [
    {
      id: 1,
      icon: '⏰',
      title: '24×7 Emergency Care',
      description: 'Round the clock emergency services with immediate medical attention',
    },
    {
      id: 2,
      icon: '🏥',
      title: 'ICU & AmbulanceServices',
      description: 'Intensive care unit with advanced monitoring and emergency ambulance support',
    },
    {
      id: 3,
      icon: '🧪',
      title: 'Modern Endoscopy',
      description: 'Advanced Olympus Video Endoscopy System for accurate, painless diagnosis',
    },
    {
      id: 4,
      icon: '👨‍⚕️',
      title: 'Expert Specialists',
      description: 'Experienced doctors trained at reputed hospitals in Pune & Mumbai',
    },
    {
      id: 5,
      icon: '🔬',
      title: 'Diagnostic Lab',
      description: 'Complete diagnostic services including X-Ray, ECG, Sonography, Blood Tests',
    },
    {
      id: 6,
      icon: '💙',
      title: 'Patient-Friendly',
      description: 'Comfortable rooms, safe environment, and compassionate patient care',
    },
  ]

  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">
            Hospital <span className="gradient-text">Features</span>
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Equipped with modern facilities and infrastructure for your complete healthcare needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className="bg-white rounded-lg p-4 shadow-soft hover-lift transition-all duration-300 border border-teal-50 animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl mb-2">{feature.icon}</div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
