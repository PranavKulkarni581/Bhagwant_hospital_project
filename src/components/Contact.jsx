import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi'

export default function Contact() {
  return (
    <section id="contact" className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Reach out to us for any inquiries or to schedule your consultation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Contact Information */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-teal-100">
                  <FiMapPin className="text-teal-700" size={20} />
                </div>
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900 mb-1">Address</h3>
                <p className="text-gray-600">
                  Shubham Nursing Home<br />
                  Chhatrapati Colony<br />
                  Kurduwadi Road, Barshi<br />
                  Maharashtra, India
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-teal-100">
                  <FiPhone className="text-teal-700" size={24} />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Phone</h3>
                <p className="text-gray-600">
                  <a href="tel:+917722027329" className="hover:text-teal-700 transition-colors">
                    +91 7722027329
                  </a>
                </p>
                <p className="text-gray-600">
                  <a href="tel:+917057632069" className="hover:text-teal-700 transition-colors">
                    +91 7057632069
                  </a>
                </p>
                <p className="text-xs text-gray-500 mt-1\">Available 24/7</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-teal-100">
                  <FiMail className="text-teal-700" size={20} />
                </div>
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900 mb-1">Email</h3>
                <p className="text-sm text-gray-600\">
                  <a href="mailto:shubhamnimkar7@gmail.com" className="hover:text-teal-700 transition-colors">
                    shubhamnimkar7@gmail.com
                  </a>
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Working Hours</h3>
              <div className="space-y-2 text-gray-600">
                <p className="flex justify-between">
                  <span>Morning:</span>
                  <span className="font-semibold">10:00 AM - 3:00 PM</span>
                </p>
                <p className="flex justify-between">
                  <span>Evening:</span>
                  <span className="font-semibold">5:00 PM - 9:00 PM</span>
                </p>
                <p className="flex justify-between">
                  <span>Emergency:</span>
                  <span className="font-semibold">24×7 Available</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right - Map Placeholder */}
          <div className="h-72 md:h-80 min-h-72 glass rounded-2xl p-3 overflow-hidden shadow-glow animate-slideInRight\">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3786.0699999999998!2d75.2!3d17.67!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDQwJzEyLjAiTiA3NcKwMTInMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: '16px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-2xl"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}
