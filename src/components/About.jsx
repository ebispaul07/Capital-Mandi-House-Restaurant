import { motion } from 'framer-motion';
import { Clock, Users, ShieldCheck, MapPin, ParkingCircle, Bike } from 'lucide-react';

const features = [
  { icon: ShieldCheck, title: "Authentic Taste", description: "Original Yemeni recipes with high-quality imported spices." },
  { icon: Users, title: "Family Friendly", description: "Spacious seating areas perfect for big groups and families." },
  { icon: Clock, title: "Late Night Dining", description: "Satisfy your cravings until 1 AM, every single day." },
  { icon: ParkingCircle, title: "Ample Parking", description: "Stress-free parking available across all our branches." },
  { icon: Bike, title: "Delivery & Takeaway", description: "Enjoy the mandhi experience at the comfort of your home." },
  { icon: MapPin, title: "Prime Locations", description: "Easily accessible spots in Venpalavattom, Kazhakkoottam & Venjarammoodu." },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* About Section */}
      <div className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gold/20 blur-[100px] rounded-full -z-10 translate-x-10 translate-y-10" />
            <img 
              src="/ambiance.png" 
              alt="Capital Mandi House Interior"
              className="rounded-3xl shadow-2xl border border-white/10"
            />
            <div className="absolute -bottom-10 -right-10 bg-gold p-8 rounded-2xl shadow-xl hidden md:block">
                <span className="text-charcoal font-black text-4xl block">10+</span>
                <span className="text-charcoal/80 font-bold uppercase tracking-widest text-xs">Flavor Variants</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
              An Arabian Feast <br />
              <span className="text-gold italic">Redefined</span>
            </h2>
            <p className="text-lightgray text-lg leading-relaxed mb-8">
              At Capital Mandi House, we bring the true essence of Arabian hospitality to your table. Our journey started with a simple passion: to serve the most authentic, flavorful, and juicy Mandhi in Kerala.
            </p>
            <p className="text-lightgray text-lg leading-relaxed mb-10">
              From our signature slow-cooked rice to our smoky charcoal-grilled meats, every dish is a celebration of tradition and taste. Whether you're here for a family dinner or a late-night craving, we promise an experience that stays with you.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
                <div>
                   <h4 className="text-gold font-black text-xl mb-1">Quality First</h4>
                   <p className="text-sm text-lightgray font-light">Fresh ingredients sourced daily.</p>
                </div>
                <div>
                   <h4 className="text-gold font-black text-xl mb-1">Affordable</h4>
                   <p className="text-sm text-lightgray font-light">Premium taste for every budget.</p>
                </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black mb-6"
          >
            Why Choose <span className="text-gold">Us</span>
          </motion.h2>
          <p className="text-lightgray max-w-xl mx-auto">We don't just serve food; we create memories through every platter.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="p-8 glass-card border-white/5 hover:border-gold/20 transition-all group"
                >
                  <div className="bg-gold/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold transition-colors">
                    <Icon className="text-gold group-hover:text-charcoal transition-colors" size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                  <p className="text-sm text-lightgray leading-relaxed font-light">{f.description}</p>
                </motion.div>
              )
            })}
        </div>
      </div>
    </section>
  );
};

export default About;
