import { motion } from 'framer-motion';
import { MapPin, Phone, Navigation, Clock } from 'lucide-react';

const ZOMATO_URL = 'https://www.zomato.com/thiruvananthapuram/search?q=capital+mandi+house';

const branches = [
  {
    name: 'Venpalavattom Branch',
    address: 'Opposite Lulu Mall, NH Bypass, Venpalavattom, Thiruvananthapuram.',
    phone: '+91 90483 33388',
    tel: '+919048333388',
    time: '12:00 PM – 01:00 AM',
    mapUrl: 'https://www.google.com/maps/search/Capital+Mandi+House+Opposite+Lulu+Mall+Venpalavattom+Thiruvananthapuram',
    mapEmbed: 'https://maps.google.com/maps?q=Capital+Mandi+House+Venpalavattom+Thiruvananthapuram&output=embed',
  },
  {
    name: 'Technopark Branch',
    address: 'Opposite Technopark Phase 1 Main Gate, Kazhakkoottam, Thiruvananthapuram.',
    phone: '+91 90483 33344',
    tel: '+919048333344',
    time: '11:30 AM – 12:30 AM',
    mapUrl: 'https://www.google.com/maps/search/Capital+Mandi+House+Technopark+Kazhakkoottam+Thiruvananthapuram',
    mapEmbed: 'https://maps.google.com/maps?q=Capital+Mandi+House+Technopark+Thiruvananthapuram&output=embed',
  },
  {
    name: 'Venjarammoodu Branch',
    address: 'Main Road, Venjarammoodu Junction, Thiruvananthapuram.',
    phone: '+91 90483 33322',
    tel: '+919048333322',
    time: '12:00 PM – 12:00 AM',
    mapUrl: 'https://www.google.com/maps/search/Capital+Mandi+House+Venjarammoodu+Thiruvananthapuram',
    mapEmbed: 'https://maps.google.com/maps?q=Capital+Mandi+House+Venjarammoodu+Thiruvananthapuram&output=embed',
  },
];

const Locations = () => {
  return (
    <section id="locations" className="py-24 bg-charcoal relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 blur-[150px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold uppercase tracking-[0.3em] text-xs font-bold"
          >
            Find a Branch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black mt-4 mb-6"
          >
            Visit Us <span className="text-gold italic">Today</span>
          </motion.h2>
          <p className="text-lightgray max-w-xl mx-auto">
            Three branches across Thiruvananthapuram — we're always close by.
          </p>
        </div>

        {/* Branch Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {branches.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card overflow-hidden flex flex-col group hover:border-gold/30 transition-all"
            >
              {/* Google Maps Embed */}
              <div className="h-48 w-full overflow-hidden">
                <iframe
                  title={b.name}
                  src={b.mapEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(60%) invert(90%) hue-rotate(180deg)' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Info */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-start gap-3 mb-5">
                  <div className="p-2 bg-gold/10 rounded-lg shrink-0 mt-1 group-hover:bg-gold transition-colors">
                    <MapPin className="text-gold group-hover:text-charcoal transition-colors" size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black mb-1">{b.name}</h3>
                    <p className="text-sm text-lightgray font-light leading-relaxed">{b.address}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <a
                    href={`tel:${b.tel}`}
                    className="flex items-center gap-3 text-gold font-bold text-sm hover:text-white transition-colors group/phone"
                  >
                    <Phone size={15} className="shrink-0" />
                    <span className="group-hover/phone:underline">{b.phone}</span>
                  </a>
                  <div className="flex items-center gap-3 text-lightgray text-xs uppercase tracking-widest">
                    <Clock size={14} className="shrink-0 text-gold/60" />
                    <span>Open {b.time}</span>
                  </div>
                </div>

                <div className="mt-auto grid grid-cols-2 gap-3">
                  <a
                    href={b.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gold text-charcoal py-3 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-gold/80 transition-all"
                  >
                    <Navigation size={14} />
                    Directions
                  </a>
                  <a
                    href={ZOMATO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-gold/30 text-gold py-3 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-gold hover:text-charcoal transition-all"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Big CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="p-12 glass-card bg-gradient-to-r from-gold/5 via-transparent to-softred/5 text-center border-gold/10"
        >
          <h3 className="text-3xl font-black mb-4 italic">Planning a big gathering?</h3>
          <p className="text-lightgray mb-8 max-w-lg mx-auto">
            We offer party catering and group bookings for all branches. Let us handle the feast!
          </p>
          <a
            href="#contact"
            className="bg-gold text-charcoal px-10 py-4 rounded-full font-black uppercase tracking-widest text-sm glow-btn inline-block hover:bg-gold/80 transition-all"
          >
            Contact Catering Team
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Locations;
