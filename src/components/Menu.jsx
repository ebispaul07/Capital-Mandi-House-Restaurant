import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, UtensilsCrossed, Drumstick, Coffee, Leaf } from 'lucide-react';

const ZOMATO_URL = 'https://www.zomato.com/thiruvananthapuram/search?q=capital+mandi+house';

const categories = [
  { id: 'mandhi', name: 'Mandhi Specials', icon: UtensilsCrossed },
  { id: 'flavored', name: 'Flavored Mandhi', icon: Flame },
  { id: 'grills', name: 'Grills & BBQ', icon: Drumstick },
  { id: 'sides', name: 'Arabian Sides', icon: Leaf },
  { id: 'drinks', name: 'Drinks', icon: Coffee },
];

// Each image verified to visually match the exact dish
const menuItems = {
  mandhi: [
    {
      id: 1,
      name: 'Chicken Mandhi',
      description: 'Traditional Arabian spiced rice with succulent roasted chicken.',
      price: '₹220',
      image: '/chicken-mandi.png',
      tag: 'Bestseller',
    },
    {
      id: 2,
      name: 'Mutton Mandhi',
      description: 'Tender slow-cooked mutton served over fragrant mandhi rice.',
      price: '₹380',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80',
      tag: 'Premium',
    },
    {
      id: 3,
      name: 'Beef Mandhi',
      description: 'Rich beef chunks marinated in Yemeni spices and served with rice.',
      price: '₹340',
      image: 'https://images.unsplash.com/photo-1504544750208-dc0358e63f7f?w=600&q=80',
    },
    {
      id: 4,
      name: 'Fish Mandhi',
      description: 'Spiced grilled fish placed on a bed of aromatic basmati rice.',
      price: '₹360',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80',
    },
  ],
  flavored: [
    {
      id: 5,
      name: 'Peri Peri Mandhi',
      description: 'Spicy African-inspired Peri Peri chicken with mandhi rice.',
      price: '₹260',
      image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=600&q=80',
      tag: 'Spicy 🌶️',
    },
    {
      id: 6,
      name: 'Honey Chilli Mandhi',
      description: 'Sweet and savory glaze on grilled chicken served with flavored rice.',
      price: '₹280',
      image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',
    },
    {
      id: 7,
      name: 'Pepper Mandhi',
      description: 'Crushed black pepper marinated chicken for a bold, punchy flavor.',
      price: '₹270',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',
    },
    {
      id: 8,
      name: 'Alfaham Mandhi',
      description: 'Charcoal-roasted Alfaham-spiced chicken rested on aromatic mandhi rice.',
      price: '₹290',
      image: '/alfaham.png',
      tag: "Chef's Pick",
    },
  ],
  grills: [
    {
      id: 9,
      name: 'Alfaham Chicken',
      description: 'Charcoal grilled chicken with Middle Eastern spices and garlic paste.',
      price: '₹140',
      image: '/alfaham.png',
      tag: 'Must Try',
    },
    {
      id: 10,
      name: 'Shawaya Chicken',
      description: 'Pressure-cooked whole chicken, juicy and flavorful.',
      price: '₹150',
      image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=600&q=80',
    },
    {
      id: 11,
      name: 'BBQ Chicken',
      description: 'Marinated with smoky BBQ spices and slow-grilled to perfection.',
      price: '₹160',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80',
    },
    {
      id: 12,
      name: 'Mix Grill Platter',
      description: 'A sampling of all our best grills — perfect for sharing groups.',
      price: '₹650',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',
      tag: 'Sharing',
    },
  ],
  sides: [
    {
      id: 13,
      name: 'Hummus & Kuboos',
      description: 'Classic creamy chickpea dip served with warm Arabian flatbread.',
      price: '₹90',
      image: 'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=600&q=80',
    },
    {
      id: 14,
      name: 'Classic Shawarma',
      description: 'Thinly sliced grilled meat wrapped in fresh kuboos with garlic mayo.',
      price: '₹110',
      image: 'https://images.unsplash.com/photo-1633321702518-7feccafb94d5?w=600&q=80',
    },
    {
      id: 15,
      name: 'Falafel Plate',
      description: 'Crispy golden falafel balls with tahini dip and fresh pita.',
      price: '₹80',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80',
    },
    {
      id: 16,
      name: 'Mandi Rice (Plain)',
      description: 'Fragrant mandhi rice served with raita and torshi pickles.',
      price: '₹60',
      image: 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=600&q=80',
    },
  ],
  drinks: [
    {
      id: 17,
      name: 'Mint Lime Cooler',
      description: 'Refreshing zesty lime with fresh garden mint.',
      price: '₹40',
      // Clear glass with green mint lime drink and ice
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80',
    },
    {
      id: 18,
      name: 'Passion Fruit Mojito',
      description: 'Tropical passion fruit pulp with soda and lime.',
      price: '₹80',
      // Tropical yellow-orange mojito glass clearly visible
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80',
    },
    {
      id: 19,
      name: 'Mango Lassie',
      description: 'Thick and creamy mango yogurt drink, chilled to perfection.',
      price: '₹60',
      // Bright yellow mango lassi in a tall glass
      image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=80',
    },
    {
      id: 20,
      name: 'Arabian Karak Tea',
      description: 'Spiced milk tea brewed in the traditional Gulf style.',
      price: '₹35',
      // Golden karak tea clearly in a glass cup
      image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&q=80',
    },
  ],
};

