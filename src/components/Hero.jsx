import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const ZOMATO_URL = 'https://www.zomato.com/thiruvananthapuram/search?q=capital+mandi+house';
const SWIGGY_URL = 'https://www.swiggy.com/city/thiruvananthapuram';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with cinematic overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent z-10" />
        <div className="absolute inset-0 bg-charcoal/30 z-10" />
        <motion.img
          src="/hero.png"
          alt="Authentic Arabian Mandhi"
          className="w-full h-full object-cover"
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.5, ease: 'easeOut' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <span className="text-gold font-body tracking-[0.4em] uppercase text-xs md:text-sm mb-6 block font-medium">
            Welcome to the house of flavor
          </span>
          <h1 className="text-5xl md:text-8xl font-black mb-8 leading-tight tracking-tighter text-white drop-shadow-2xl">
            Authentic Arabian <br />
            <span className="text-gold italic font-light">Mandhi</span>
          </h1>
          <p className="text-lg md:text-xl text-sand/90 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Juicy grilled meats, fragrant rice, and unforgettable flavors — served fresh every day.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <motion.a
              href={ZOMATO_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gold text-charcoal px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm glow-btn group flex items-center gap-2 shadow-lg shadow-gold/30"
            >
              Order on Zomato
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </motion.a>
            <motion.a
              href="#menu"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-white/30 hover:border-gold hover:text-gold text-white px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm transition-all"
            >
              View Menu
            </motion.a>
          </div>

          {/* Order Platform Badges */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/30">Also available on</span>
            <a
              href={SWIGGY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-widest text-white/50 hover:text-gold transition-colors font-bold border border-white/10 px-4 py-1.5 rounded-full hover:border-gold/40"
            >
              Swiggy
            </a>
            <a
              href={ZOMATO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-widest text-white/50 hover:text-gold transition-colors font-bold border border-white/10 px-4 py-1.5 rounded-full hover:border-gold/40"
            >
              Zomato
            </a>
          </div>
        </motion.div>
      </div>


    </section>
  );
};

export default Hero;
