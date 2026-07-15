import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, MessageCircle, Video, Users, ArrowUpRight, Mail } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const footerLinks = {
    shop: [
      { name: 'New Arrivals', path: '/shop' },
      { name: 'Bestsellers', path: '/shop' },
      { name: 'Sneakers', path: '/shop?sneakers' },
      { name: 'Fashion', path: '/shop?fashion' },
      { name: 'Skincare', path: '/shop?skincare' },
      { name: 'Perfume', path: '/shop?perfume' },
    ],
    support: [
      { name: 'Contact Us', path: '#' },
      { name: 'Shipping Info', path: '#' },
      { name: 'Returns & Exchanges', path: '#' },
      { name: 'Size Guide', path: '#' },
      { name: 'FAQ', path: '#' },
    ],
    company: [
      { name: 'About Us', path: '#' },
      { name: 'Careers', path: '#' },
      { name: 'Press', path: '#' },
      { name: 'Sustainability', path: '#' },
      { name: 'Affiliates', path: '#' },
    ],
    legal: [
      { name: 'Privacy Policy', path: '#' },
      { name: 'Terms of Service', path: '#' },
      { name: 'Cookie Policy', path: '#' },
      { name: 'Accessibility', path: '#' },
    ],
  };

  return (
    <footer className="bg-black border-t border-white/5">
      {/* Newsletter */}
      <div className="border-b border-white/5">
        <div className="w-full px-6 lg:px-12 py-16 lg:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl lg:text-5xl font-light tracking-wider mb-4"
            >
              JOIN THE <span className="text-gradient-gold">AURA</span> WORLD
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white/50 mb-8 max-w-lg mx-auto"
            >
              Subscribe for exclusive drops, early access to new collections, and member-only offers.
            </motion.p>
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-white/5 border border-white/10 px-12 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-gold/50"
                />
              </div>
              <button
                type="submit"
                className="px-8 py-3 bg-white text-black text-xs font-medium tracking-widest uppercase hover:bg-gold transition-colors"
              >
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </button>
            </motion.form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="w-full px-6 lg:px-12 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-8 lg:mb-0">
            <Link to="/" className="text-2xl font-bold tracking-[0.3em] block mb-4">
              AURA
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
              Redefining luxury streetwear and lifestyle. Where premium craftsmanship meets modern aesthetics.
            </p>
            <div className="flex gap-3">
              {[Globe, MessageCircle, Video, Users].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 flex items-center justify-center border border-white/10 hover:border-gold/50 hover:text-gold transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-white/60 mb-4">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-sm text-white/40 hover:text-white transition-colors flex items-center gap-1 group"
                    >
                      {link.name}
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="w-full px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} AURA. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-white/30">We accept:</span>
            <div className="flex gap-2">
              {['Visa', 'MC', 'Amex', 'PayPal', 'UPI'].map(payment => (
                <span key={payment} className="px-2 py-1 border border-white/10 text-[10px] text-white/40">
                  {payment}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
