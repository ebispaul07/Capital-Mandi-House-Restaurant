import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MessageCircle, MapPin, Send, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

const WHATSAPP_URL = 'https://wa.me/919048333388?text=Hi%20Capital%20Mandi%20House!';

const contactMethods = [
  {
    icon: Phone,
    label: 'Call Us',
    value: '+91 90483 33388',
    sub: 'Available till 1 AM daily',
    href: 'tel:+919048333388',
    color: 'text-gold',
    bg: 'bg-gold/10',
    hover: 'hover:bg-gold group-hover:text-charcoal',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with us instantly',
    sub: 'Quick replies guaranteed',
    href: WHATSAPP_URL,
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    hover: 'hover:bg-green-400 group-hover:text-white',
    external: true,
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'hello@capitalmandihouse.com',
    sub: 'For catering & bulk orders',
    href: 'mailto:hello@capitalmandihouse.com',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    hover: 'hover:bg-blue-500 group-hover:text-white',
  },
  {
    icon: MapPin,
    label: 'Main Branch',
    value: 'Opp. Lulu Mall, Venpalavattom',
    sub: 'Thiruvananthapuram, Kerala',
    href: 'https://www.google.com/maps/search/Capital+Mandi+House+Venpalavattom+Thiruvananthapuram',
    color: 'text-softred',
    bg: 'bg-softred/10',
    hover: 'hover:bg-softred group-hover:text-white',
    external: true,
  },
];

