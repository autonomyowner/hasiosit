import { Link } from "react-router-dom";
import { useLanguage } from "../lib/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">🌴</span>
              <div>
                <div className="font-display text-2xl font-bold">Hasio</div>
                <div className="text-sm text-primary-400">Al-Ahsa Oasis Guide</div>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-4">
              Your AI-powered travel companion for exploring Al-Ahsa Oasis, a UNESCO World Heritage Site with 6,000 years of history.
            </p>
            <div className="flex gap-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary-500 flex items-center justify-center transition-colors"
              >
                𝕏
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary-500 flex items-center justify-center transition-colors"
              >
                📷
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary-500 flex items-center justify-center transition-colors"
              >
                f
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">{t.explore}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/explore" className="text-gray-400 hover:text-primary-400 transition-colors">
                  {t.lodging}
                </Link>
              </li>
              <li>
                <Link to="/explore" className="text-gray-400 hover:text-primary-400 transition-colors">
                  {t.food}
                </Link>
              </li>
              <li>
                <Link to="/explore" className="text-gray-400 hover:text-primary-400 transition-colors">
                  {t.events}
                </Link>
              </li>
              <li>
                <Link to="/explore" className="text-gray-400 hover:text-primary-400 transition-colors">
                  {t.destinations}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy-policy" className="text-gray-400 hover:text-primary-400 transition-colors">
                  {t.privacyPolicy}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-400 hover:text-primary-400 transition-colors">
                  {t.termsOfService}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-primary-400 transition-colors">
                  {t.about}
                </Link>
              </li>
              <li>
                <a href="mailto:privacy@hasio.xyz" className="text-gray-400 hover:text-primary-400 transition-colors">
                  {t.contact}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
          <p>© {currentYear} Hasio. All rights reserved.</p>
          <p>Made with ❤️ for Al-Ahsa</p>
        </div>
      </div>
    </footer>
  );
}