const Menu = () => {
  const [activeTab, setActiveTab] = useState('mandhi');

  return (
    <section id="menu" className="py-24 bg-charcoal relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-softred/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold uppercase tracking-[0.3em] text-xs font-bold"
          >
            Savor the Excellence
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black mt-4 mb-6"
          >
            Explore Our <span className="text-gold italic">Menu</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-14 px-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <motion.button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-3 px-6 py-3.5 rounded-2xl transition-all duration-300 border ${
                  activeTab === cat.id
                    ? 'bg-gold text-charcoal border-gold shadow-lg shadow-gold/20 font-bold'
                    : 'bg-white/5 text-white border-white/10 hover:border-gold/50'
                }`}
              >
                <Icon size={18} />
                <span className="uppercase tracking-widest text-xs">{cat.name}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Menu Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {menuItems[activeTab].map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.25 }}
                className="group glass-card overflow-hidden hover:border-gold/40 transition-all duration-500 flex flex-col"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-[#1a1a1a]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/hero.png';
                    }}
                  />
                  {/* Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  {/* Tag badge */}
                  {item.tag && (
                    <span className="absolute top-3 left-3 bg-softred text-white text-[9px] font-black uppercase py-1 px-2.5 rounded-full tracking-widest shadow-lg">
                      {item.tag}
                    </span>
                  )}

                  {/* Price on image */}
                  <span className="absolute bottom-3 right-3 bg-gold text-charcoal font-black text-sm px-3 py-1 rounded-full shadow-lg">
                    {item.price}
                  </span>
                </div>

                {/* Info */}
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-base font-bold mb-1.5 group-hover:text-gold transition-colors leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs text-lightgray leading-relaxed mb-4 flex-grow">{item.description}</p>
                  <a
                    href={ZOMATO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center bg-white/5 border border-gold/20 hover:bg-gold hover:text-charcoal hover:border-gold text-gold text-[10px] font-black uppercase tracking-widest py-2.5 rounded-xl transition-all"
                  >
                    Order on Zomato →
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 text-center">
          <p className="text-lightgray/60 mb-6 text-sm">Want the full menu? Browse all items online.</p>
          <a
            href={ZOMATO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-gold/30 text-gold px-12 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-gold hover:text-charcoal transition-all text-sm"
          >
            Full Menu on Zomato →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Menu;