const sliderImages = [
  { url: '/hero.png', label: 'Authentic Mandhi Feast' },
  { url: '/chicken-mandi.png', label: 'Signature Chicken Mandhi' },
  { url: '/alfaham.png', label: 'Charcoal Alfaham Grill' },
  { url: '/ambiance.png', label: 'Premium Dining Ambiance' },
  { url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80', label: 'Mix Grill Platter' },
  { url: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&q=80', label: 'Smoky BBQ Chicken' },
  { url: 'https://images.unsplash.com/photo-1561651188-d207bbec4ec3?w=800&q=80', label: 'Classic Shawarma' },
  { url: 'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=800&q=80', label: 'Hummus & Kuboos' },
  { url: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&q=80', label: 'Fresh Mango Lassie' },
  { url: 'https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=800&q=80', label: 'Grilled Fish Mandhi' },
];

const FoodSlider = () => {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % sliderImages.length);
    }, 3000);
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  const go = (dir) => {
    clearInterval(timerRef.current);
    setCurrent((c) => (c + dir + sliderImages.length) % sliderImages.length);
    startTimer();
  };

  return (
    <div className="relative rounded-2xl overflow-hidden h-[320px] shadow-2xl shadow-black/60 group">
      {/* Images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img
            src={sliderImages[current].url}
            alt={sliderImages[current].label}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.onerror = null; e.target.src = '/hero.png'; }}
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Label */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`label-${current}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
          className="absolute bottom-14 left-5 right-5 z-10"
        >
          <p className="text-white font-black text-lg drop-shadow-lg leading-snug">
            {sliderImages[current].label}
          </p>
          <div className="h-0.5 w-10 bg-gold rounded-full mt-1" />
        </motion.div>
      </AnimatePresence>

      {/* Dot Indicators */}
      <div className="absolute bottom-4 left-0 right-0 z-10 flex justify-center gap-1.5">
        {sliderImages.map((_, i) => (
          <button
            key={i}
            onClick={() => { clearInterval(timerRef.current); setCurrent(i); startTimer(); }}
            className={`transition-all duration-300 rounded-full ${
              i === current ? 'bg-gold w-5 h-1.5' : 'bg-white/30 w-1.5 h-1.5 hover:bg-white/60'
            }`}
          />
        ))}
      </div>

      {/* Prev / Next */}
      <button
        onClick={() => go(-1)}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/40 hover:bg-gold flex items-center justify-center text-white hover:text-charcoal transition-all opacity-0 group-hover:opacity-100"
      >
        <ChevronLeft size={16} />
      </button>
      <button
        onClick={() => go(1)}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/40 hover:bg-gold flex items-center justify-center text-white hover:text-charcoal transition-all opacity-0 group-hover:opacity-100"
      >
        <ChevronRight size={16} />
      </button>

      {/* Counter badge REMOVED */}
    </div>
  );
};

const Contact = () => {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hi Capital Mandi House! 👋\n\nName: ${form.name}\nPhone: ${form.phone}\n\nMessage: ${form.message}`
    );
    window.open(`https://wa.me/919048333388?text=${msg}`, '_blank');
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 w-[600px] h-[600px] bg-gold/5 blur-[180px] rounded-full -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold uppercase tracking-[0.3em] text-xs font-bold"
          >
            Get in Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black mt-4 mb-6"
          >
            We'd Love to <span className="text-gold italic">Hear From You</span>
          </motion.h2>
          <p className="text-lightgray max-w-xl mx-auto">
            Reservations, catering inquiries, or just saying hello — reach us any way you like.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Left: Contact Cards + Food Quote */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-4 flex flex-col h-full"
          >
            {contactMethods.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={i}
                  href={item.href}
                  target={item.external ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-center gap-5 p-5 glass-card border-white/5 hover:border-gold/30 transition-all group"
                >
                  <div className={`${item.bg} ${item.hover} p-4 rounded-2xl transition-all shrink-0`}>
                    <Icon className={`${item.color} group-hover:text-inherit transition-colors`} size={22} />
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-lightgray mb-0.5 font-bold">{item.label}</p>
                    <p className="font-black text-white text-sm truncate">{item.value}</p>
                    <p className="text-xs text-lightgray/50 mt-0.5 font-light">{item.sub}</p>
                  </div>
                  <Send size={14} className="text-gold/20 group-hover:text-gold transition-colors shrink-0" />
                </motion.a>
              );
            })}

            {/* Food Photo Slider — grows to fill remaining height */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex-grow"
            >
              <div className="h-full min-h-[260px]">
                <FoodSlider />
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Message Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass-card p-10 border-white/5 flex flex-col"
          >
            <h3 className="text-2xl font-black mb-2">Send a Message</h3>
            <p className="text-lightgray text-sm mb-8 font-light">
              Fill out the form below and we'll reply via WhatsApp instantly.
            </p>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="text-5xl mb-4">🎉</div>
                <h4 className="text-2xl font-black text-gold mb-2">Opening WhatsApp!</h4>
                <p className="text-lightgray">Your message is ready. We'll reply shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-xs uppercase tracking-widest font-bold text-lightgray mb-2 block">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Arjun Nair"
                    className="w-full bg-white/5 border border-white/10 focus:border-gold rounded-xl px-5 py-4 text-white placeholder-lightgray/30 outline-none transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest font-bold text-lightgray mb-2 block">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full bg-white/5 border border-white/10 focus:border-gold rounded-xl px-5 py-4 text-white placeholder-lightgray/30 outline-none transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest font-bold text-lightgray mb-2 block">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="e.g. I'd like to book a table for 10 people this Saturday..."
                    className="w-full bg-white/5 border border-white/10 focus:border-gold rounded-xl px-5 py-4 text-white placeholder-lightgray/30 outline-none transition-colors text-sm resize-none"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gold text-charcoal py-5 rounded-xl font-black uppercase tracking-widest text-sm glow-btn flex items-center justify-center gap-3"
                >
                  <MessageCircle size={18} />
                  Send via WhatsApp
                </motion.button>
                <div className="text-center">
                  <span className="text-xs text-lightgray/40 uppercase tracking-widest">or call directly</span>
                </div>
                <a
                  href="tel:+919048333388"
                  className="w-full border border-gold/30 text-gold py-4 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-gold hover:text-charcoal transition-all"
                >
                  <Phone size={16} />
                  +91 90483 33388
                </a>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
