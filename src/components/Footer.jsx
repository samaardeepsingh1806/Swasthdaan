import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-red-800 to-red-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <div className="text-2xl animate-pulse">❤️</div>
              <span className="text-xl font-bold">Swasthdaan</span>
            </div>
            <p className="text-red-100 mb-4 text-sm">
              Connecting hearts, saving lives through organ donation.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors duration-300">
                <span className="text-sm">📱</span>
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors duration-300">
                <span className="text-sm">📧</span>
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors duration-300">
                <span className="text-sm">🌐</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-3 text-red-200">Quick Links</h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link to="/" className="text-red-100 hover:text-white transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-red-100 hover:text-white transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/donor-registration" className="text-red-100 hover:text-white transition-colors duration-300">
                  Become a Donor
                </Link>
              </li>
              <li>
                <Link to="/request-organ" className="text-red-100 hover:text-white transition-colors duration-300">
                  Request Organ
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-3 text-red-200">Support</h3>
            <ul className="space-y-1 text-sm">
              <li>
                <a href="/contact" className="text-red-100 hover:text-white transition-colors duration-300">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/faq" className="text-red-100 hover:text-white transition-colors duration-300">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/privacy" className="text-red-100 hover:text-white transition-colors duration-300">
                  Privacy Policy
                </a>
              </li>
              <li>
                <div className="text-red-100 font-medium">Emergency: 1-800-DONATE</div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 pt-4 border-t border-red-700">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <div className="text-red-200 mb-2 md:mb-0">
              © {new Date().getFullYear()} Swasthdaan. All rights reserved.
            </div>
            <div className="flex items-center space-x-2 text-red-200">
              <span>Made with</span>
              <span className="text-red-400 animate-pulse">❤️</span>
              <span>for humanity</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
