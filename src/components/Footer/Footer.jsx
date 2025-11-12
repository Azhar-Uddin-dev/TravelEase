import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className="relative text-white mt-auto bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://images.autox.com/uploads/2025/09/Lotus-Emeya-Akoya-White-1758861714086.webp')",
      }}
    >
      {/* Overlay for better text visibility */}
      <div className="absolute inset-0 bg-black bg-opacity-70 backdrop-blur-[2px]"></div>

      <div className="relative container mx-auto px-4 py-20 md:py-28 min-h-[500px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand Info */}
          <div>
            <h3 className="text-3xl font-extrabold mb-4 text-emerald-400 drop-shadow-md">
              TravelEase
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Your trusted partner for vehicle booking and trip management.
              Explore the world with ease and comfort.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-emerald-300">
              Quick Links
            </h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="/" className="hover:text-emerald-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/vehicles" className="hover:text-emerald-400 transition">
                  All Vehicles
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-emerald-400 transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-emerald-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-emerald-300">
              Follow Us
            </h4>
            <div className="flex space-x-5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-emerald-400 transition text-3xl"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-emerald-400 transition text-3xl"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-emerald-400 transition text-3xl"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-emerald-400 transition text-3xl"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; {currentYear} TravelEase. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

