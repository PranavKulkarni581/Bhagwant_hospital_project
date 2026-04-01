import { FiPhone, FiFacebook, FiInstagram, FiTwitter, FiLinkedin } from 'react-icons/fi'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-2">BHAGWANT</h3>
            <p className="text-gray-400 text-sm">
              Dr Padwal Shri Bhagwant Superspeciality Hospital
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Excellence in Medical Care
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#home" className="hover:text-teal-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-teal-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Services</a></li>
              <li><a href="#doctors" className="hover:text-teal-400 transition-colors">Doctors</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Brain Surgery</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Spine Surgery</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Orthopaedics</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Emergency Care</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <div className="space-y-3">
              <p className="flex items-center gap-2 text-gray-400 text-sm">
                <FiPhone size={16} />
                <a href="tel:+919876543210" className="hover:text-teal-400 transition-colors">
                  +91 98765 43210
                </a>
              </p>
              <p className="text-gray-400 text-sm">
                <a href="mailto:info@bhagwanthospital.com" className="hover:text-teal-400 transition-colors">
                  info@bhagwanthospital.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="flex justify-center items-center gap-6 py-8 border-t border-gray-800">
          <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors" aria-label="Facebook">
            <FiFacebook size={20} />
          </a>
          <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors" aria-label="Instagram">
            <FiInstagram size={20} />
          </a>
          <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors" aria-label="Twitter">
            <FiTwitter size={20} />
          </a>
          <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors" aria-label="LinkedIn">
            <FiLinkedin size={20} />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center pt-8 border-t border-gray-800">
          <p className="text-gray-500 text-sm">
            © {currentYear} Dr Padwal Shri Bhagwant Superspeciality Hospital. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs mt-2">
            Barshi, Maharashtra | Emergency: +91 98765 43210
          </p>
        </div>
      </div>
    </footer>
  )
}
