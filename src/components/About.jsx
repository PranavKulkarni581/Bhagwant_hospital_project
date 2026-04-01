export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            About Our <span className="gradient-text">Hospital</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Dedicated to providing world-class medical care with compassion and expertise
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Doctor image */}
          <div className="relative h-96 md:h-full min-h-96 animate-slideInLeft">
            <div className="absolute inset-0 glass rounded-3xl p-4 overflow-hidden shadow-glow">
              <div className="w-full h-full bg-gradient-to-br from-teal-100 via-teal-50 to-white rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl md:text-8xl mb-4">👩‍⚕️</div>
                  <p className="text-teal-700 font-semibold">Medical Team</p>
                  <p className="text-sm text-gray-600 mt-2">Experienced Professionals</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6 animate-slideInRight">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
              Dr Padwal Shri Bhagwant Superspeciality Hospital
            </h3>

            <p className="text-gray-700 leading-relaxed text-lg">
              Located in the heart of Barshi, Maharashtra, our hospital stands as a beacon of medical excellence and patient care. We specialize in advanced neurological and orthopaedic treatments, providing comprehensive healthcare solutions.
            </p>

            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-teal-100">
                    <span className="text-xl">🧠</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-lg">Neurosurgery Excellence</h4>
                  <p className="text-gray-600">Specialized in brain and spine surgeries with latest technology</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-teal-100">
                    <span className="text-xl">🦴</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-lg">Orthopaedic Care</h4>
                  <p className="text-gray-600">Complete musculoskeletal treatment and surgical solutions</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-teal-100">
                    <span className="text-xl">💚</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-lg">Patient-Centered Approach</h4>
                  <p className="text-gray-600">Compassionate care with focus on patient recovery and wellness</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-teal-50 rounded-xl p-4 border border-teal-200">
                <p className="text-3xl font-bold text-teal-700">1000+</p>
                <p className="text-gray-600 text-sm">Successful Surgeries</p>
              </div>
              <div className="bg-teal-50 rounded-xl p-4 border border-teal-200">
                <p className="text-3xl font-bold text-teal-700">24/7</p>
                <p className="text-gray-600 text-sm">Emergency Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
