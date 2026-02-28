import Link from 'next/link';
import { FiScissors, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp, FaInstagram, FaFacebook, FaTiktok } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-dark-950 border-t border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center">
                <FiScissors className="text-white text-xl rotate-45" />
              </div>
              <div>
                <div className="font-display text-lg font-bold text-white">CutPro</div>
                <div className="text-gold-400 text-xs -mt-1">Barber Booking</div>
              </div>
            </Link>
            <p className="text-dark-400 text-sm leading-relaxed mb-6">
              The premium platform connecting you with the best barbers in Port Harcourt. Book your style, anytime.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: FaWhatsapp, href: 'https://wa.me/2349133767432', color: 'hover:text-green-400' },
                { icon: FaInstagram, href: '#', color: 'hover:text-pink-400' },
                { icon: FaFacebook, href: '#', color: 'hover:text-blue-400' },
                { icon: FaTiktok, href: '#', color: 'hover:text-white' },
              ].map(({ icon: Icon, href, color }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={`w-9 h-9 rounded-lg bg-dark-800 flex items-center justify-center text-dark-400 ${color} transition-colors`}>
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/barbers', label: 'Find Barbers' },
                { href: '/book', label: 'Book Appointment' },
                { href: '/auth/register', label: 'Become a Barber' },
                { href: '/auth/login', label: 'Sign In' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-dark-400 hover:text-gold-400 text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Services</h3>
            <ul className="space-y-3">
              {['Classic Haircut', 'Fade Cut', 'Beard Trim', 'Dreadlocks', 'Braids', 'Hair Coloring', 'VIP Package'].map((s) => (
                <li key={s}>
                  <Link href="/barbers" className="text-dark-400 hover:text-gold-400 text-sm transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin className="text-gold-500 mt-0.5 shrink-0" />
                <span className="text-dark-400 text-sm">cool city, Enugu State, Nigeria</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="text-gold-500 shrink-0" />
                <a href="tel:+2348012345678" className="text-dark-400 hover:text-gold-400 text-sm transition-colors">+234 9133767432</a>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-gold-500 shrink-0" />
                <a href="mailto:scottplug001@gmail.com" className="text-dark-400 hover:text-gold-400 text-sm transition-colors">scottplug001@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp className="text-green-400 shrink-0" />
                <a href="https://wa.me/2349133767432" target="_blank" rel="noopener noreferrer" className="text-dark-400 hover:text-green-400 text-sm transition-colors">Chat on WhatsApp</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-dark-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-sm">© {new Date().getFullYear()} CutPro. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-dark-500 hover:text-dark-300 text-xs transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-dark-500 hover:text-dark-300 text-xs transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
