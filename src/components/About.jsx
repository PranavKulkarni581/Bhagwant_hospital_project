export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">
            About Our <span className="gradient-text">Hospital</span>
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Dedicated to providing world-class medical care with compassion and expertise
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Doctor image */}
          <div className="relative h-72 md:h-80 min-h-72 animate-slideInLeft">
            <div className="absolute inset-0 glass rounded-2xl p-3 overflow-hidden shadow-glow">
              <div className="w-full h-full bg-gradient-to-br from-teal-100 via-teal-50 to-white rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl md:text-6xl mb-2">👩‍⚕️</div>
                  <p className="text-teal-700 font-semibold text-sm">Medical Team</p>
                  <p className="text-xs text-gray-600 mt-1">Experienced Professionals</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-4 animate-slideInRight">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
              Dr. Nimkar Hospital & Endoscopy Center
            </h3>

            <p className="text-gray-700 leading-relaxed text-lg">
              Dr. Nimkar Hospital & Endoscopy Center in Barshi is dedicated to providing compassionate, accurate, and advanced medical care for patients. We specialize in digestive system (stomach, liver, intestine) diseases along with complete general medical treatment.
            </p>
            
            <p className="text-gray-700 leading-relaxed text-lg">
              Our goal is simple — early diagnosis, proper treatment, and patient comfort. With modern endoscopy technology and experienced doctors, we ensure that patients receive safe, painless, and effective care under one roof.
            </p>

            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-teal-100">
                    <span className="text-xl">�</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-lg">Endoscopy Expertise</h4>
                  <p className="text-gray-600">Advanced diagnosis and treatment for digestive system diseases</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-teal-100">
                    <span className="text-xl">⚕️</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-lg">General Healthcare</h4>
                  <p className="text-gray-600">Comprehensive treatment for chronic diseases and emergency care</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-teal-100">
                    <span className="text-xl">💙</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-lg">Patient Comfort First</h4>
                  <p className="text-gray-600">Focus on painless procedures and safe, effective care</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-teal-50 rounded-xl p-4 border border-teal-200">
                <p className="text-3xl font-bold text-teal-700">500+</p>
                <p className="text-gray-600 text-sm">Endoscopy Procedures</p>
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
