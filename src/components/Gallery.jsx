import { motion } from 'framer-motion';

const galleryImages = [
  { url: '/hero.png', alt: 'Mandhi Feast', span: 'md:col-span-2 md:row-span-2' },
  { url: '/chicken-mandi.png', alt: 'Chicken Mandhi', span: '' },
  { url: '/alfaham.png', alt: 'Alfaham Chicken', span: 'md:row-span-2' },
  { url: '/ambiance.png', alt: 'Restaurant Interior', span: '' },
  {
    url: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&q=80',
    alt: 'BBQ Grill',
    span: '',
  },
  {
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
    alt: 'Grill Platter',
    span: '',
  },
  {
    url: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=800&q=80',
    alt: 'Fried Chicken',
    span: '',
  },
  {
    url: 'https://images.unsplash.com/photo-1593001874117-c99c800e3eb7?w=800&q=80',
    alt: 'Hummus',
    span: '',
  },
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold uppercase tracking-[0.3em] text-xs font-bold"
          >
            A Feast for the Eyes
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-black mt-4 mb-6"
          >
            Visual <span className="text-gold italic">Experience</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[220px]">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${img.span}`}
            >
              <img
                src={img.url}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-75 group-hover:brightness-100"
                onError={(e) => {
                  e.target.src = '/hero.png';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs uppercase tracking-widest font-bold text-gold">{img.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
