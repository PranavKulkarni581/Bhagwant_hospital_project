import { MdStar } from 'react-icons/md'

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      title: 'Patient',
      content: 'Excellent service! The spine surgery was successful and my recovery has been remarkable. The doctors and nursing staff are very professional and caring.',
      rating: 5,
      avatar: '👨‍💼',
    },
    {
      id: 2,
      name: 'Priya Sharma',
      title: 'Patient',
      content: 'My father underwent brain surgery here. The facilities are world-class and the doctors explained everything clearly. Highly recommended hospital!',
      rating: 5,
      avatar: '👩‍💼',
    },
    {
      id: 3,
      name: 'Amit Patel',
      title: 'Patient',
      content: 'Very good doctor, knee replacement surgery was successful. The follow-up care and rehabilitation support has been excellent.',
      rating: 5,
      avatar: '👨',
    },
    {
      id: 4,
      name: 'Sunita Verma',
      title: 'Patient Family',
      content: 'The emergency team response was incredibly fast. My husband got immediate attention during an emergency. Thank you for saving his life!',
      rating: 5,
      avatar: '👩',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Patient <span className="gradient-text">Testimonials</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from our satisfied patients about their experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="glass rounded-2xl p-6 hover-lift transition-all duration-300 animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Star rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <MdStar key={i} size={18} className="text-amber-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 leading-relaxed mb-6 text-sm">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-xs text-gray-600">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
