import { FiArrowRight, FiPhone } from 'react-icons/fi'
import { MdLocalHospital, MdVerified } from 'react-icons/md'

export default function Hero() {
  return (
    <section id="home" className="pt-16 pb-8 md:pt-20 md:pb-16 min-h-[90vh] flex items-center justify-center relative overflow-hidden gradient-teal-light">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left side - Text content */}
            <div className="space-y-4 md:space-y-5 animate-slideInLeft">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-3">
                Your Trusted Hospital for Stomach & General Health Care in <span className="gradient-text">Barshi</span>
              </h1>
              <p className="text-base md:text-lg text-gray-700 font-light">
                Advanced endoscopy, accurate diagnosis, and compassionate treatment — all under one roof
              </p>
            </div>

            {/* Floating cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="glass-light rounded-xl p-3 animate-fadeInUp hover-lift">
                <div className="flex items-center gap-2 mb-1">
                  <div className="p-1.5 bg-teal-100 rounded-lg">
                    <MdLocalHospital size={20} className="text-teal-700" />
                  </div>
                </div>
                <p className="text-xs font-semibold text-gray-900">24×7 Medical Care</p>
                <p className="text-[11px] text-gray-600">Emergency Support</p>
              </div>

              <div className="glass-light rounded-2xl p-4 animate-fadeInUp hover-lift" style={{animationDelay: '0.1s'}}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-teal-100 rounded-lg">
                    <MdVerified size={24} className="text-teal-700" />
                  </div>
                </div>
                <p className="text-sm font-semibold text-gray-900">Endoscopy Specialist</p>
                <p className="text-xs text-gray-600">Advanced Technology</p>
              </div>

              <div className="glass-light rounded-2xl p-4 animate-fadeInUp hover-lift" style={{animationDelay: '0.2s'}}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-teal-100 rounded-lg">
                    <MdVerified size={24} className="text-teal-700" />
                  </div>
                </div>
                <p className="text-sm font-semibold text-gray-900">Expert Doctors</p>
                <p className="text-xs text-gray-600">Highly Qualified</p>
              </div>

              <div className="glass-light rounded-2xl p-4 animate-fadeInUp hover-lift" style={{animationDelay: '0.3s'}}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-teal-100 rounded-lg">
                    <MdLocalHospital size={24} className="text-teal-700" />
                  </div>
                </div>
                <p className="text-sm font-semibold text-gray-900">Diagnostic Tests</p>
                <p className="text-xs text-gray-600">All Services</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-4 bg-teal-700 text-white rounded-xl font-semibold hover:bg-teal-800 transition-all duration-300 flex items-center justify-center gap-2 hover-lift shadow-soft">
                Book Appointment
                <FiArrowRight size={20} />
              </button>
              <button className="px-8 py-4 border-2 border-teal-700 text-teal-700 rounded-xl font-semibold hover:bg-teal-50 transition-all duration-300 flex items-center justify-center gap-2">
                <FiPhone size={20} />
                Call Now
              </button>
            </div>
          </div>

          {/* Right side - Doctor image placeholder */}
          <div className="relative h-72 md:h-96 min-h-72 animate-slideInRight">
            <div className="absolute inset-0 glass rounded-2xl p-3 overflow-hidden shadow-glow">
              <div className="w-full h-full bg-gradient-to-br from-teal-200 via-teal-100 to-teal-50 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl md:text-8xl mb-4">🏥</div>
                  <p className="text-teal-700 font-semibold">Modern Hospital</p>
                  <p className="text-sm text-gray-600 mt-2">Gastroenterology Center</p>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-teal-300 rounded-full opacity-20 blur-2xl"></div>
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-teal-200 rounded-full opacity-20 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
