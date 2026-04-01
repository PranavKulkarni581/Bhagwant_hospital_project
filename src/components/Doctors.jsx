import { FiArrowRight } from 'react-icons/fi'
import { MdStar } from 'react-icons/md'

export default function Doctors() {
  const doctors = [
    {
      id: 1,
      name: 'Dr. Amit Dattatray Padwal',
      specialization: 'Neurosurgeon',
      subtitle: 'Brain & Spine Specialist',
      description: 'Renowned neurosurgeon with expertise in complex brain and spinal surgeries. Published researcher in neuro-oncology and trauma management.',
      image: '🧠',
      experience: '15+ Years',
      qualifications: 'M.S., M.Ch. Neurosurgery',
    },
    {
      id: 2,
      name: 'Dr. Sumit Dattatray Padwal',
      specialization: 'Orthopaedic Surgeon',
      subtitle: 'Joint & Sports Medicine Specialist',
      description: 'Expert in joint replacement and sports injuries. Specializes in arthroscopic procedures and trauma management with excellent patient outcomes.',
      image: '🦴',
      experience: '12+ Years',
      qualifications: 'M.S., M.Ch. Orthopaedics',
    },
  ]

  return (
    <section id="doctors" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Meet Our Expert <span className="gradient-text">Doctors</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our highly qualified specialists with years of experience in their fields
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {doctors.map((doctor, index) => (
            <div
              key={doctor.id}
              className="group glass rounded-3xl overflow-hidden shadow-soft hover-lift transition-all duration-300"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Image section */}
              <div className="relative h-64 bg-gradient-to-br from-teal-100 via-teal-50 to-white flex items-center justify-center overflow-hidden">
                <div className="text-center">
                  <div className="text-8xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {doctor.image}
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-teal-700 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  {doctor.specialization}
                </div>
              </div>

              {/* Content section */}
              <div className="p-6 md:p-8 space-y-4">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                    {doctor.name}
                  </h3>
                  <p className="text-teal-600 font-semibold text-lg mb-2">
                    {doctor.subtitle}
                  </p>
                </div>

                <p className="text-gray-650 leading-relaxed">
                  {doctor.description}
                </p>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <p className="text-sm text-gray-600">Experience</p>
                    <p className="font-semibold text-gray-900">{doctor.experience}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Qualifications</p>
                    <p className="font-semibold text-gray-900 text-sm">{doctor.qualifications}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 pt-2">
                  {[...Array(5)].map((_, i) => (
                    <MdStar key={i} size={18} className="text-amber-400" />
                  ))}
                  <span className="text-sm text-gray-600 ml-2">5.0 (200+ reviews)</span>
                </div>

                <button className="w-full mt-6 px-6 py-3 bg-teal-700 text-white rounded-xl font-semibold hover:bg-teal-800 transition-all duration-300 flex items-center justify-center gap-2 group/btn">
                  Book Appointment
                  <FiArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
