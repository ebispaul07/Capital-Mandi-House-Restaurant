import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';

const ZOMATO_URL = 'https://www.zomato.com/thiruvananthapuram/search?q=capital+mandi+house';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Locations', href: '#locations' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col shrink-0"
        >
          <span className="text-2xl font-heading font-black tracking-tighter text-gold uppercase">Capital</span>
          <span className="text-xs font-body tracking-[0.3em] font-medium text-sand -mt-1 uppercase">Mandi House</span>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-7">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="text-xs font-medium uppercase tracking-widest text-lightgray hover:text-gold transition-colors relative group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          <motion.a
            href="tel:+919048333388"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-gold hover:text-white transition-colors"
            title="Call Us"
          >
            <Phone size={20} />
          </motion.a>
          <motion.a
            href={ZOMATO_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gold hover:bg-gold/80 text-charcoal px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest transition-all glow-btn"
          >
            Order Now
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-sand"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-nav bg-charcoal border-b border-white/10"
          >
            <div className="px-6 py-8 flex flex-col space-y-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-heading tracking-widest text-sand hover:text-gold transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-6 border-t border-white/5 flex flex-col space-y-3">
                <a
                  href={ZOMATO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-gold text-charcoal py-4 rounded-xl font-bold uppercase tracking-widest text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Order on Zomato
                </a>
                <a
                  href="tel:+919048333388"
                  className="w-full border border-gold text-gold py-4 rounded-xl font-bold uppercase tracking-widest text-center flex items-center justify-center gap-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Phone size={16} /> Call Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
