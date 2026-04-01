import { FiPhone, FiMessageCircle } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

export default function FloatingButtons() {
  const handleCallNow = () => {
    window.location.href = 'tel:+919876543210'
  }

  const handleWhatsApp = () => {
    window.open('https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment', '_blank')
  }

  return (
    <>
      {/* WhatsApp Button - Bottom Right */}
      <button
        onClick={handleWhatsApp}
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover-lift transition-all duration-300 animate-bounce"
      >
        <FaWhatsapp size={28} />
      </button>

      {/* Call Button - Mobile Bottom Center (Sticky) */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden z-40 bg-teal-700 text-white border-t-2 border-teal-800">
        <button
          onClick={handleCallNow}
          className="w-full py-4 flex items-center justify-center gap-2 font-semibold hover:bg-teal-800 transition-colors"
        >
          <FiPhone size={20} />
          Call Now - +91 98765 43210
        </button>
      </div>

      {/* Add padding to body for mobile to prevent overlap */}
      <style>{`
        @media (max-width: 768px) {
          body {
            padding-bottom: 60px;
          }
        }
      `}</style>
    </>
  )
}
