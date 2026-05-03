import { Link } from 'react-router-dom';
import { Github, Twitter, Instagram, Mail, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-gray-200 dark:border-white/5 bg-gray-50 dark:bg-dark-600">
      <div className="page-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-purple flex items-center justify-center text-white font-bold text-lg">F</div>
              <span className="text-xl font-display font-bold gradient-text">FoodFlix</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              AI-powered food delivery platform with cinematic UI, real-time tracking, and premium dining experience.
            </p>
          </div>

          {/* Links */}
          {[
            { title: 'Product', links: ['Features', 'Restaurants', 'Pricing', 'AI Recs'] },
            { title: 'Company', links: ['About', 'Careers', 'Blog', 'Press'] },
            { title: 'Support', links: ['Help Center', 'Contact', 'Privacy', 'Terms'] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-bold text-gray-900 dark:text-white mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500 transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
            © 2026 FoodFlix. Made with <Heart size={14} className="fill-red-500 text-red-500" /> for foodies.
          </p>
          <div className="flex gap-3">
            {[Github, Twitter, Instagram, Mail].map((Icon, i) => (
              <a key={i} href="#" className="p-2 rounded-xl text-gray-400 hover:text-primary-500 hover:bg-primary-500/10 transition-all duration-300">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
