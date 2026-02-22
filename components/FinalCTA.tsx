'use client';

import { motion } from 'framer-motion';

export default function FinalCTA() {
  return (
    <section className="h-[80vh] flex items-center justify-center bg-[#050505] relative z-20 overflow-hidden">
      
      {/* Abstract Background Element */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] to-[#0a1a2a] opacity-50" />
      
      <div className="relative z-10 text-center px-6">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
        >
            <h2 className="text-6xl md:text-9xl font-bold text-white tracking-tighter mb-8">
                PLANET SURF
            </h2>
            <p className="text-xl md:text-2xl text-white/60 font-light mb-12 tracking-wide max-w-2xl mx-auto">
                Ready to find your flow? Experience the collection today.
            </p>
            
            <a 
                href="#"
                className="inline-block px-12 py-4 bg-white text-black font-semibold tracking-wide hover:bg-white/90 transition-transform hover:scale-105"
            >
                SHOP THE COLLECTION
            </a>
        </motion.div>
      </div>
    </section>
  );
}
