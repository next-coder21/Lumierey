import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-[80vh] min-h-[600px] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1615368144592-2f8e1b0a0e5b')] bg-cover bg-center opacity-90" />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />

      {/* Content */}
      <div className="container relative z-10 px-8 text-cream">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-serif text-5xl md:text-7xl mb-4 max-w-2xl">
            Crafted for <span className="text-gold">Timeless</span> Moments
          </h1>
          <p className="text-xl mb-8 max-w-xl">
            Discover our collection of exquisite fragrances that tell your unique story.
          </p>
          <button className="bg-gold hover:bg-opacity-90 text-charcoal px-8 py-3 rounded-sm font-medium transition-all">
            Explore Scents
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;