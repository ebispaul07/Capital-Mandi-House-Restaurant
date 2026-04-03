import { motion } from 'framer-motion';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone, MessageCircle } from 'lucide-react';

const ZOMATO_URL = 'https://www.zomato.com/thiruvananthapuram/search?q=capital+mandi+house';
const SWIGGY_URL = 'https://www.swiggy.com/city/thiruvananthapuram';
const WHATSAPP_URL = 'https://wa.me/919048333388?text=Hi%20Capital%20Mandi%20House!';

const Footer = () => {
  return (
    <footer className="pt-20 pb-10 bg-[#050505] border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 blur-[150px] rounded-full -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex flex-col mb-6">
              <span className="text-3xl font-heading font-black tracking-tighter text-gold uppercase">Capital</span>
              <span className="text-sm font-body tracking-[0.3em] font-medium text-sand -mt-1 uppercase">Mandi House</span>
            </div>
            <p className="text-lightgray text-sm leading-relaxed mb-6 font-light">
              Authentic Arabian Mandhi & BBQ in Thiruvananthapuram. A feast of flavors, served fresh every day.
            </p>
            <div className="flex items-center gap-4">
              <motion.a whileHover={{ y: -4, scale: 1.1 }} href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-gold flex items-center justify-center text-gold/70 hover:text-charcoal transition-all">
                <Instagram size={18} />
              </motion.a>
              <motion.a whileHover={{ y: -4, scale: 1.1 }} href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-gold flex items-center justify-center text-gold/70 hover:text-charcoal transition-all">
                <Facebook size={18} />
              </motion.a>
              <motion.a whileHover={{ y: -4, scale: 1.1 }} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-green-500 flex items-center justify-center text-gold/70 hover:text-white transition-all">
                <MessageCircle size={18} />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Quick Links</h4>
            <ul className="space-y-3.5">
              {[
                { name: 'Home', href: '#' },
                { name: 'Our Menu', href: '#menu' },
                { name: 'About Us', href: '#about' },
                { name: 'Photo Gallery', href: '#gallery' },
                { name: 'Customer Reviews', href: '#reviews' },
                { name: 'Our Locations', href: '#locations' },
                { name: 'Contact Us', href: '#contact' },
              ].map((l) => (
                <li key={l.name}>
                  <a href={l.href} className="text-lightgray hover:text-gold text-sm transition-colors uppercase tracking-widest font-light flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-3 h-[1px] bg-gold transition-all duration-300 hidden sm:block" />
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Order Platforms */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Order Online</h4>
            <div className="space-y-4">
              <a
                href={ZOMATO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 glass-card border-white/5 hover:border-softred/40 group transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-softred/10 group-hover:bg-softred flex items-center justify-center text-softred group-hover:text-white transition-all font-black text-xs">Z</div>
                <div>
                  <p className="font-black text-sm text-white">Zomato</p>
                  <p className="text-xs text-lightgray/60 font-light">Order & delivery</p>
                </div>
              </a>
              <a
                href={SWIGGY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 glass-card border-white/5 hover:border-orange-400/40 group transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 group-hover:bg-orange-500 flex items-center justify-center text-orange-400 group-hover:text-white transition-all font-black text-xs">S</div>
                <div>
                  <p className="font-black text-sm text-white">Swiggy</p>
                  <p className="text-xs text-lightgray/60 font-light">Fast delivery</p>
                </div>
              </a>
            </div>

            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4 mt-8">Hours</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-lightgray">
                <span className="font-light">Mon – Thu</span>
                <span className="text-gold font-bold">12 PM – 1 AM</span>
              </div>
              <div className="flex justify-between text-lightgray">
                <span className="font-light">Fri – Sat</span>
                <span className="text-gold font-bold">12 PM – 1:30 AM</span>
              </div>
              <div className="flex justify-between text-lightgray">
                <span className="font-light">Sunday</span>
                <span className="text-gold font-bold">12 PM – 1 AM</span>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Contact</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <MapPin className="text-gold shrink-0 mt-0.5" size={16} />
                <span className="text-lightgray text-sm leading-relaxed font-light">Opp. Lulu Mall, NH Bypass, Venpalavattom, Thiruvananthapuram</span>
              </li>
              <li>
                <a href="tel:+919048333388" className="flex items-center gap-3 text-lightgray hover:text-gold transition-colors text-sm font-light group">
                  <Phone className="text-gold shrink-0 group-hover:scale-110 transition-transform" size={16} />
                  +91 90483 33388
                </a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-lightgray hover:text-green-400 transition-colors text-sm font-light group">
                  <MessageCircle className="text-green-400 shrink-0 group-hover:scale-110 transition-transform" size={16} />
                  WhatsApp Us
                </a>
              </li>
              <li>
                <a href="mailto:hello@capitalmandihouse.com" className="flex items-center gap-3 text-lightgray hover:text-gold transition-colors text-sm font-light group">
                  <Mail className="text-gold shrink-0 group-hover:scale-110 transition-transform" size={16} />
                  hello@capitalmandihouse.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-lightgray/50 uppercase tracking-widest">
            &copy; 2026 Capital Mandi House. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-[11px] text-lightgray/50 uppercase tracking-widest">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
