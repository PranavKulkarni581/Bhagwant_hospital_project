import { useState } from 'react'
import { FiSend } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

export default function Appointments() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your inquiry. We will contact you soon!')
    setFormData({ name: '', phone: '', email: '', message: '' })
  }

  const handleWhatsApp = () => {
    const message = `Hi, I would like to book an appointment. Name: ${formData.name}, Phone: ${formData.phone}`
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <section id="appointments" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Book Your <span className="gradient-text">Appointment</span>
          </h2>
          <p className="text-lg text-gray-600">
            Get in touch with us to schedule your consultation
          </p>
        </div>

        <div className="glass rounded-3xl p-8 md:p-12 shadow-soft">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all"
                required
              />
            </div>

            {/* Phone and Email */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all"
                  required
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Message / Symptoms
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your symptoms or reason for appointment"
                rows="5"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all resize-none"
                required
              ></textarea>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button
                type="submit"
                className="flex-1 px-6 py-4 bg-teal-700 text-white rounded-xl font-semibold hover:bg-teal-800 transition-all duration-300 flex items-center justify-center gap-2 shadow-soft hover-lift"
              >
                <FiSend size={20} />
                Submit Request
              </button>
              <button
                type="button"
                onClick={handleWhatsApp}
                className="flex-1 px-6 py-4 border-2 border-teal-700 text-teal-700 rounded-xl font-semibold hover:bg-teal-50 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <FaWhatsapp size={20} />
                WhatsApp Now
              </button>
            </div>

            <p className="text-center text-sm text-gray-600 pt-4">
              We will contact you within 24 hours to confirm your appointment
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
