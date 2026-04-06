import { FiArrowRight } from 'react-icons/fi'
import { MdStar } from 'react-icons/md'

export default function Doctors() {
  const doctors = [
    {
      id: 1,
      name: 'Dr. Shubham V. Nimkar',
      specialization: 'Gastroenterologist',
      subtitle: 'Specialist in Gastroenterology & Internal Medicine',
      description: 'Expert gastroenterologist trained at reputed hospitals in Pune and Mumbai. Specializes in endoscopy, gastric diseases, and comprehensive patient care with a focus on early diagnosis and non-surgical solutions.',
      image: '⚕️',
      experience: 'Specialist',
      qualifications: 'MBBS, MD (Medicine), Fellowship in Gastrointestinal Endoscopy (MUHS)\nMMC Reg. No.: 2018105439',
    },
    {
      id: 2,
      name: 'Dr. Anuja Nimkar-Vibhute',
      specialization: 'Radiology Specialist',
      subtitle: 'Expert in Diagnostic Imaging',
      description: 'Experienced radiologist specializing in diagnostic imaging and sonography. Provides accurate diagnosis using modern imaging techniques to support comprehensive patient care.',
      image: '🔬',
      experience: 'Specialist',
      qualifications: 'Radiology & Sonography Specialist',
    },
    {
      id: 3,
      name: 'Dr. Vikram Nimkar',
      specialization: 'Surgeon',
      subtitle: 'Experienced General Surgeon',
      description: 'Skilled general surgeon with expertise in surgical procedures and patient management. Trained at reputed medical institutions and dedicated to providing safe, effective surgical care.',
      image: '🏥',
      experience: 'Specialist',
      qualifications: 'M.S. (General Surgery)',
    },
  ]

  return (
    <section id="doctors" className="py-12 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">
            Meet Our Expert <span className="gradient-text">Doctors</span>
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Our highly qualified specialists with years of experience in their fields
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {doctors.map((doctor, index) => (
            <div
              key={doctor.id}
              className="group glass rounded-2xl overflow-hidden shadow-soft hover-lift transition-all duration-300"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Image section */}
              <div className="relative h-48 bg-gradient-to-br from-teal-100 via-teal-50 to-white flex items-center justify-center overflow-hidden">
                <div className="text-center">
                  <div className="text-6xl mb-2 group-hover:scale-110 transition-transform duration-300">
                    {doctor.image}
                  </div>
                </div>
                <div className="absolute top-3 right-3 bg-teal-700 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {doctor.specialization}
                </div>
              </div>

              {/* Content section */}
              <div className="p-4 md:p-5 space-y-3">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900">
                    {doctor.name}
                  </h3>
                  <p className="text-teal-600 font-semibold text-sm mb-1">
                    {doctor.subtitle}
                  </p>
                </div>

                <p className="text-sm text-gray-650 leading-relaxed">
                  {doctor.description}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-200">
                  <div>
                    <p className="text-xs text-gray-600">Experience</p>
                    <p className="font-semibold text-gray-900 text-sm">{doctor.experience}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Qualifications</p>
                    <p className="font-semibold text-gray-900 text-xs">{doctor.qualifications}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 pt-1">
                  {[...Array(5)].map((_, i) => (
                    <MdStar key={i} size={14} className="text-amber-400" />
                  ))}
                  <span className="text-xs text-gray-600 ml-1">5.0 (200+ reviews)</span>
                </div>

                <button className="w-full mt-3 px-4 py-2 bg-teal-700 text-white rounded-lg font-semibold text-sm hover:bg-teal-800 transition-all duration-300 flex items-center justify-center gap-2 group/btn">
                  Book Appointment
                  <FiArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
