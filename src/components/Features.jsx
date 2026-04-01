export default function Features() {
  const features = [
    {
      id: 1,
      icon: '⏰',
      title: '24×7 Emergency',
      description: 'Round the clock emergency services with immediate response team',
    },
    {
      id: 2,
      icon: '🏥',
      title: 'ICU Facility',
      description: 'Fully equipped ICU with advanced monitoring and life support systems',
    },
    {
      id: 3,
      icon: '🔬',
      title: 'Modern OT',
      description: 'State-of-the-art operation theaters with latest surgical equipment',
    },
    {
      id: 4,
      icon: '⛑️',
      title: 'Trauma Center',
      description: 'Dedicated trauma center with specialized surgical teams',
    },
    {
      id: 5,
      icon: '👨‍⚕️',
      title: 'Expert Team',
      description: 'Highly qualified surgeons and medical staff with decades of experience',
    },
    {
      id: 6,
      icon: '💻',
      title: 'Tech Advanced',
      description: 'Latest diagnostic and treatment technology for optimal patient care',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Hospital <span className="gradient-text">Features</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Equipped with modern facilities and infrastructure for your complete healthcare needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className="bg-white rounded-2xl p-6 shadow-soft hover-lift transition-all duration-300 border border-teal-50 animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
