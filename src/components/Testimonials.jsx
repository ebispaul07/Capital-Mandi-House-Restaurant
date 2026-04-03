import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Arjun Nair',
    rating: 5,
    text: 'The meat is so juicy and tender it literally falls off the bone. The rice is incredibly fragrant. Best Mandhi in Trivandrum, hands down!',
    source: 'Google Reviews',
    branch: 'Venpalavattom',
  },
  {
    name: 'Sneha Joseph',
    rating: 5,
    text: 'Great experience with the family. Comfortable seating, super fast service despite the rush. Loved the Peri Peri Mandhi variant!',
    source: 'Zomato',
    branch: 'Venpalavattom',
  },
  {
    name: 'Rahul Verma',
    rating: 5,
    text: 'Alfaham Mandhi is a must-try. Smoky flavors and very generous portions. Affordable prices too. Technopark branch is my daily go-to.',
    source: 'Dineout',
    branch: 'Technopark',
  },
  {
    name: 'Fathima Rafi',
    rating: 4,
    text: 'Ordered online and the packaging was great. Food arrived hot and tasted amazing. The honey chilli mandhi was a new fav!',
    source: 'Swiggy',
    branch: 'Venjarammoodu',
  },
  {
    name: 'Kiran Raj',
    rating: 5,
    text: 'The mix grill platter is perfect for groups. Massive portions, great variety. We ordered for a team dinner of 15 people and everyone loved it.',
    source: 'Google Reviews',
    branch: 'Technopark',
  },
  {
    name: 'Meera Pillai',
    rating: 5,
    text: 'Such authentic Arabian flavors at such affordable prices. The late night dining option is a life saver! Open till 1 AM is brilliant.',
    source: 'Zomato',
    branch: 'Venpalavattom',
  },
];

const Testimonials = () => {
  return (
    <section id="reviews" className="py-24 bg-charcoal relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold/5 blur-[150px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-gold uppercase tracking-[0.3em] text-xs font-bold"
            >
              Guest Voices
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-black mt-4 leading-tight"
            >
              Real Stories from <br />
              <span className="text-gold italic">Our Diners</span>
            </motion.h2>
          </div>
          <Quote size={56} className="text-gold/10 shrink-0" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="glass-card p-8 relative group hover:border-gold/30 transition-all border-white/5 flex flex-col"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={13} className={j < r.rating ? 'fill-gold text-gold' : 'text-gray-700'} />
                  ))}
                </div>
                <span className="text-[10px] text-gold/60 uppercase tracking-widest font-black">{r.source}</span>
              </div>

              <p className="text-lightgray text-sm leading-relaxed mb-6 italic font-light flex-grow">
                "{r.text}"
              </p>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm">{r.name}</h4>
                  <span className="text-[10px] text-lightgray/50 uppercase tracking-widest">{r.branch} Branch</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold font-black text-sm">
                  {r.name.charAt(0)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
